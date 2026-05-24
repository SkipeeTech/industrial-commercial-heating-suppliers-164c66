import React from "react";
import type { EstimateResult, GuidedFlowAction, GuidedFlowState } from "../types";
import type { GuidedFlowTopActions } from "../GuidedFlowShell";
import { formatGBP } from "../progress";
import {
  guidedFlowDestructiveCalloutClass,
  guidedFlowStageScrollPanelClass,
  guidedFlowStageShellClass,
  guidedFlowStepTitleClass,
} from "../layoutTokens";

export function EnquiryMessageStage({
  state,
  estimate,
  dispatch,
  goto,
  apiBaseUrl,
  onSubmitEnquiry,
  onTopActionsChange,
}: {
  state: GuidedFlowState;
  estimate: EstimateResult;
  dispatch: React.Dispatch<GuidedFlowAction>;
  goto: (stage: GuidedFlowState["stage"]) => void;
  apiBaseUrl: string;
  onSubmitEnquiry: () => void | Promise<void>;
  onTopActionsChange?: (
    stage: GuidedFlowState["stage"],
    actions: GuidedFlowTopActions | null
  ) => void;
}) {
  const [uploading, setUploading] = React.useState(false);
  const [uploadError, setUploadError] = React.useState<string | null>(null);
  const attachments = Array.isArray(state.attachments) ? state.attachments : [];

  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadError(null);

    const maxCount = 20;
    const availableSlots = Math.max(0, maxCount - attachments.length);
    if (availableSlots <= 0) {
      setUploadError(`You can upload up to ${maxCount} images.`);
      return;
    }

    const selectedFiles = Array.from(files).slice(0, availableSlots);
    setUploading(true);
    try {
      const uploadedUrls: string[] = [];
      for (const file of selectedFiles) {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch(`${apiBaseUrl.replace(/\/$/, "")}/api/bookings/upload-image`, {
          method: "POST",
          body: formData,
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json?.success || !json?.data?.url) {
          throw new Error(json?.error || `Failed to upload image (${res.status})`);
        }
        uploadedUrls.push(String(json.data.url));
      }

      const next = [...attachments, ...uploadedUrls];
      dispatch({ type: "set_attachments", attachments: next });
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : "Failed to upload image(s).");
    } finally {
      setUploading(false);
    }
  };

  const removeAttachment = (idx: number) => {
    const next = attachments.filter((_, i) => i !== idx);
    dispatch({ type: "set_attachments", attachments: next });
  };

  React.useEffect(() => {
    if (!onTopActionsChange) return;
    onTopActionsChange("enquiry_message", {
      back: {
        label: "Back",
        onClick: () => goto("enquiry_contact"),
      },
      primary: {
        label: state.submit.status === "submitting" ? "Submitting…" : "Send enquiry",
        onClick: onSubmitEnquiry,
        disabled: state.submit.status === "submitting",
      },
    });
    return () => onTopActionsChange("enquiry_message", null);
  }, [onTopActionsChange, goto, onSubmitEnquiry, state.submit.status]);

  return (
    <div className={guidedFlowStageShellClass}>
      <div className={guidedFlowStageScrollPanelClass}>
        <div className={guidedFlowStepTitleClass}>Message (optional)</div>
        <textarea
          className="mt-3 w-full min-h-[7.5rem] rounded-lg border border-[var(--stroke)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)] font-[family-name:var(--font-family)] sm:min-h-[8.5rem]"
          placeholder="Add any details that will help us..."
          value={state.contact.message}
          onChange={(e) =>
            dispatch({ type: "set_contact", key: "message", value: e.target.value })
          }
        />
        <div className="mt-4">
          <div className="text-xs font-semibold font-[family-name:var(--font-family)] text-[var(--text)] sm:text-sm">
            Attach images (optional)
          </div>
          <div className="mt-2">
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={uploading || attachments.length >= 20}
              onChange={(e) => void handleFilesSelected(e.target.files)}
              className="w-full rounded-lg border border-[var(--stroke)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--text)] file:mr-2 file:rounded file:border-0 file:bg-[var(--accent)] file:px-2.5 file:py-1.5 file:text-xs file:font-semibold file:text-[var(--surface)] sm:text-sm sm:file:text-sm"
            />
            <div className="mt-1 text-xs font-[family-name:var(--font-family)] text-[var(--textMuted)]">
              Up to 20 images.
            </div>
          </div>
          {uploadError && (
            <div className="mt-2 text-xs font-[family-name:var(--font-family)] text-[var(--destructive)]">
              {uploadError}
            </div>
          )}
          {attachments.length > 0 && (
            <div className="mt-3 flex flex-col gap-2">
              {attachments.map((url, idx) => (
                <div
                  key={`${url}-${idx}`}
                  className="flex items-center justify-between gap-3 rounded-lg border border-[var(--stroke)] bg-[var(--surface)] px-3 py-2"
                >
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="min-w-0 truncate text-xs font-[family-name:var(--font-family)] text-[var(--textMuted)] underline"
                  >
                    Attachment {idx + 1}
                  </a>
                  <button
                    type="button"
                    onClick={() => removeAttachment(idx)}
                    className="cursor-pointer rounded-md border border-[var(--stroke)] px-2 py-1 text-xs font-semibold text-[var(--text)]"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        {state.intent === "estimate" ? (
          <div className="mt-3 text-xs font-[family-name:var(--font-family)] text-[var(--textMuted)] sm:text-sm">
            Current estimate:{" "}
            {estimate.visibility === "hidden"
              ? "Available after contact"
              : formatGBP(estimate.total)}
          </div>
        ) : state.intent === "enquiry" ? (
          <div className="mt-3 text-xs font-[family-name:var(--font-family)] text-[var(--textMuted)] sm:text-sm">
            Add any details that will help us quote accurately.
          </div>
        ) : null}
      </div>

      {state.submit.status === "error" && state.submit.error && (
        <div className={guidedFlowDestructiveCalloutClass}>
          {state.submit.error}
        </div>
      )}

    </div>
  );
}

