import React, { useState, useRef, useEffect } from 'react';
import { Upload, X, Loader2, RefreshCw } from 'lucide-react';
import type { TypographyTokens, SpacingTokens } from '../../hero/types';

const UPLOAD_CONCURRENCY = 3;
const MAX_IMAGES = 10;
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];

type QueueItemStatus = 'pending' | 'uploading' | 'done' | 'failed';

interface QueueItem {
  id: string;
  file: File;
  status: QueueItemStatus;
  url?: string;
  error?: string;
}

interface PhotosStepProps {
  data: {
    attachments: string[];
  };
  onChange: (field: string, value: string[]) => void;
  errors: Record<string, string>;
  apiBaseUrl: string;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  primaryColor: string;
  Button: any;
  onUploadStateChange?: (hasPendingOrUploading: boolean) => void;
}

function isValidFile(file: File): { valid: boolean; error?: string } {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return { valid: false, error: `Invalid type. Allowed: ${ALLOWED_TYPES.join(', ')}` };
  }
  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: `File too large (max ${MAX_FILE_SIZE / 1024 / 1024}MB)` };
  }
  return { valid: true };
}

export function PhotosStep({
  data,
  onChange,
  errors,
  apiBaseUrl,
  typography,
  spacing,
  primaryColor,
  onUploadStateChange,
}: PhotosStepProps) {
  const DEBUG = process.env.NODE_ENV === 'development';

  const [queue, setQueue] = useState<QueueItem[]>([]);
  const inFlightRef = useRef(0);
  const mountedRef = useRef(true);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const prevAttachmentsRef = useRef<string[]>([]);

  // Sync initial attachments from parent into queue as "done" items (we don't have File refs for those)
  const initialUrls = data.attachments || [];
  const [initialUrlsSynced, setInitialUrlsSynced] = useState(false);
  useEffect(() => {
    if (!DEBUG) return;
    const next = data.attachments ?? [];
    const prev = prevAttachmentsRef.current ?? [];
    const changed = next.length !== prev.length || next.slice(0, 3).some((u, i) => u !== prev[i]);
    if (!changed) return;
    console.log('[PhotosStep] Parent attachments changed:', {
      prevCount: prev.length,
      nextCount: next.length,
      next: next.slice(0, 5),
    });
    prevAttachmentsRef.current = next;
  }, [data.attachments, DEBUG]);

  useEffect(() => {
    if (!DEBUG) return;
    console.log('[PhotosStep] Mounted:', {
      initialQueueAttachments: initialUrls.length,
      disabled: false,
    });
    return () => {
      if (!DEBUG) return;
      console.log('[PhotosStep] Unmounted');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (initialUrlsSynced || initialUrls.length === 0) return;
    if (DEBUG) {
      console.log('[PhotosStep] Syncing initial attachments:', {
        count: initialUrls.length,
        urls: initialUrls.slice(0, 5),
      });
    }
    setInitialUrlsSynced(true);
    setQueue((prev) => {
      const existingIds = new Set(prev.map((i) => i.id));
      const placeholders = initialUrls.map((url, idx) => ({
        id: `done-${url}-${idx}`,
        file: new File([], ''),
        status: 'done' as QueueItemStatus,
        url,
      }));
      const toAdd = placeholders.filter((p) => !existingIds.has(p.id));
      return prev.length === 0 ? toAdd : [...prev, ...toAdd];
    });
  }, [initialUrls, initialUrlsSynced]);

  // Notify parent of upload state and sync attachments when queue changes
  useEffect(() => {
    const hasPendingOrUploading = queue.some(
      (i) => i.status === 'pending' || i.status === 'uploading'
    );
    onUploadStateChange?.(hasPendingOrUploading);
    const urls = queue.filter((i) => i.status === 'done' && i.url).map((i) => i.url!);
    const prevUrls = data.attachments ?? [];
    const urlsAreSame =
      urls.length === prevUrls.length && urls.every((u, idx) => u === prevUrls[idx]);
    // Don't overwrite parent attachments with [] when queue is empty but parent had URLs (e.g. user navigated back)
    if (queue.length === 0 && (data.attachments?.length ?? 0) > 0) return;
    // Prevent redundant parent updates that can cause a render loop
    if (urlsAreSame) return;
    if (DEBUG) {
      const counts = queue.reduce(
        (acc, i) => {
          acc[i.status] += 1;
          return acc;
        },
        { pending: 0, uploading: 0, done: 0, failed: 0 } as Record<QueueItemStatus, number>
      );
      console.log('[PhotosStep] Syncing attachments to parent:', {
        queueLength: queue.length,
        counts,
        urls: urls.slice(0, 5),
      });
    }
    onChange('attachments', urls);
  }, [queue, data.attachments, onChange, onUploadStateChange]);

  // Queue processor: when there are pending items and inFlight < concurrency, start next batch
  useEffect(() => {
    if (!mountedRef.current) return;

    const pending = queue.filter((i) => i.status === 'pending');
    if (pending.length === 0 || inFlightRef.current >= UPLOAD_CONCURRENCY) return;

    const toStart = pending.slice(0, UPLOAD_CONCURRENCY - inFlightRef.current);
    const ids = toStart.map((i) => i.id);

    if (DEBUG) {
      console.log('[PhotosStep] Starting upload batch:', {
        pendingCount: pending.length,
        toStartCount: toStart.length,
        concurrency: UPLOAD_CONCURRENCY,
        inFlight: inFlightRef.current,
        ids: ids.slice(0, 5),
      });
    }

    setQueue((prev) =>
      prev.map((item) => (ids.includes(item.id) ? { ...item, status: 'uploading' as const } : item))
    );
    inFlightRef.current += toStart.length;

    const uploadOne = async (item: QueueItem): Promise<void> => {
      if (DEBUG) {
        console.log('[PhotosStep] Uploading file:', {
          id: item.id,
          name: item.file?.name,
          type: item.file?.type,
          size: item.file?.size,
        });
      }
      const formData = new FormData();
      formData.append('file', item.file);
      try {
        const res = await fetch(`${apiBaseUrl}/api/bookings/upload-image`, {
          method: 'POST',
          body: formData,
        });
        const json = await res.json().catch(() => ({}));
        if (DEBUG) {
          console.log('[PhotosStep] Upload response:', {
            id: item.id,
            ok: res.ok,
            status: res.status,
            success: json?.success,
            url: json?.data?.url,
            error: json?.error,
          });
        }
        if (res.ok && json.success && json.data?.url) {
          setQueue((prev) => {
            if (!prev.some((i) => i.id === item.id)) return prev;
            return prev.map((q) =>
              q.id === item.id
                ? { ...q, status: 'done' as const, url: json.data.url, error: undefined }
                : q
            );
          });
        } else {
          setQueue((prev) => {
            if (!prev.some((i) => i.id === item.id)) return prev;
            return prev.map((q) =>
              q.id === item.id
                ? { ...q, status: 'failed' as const, error: json.error || 'Upload failed' }
                : q
            );
          });
        }
      } catch {
        if (DEBUG) {
          console.log('[PhotosStep] Upload threw exception:', { id: item.id });
        }
        setQueue((prev) => {
          if (!prev.some((i) => i.id === item.id)) return prev;
          return prev.map((q) =>
            q.id === item.id ? { ...q, status: 'failed' as const, error: 'Upload failed' } : q
          );
        });
      } finally {
        inFlightRef.current = Math.max(0, inFlightRef.current - 1);
      }
    };

    toStart.forEach(uploadOne);
  }, [queue, apiBaseUrl]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // Close large preview on ESC.
  useEffect(() => {
    if (!previewUrl) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewUrl(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Grab files from currentTarget before mutating input.value.
    // Some browsers/extensions can cause `filesCount: 0` if we clear too early.
    const filesList = e.currentTarget.files;
    const list = filesList ? Array.from(filesList) : [];

    if (DEBUG) {
      console.log('[PhotosStep] handleFileChange fired:', {
        filesCount: list.length,
        atMaxImages: queue.length >= MAX_IMAGES,
        queueLength: queue.length,
      });
    }

    const remaining = MAX_IMAGES - queue.length;
    if (remaining <= 0) {
      // Still clear so selecting the same file again triggers a change event.
      e.currentTarget.value = '';
      return;
    }
    const toAdd = list.slice(0, remaining);

    if (DEBUG) {
      console.log('[PhotosStep] Files selected:', {
        totalSelected: list.length,
        remainingSlots: remaining,
        queueLengthBefore: queue.length,
        willAdd: toAdd.length,
        files: toAdd.map((f) => ({ name: f.name, type: f.type, size: f.size })),
      });
    }

    // Clear AFTER reading so the same file can be selected again later.
    e.currentTarget.value = '';

    if (!toAdd.length) return;

    const newItems: QueueItem[] = [];
    for (const file of toAdd) {
      const { valid, error } = isValidFile(file);
      newItems.push({
        id: crypto.randomUUID(),
        file,
        status: valid ? 'pending' : 'failed',
        error: valid ? undefined : error,
      });
    }
    setQueue((prev) => [...prev, ...newItems]);
  };

  const removeItem = (id: string) => {
    if (DEBUG) console.log('[PhotosStep] Remove item:', { id });
    setQueue((prev) => prev.filter((i) => i.id !== id));
  };

  const retryItem = (id: string) => {
    if (DEBUG) console.log('[PhotosStep] Retry item:', { id });
    setQueue((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: 'pending' as const, error: undefined } : i))
    );
  };

  const atMaxImages = queue.length >= MAX_IMAGES;

  const labelStyle: React.CSSProperties = {
    fontSize: typography.body.size,
    fontFamily: 'var(--font-family)',
    fontWeight: 600,
    color: 'var(--text)',
    marginBottom: spacing.xs || '6px',
    display: 'block',
  };

  const boxStyle: React.CSSProperties = {
    position: 'relative',
    width: 100,
    height: 100,
    borderRadius: 'var(--radius-md)',
    overflow: 'hidden',
    border: '1px solid var(--stroke)',
    background: 'var(--surfaceAlt)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  };

  const removeButtonStyle: React.CSSProperties = {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: '50%',
    border: 'none',
    background: 'rgba(0,0,0,0.6)',
    color: '#fff',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
      <p
        style={{
          fontSize: typography.body.size,
          fontFamily: 'var(--font-family)',
          color: 'var(--textMuted)',
          marginBottom: spacing.sm,
        }}
      >
        Add photos of the job if helpful (e.g. leak, fuse box). Optional. Max {MAX_IMAGES} photos.
      </p>

      <div>
        <label style={labelStyle}>Photos</label>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
          onChange={handleFileChange}
          disabled={atMaxImages}
          style={{ display: 'none' }}
          id="photos-upload"
        />
        <label
          onClick={() => {
            if (!DEBUG) return;
            console.log('[PhotosStep] Click upload label:', {
              atMaxImages,
              queueLength: queue.length,
              currentAttachments: (data.attachments ?? []).slice(0, 5),
            });
          }}
          onPointerDown={() => {
            if (atMaxImages) return;
            inputRef.current?.click();
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: spacing.sm,
            padding: `${spacing.md} ${spacing.lg}`,
            border: `2px dashed var(--stroke)`,
            borderRadius: 'var(--radius-md)',
            background: 'var(--surfaceAlt)',
            color: 'var(--text)',
            fontFamily: 'var(--font-family)',
            fontSize: typography.body.size,
            cursor: atMaxImages ? 'not-allowed' : 'pointer',
            opacity: atMaxImages ? 0.7 : 1,
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (atMaxImages) return;
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
        >
          <Upload size={20} />
          {atMaxImages ? `Max ${MAX_IMAGES} photos` : 'Choose images to upload'}
        </label>
      </div>

      {queue.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm }}>
          <span style={{ ...labelStyle, marginBottom: 0 }}>Photos</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.md }}>
            {queue.map((item) => (
              <div key={item.id} style={boxStyle}>
                {item.status === 'pending' && (
                  <>
                    <span
                      style={{
                        fontSize: '12px',
                        color: 'var(--textMuted)',
                        padding: spacing.xs,
                        textAlign: 'center',
                      }}
                    >
                      Waiting…
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label="Remove"
                      style={removeButtonStyle}
                    >
                      <X size={14} />
                    </button>
                  </>
                )}
                {item.status === 'uploading' && (
                  <>
                    <Loader2
                      size={28}
                      style={{ animation: 'spin 0.8s linear infinite', color: 'var(--textMuted)' }}
                    />
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label="Remove"
                      style={removeButtonStyle}
                    >
                      <X size={14} />
                    </button>
                  </>
                )}
                {item.status === 'done' && item.url && (
                  <>
                    <button
                      type="button"
                      aria-label="Preview uploaded image"
                      onClick={() => {
                        if (DEBUG) console.log('[PhotosStep] Open preview:', { url: item.url });
                        setPreviewUrl(item.url!);
                      }}
                      style={{
                        width: '100%',
                        height: '100%',
                        padding: 0,
                        border: 'none',
                        background: 'transparent',
                        cursor: 'zoom-in',
                      }}
                    >
                      <img
                        src={item.url}
                        alt=""
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation(); // don't open preview when deleting
                        removeItem(item.id);
                      }}
                      aria-label="Remove"
                      style={removeButtonStyle}
                    >
                      <X size={14} />
                    </button>
                  </>
                )}
                {item.status === 'failed' && (
                  <>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 4,
                        padding: spacing.xs,
                        fontSize: '11px',
                        color: '#dc2626',
                        textAlign: 'center',
                        width: '100%',
                      }}
                    >
                      <span style={{ wordBreak: 'break-word' }}>{item.error || 'Failed'}</span>
                      <button
                        type="button"
                        onClick={() => retryItem(item.id)}
                        aria-label="Retry"
                        style={{
                          padding: '2px 6px',
                          border: 'none',
                          borderRadius: 4,
                          background: 'var(--surfaceAlt)',
                          color: 'var(--text)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 2,
                        }}
                      >
                        <RefreshCw size={12} /> Retry
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label="Remove"
                      style={removeButtonStyle}
                    >
                      <X size={14} />
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      {errors.attachments && (
        <div style={{ fontSize: typography.body.size, color: '#dc2626' }}>
          {errors.attachments}
        </div>
      )}

      {previewUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => {
            if (DEBUG) console.log('[PhotosStep] Close preview (backdrop click)');
            setPreviewUrl(null);
          }}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.7)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: spacing.xl,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "100%",
              maxWidth: 900,
              borderRadius: "var(--radius-lg)",
              overflow: "hidden",
              background: "rgba(0,0,0,0.2)",
              border: "1px solid var(--stroke)",
              boxShadow: "0 18px 45px rgba(15, 23, 42, 0.55)",
            }}
          >
            <img
              src={previewUrl}
              alt="Uploaded preview"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                maxHeight: "80vh",
                objectFit: "contain",
                background: "var(--surface)",
              }}
            />
            <button
              type="button"
              onClick={() => {
                if (DEBUG) console.log('[PhotosStep] Close preview (x click)');
                setPreviewUrl(null);
              }}
              aria-label="Close preview"
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                width: 36,
                height: 36,
                borderRadius: "50%",
                border: "none",
                background: "rgba(0,0,0,0.65)",
                color: "#fff",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
