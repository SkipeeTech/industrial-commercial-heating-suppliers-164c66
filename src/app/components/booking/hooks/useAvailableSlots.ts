/**
 * Hook to fetch available booking slots from API
 */

import { useState, useEffect } from 'react';

export interface TimeSlot {
  date: string; // YYYY-MM-DD
  start_time: string; // HH:mm
  end_time: string; // HH:mm
  available: boolean;
}

/** Synthetic slots when `import.meta.env.DEV` and the public slots API is unreachable (template-only `npm run dev`). */
function buildLocalDevFallbackSlots(): TimeSlot[] {
  const rows: TimeSlot[] = [];
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const templates = [
    { start_time: "09:00", end_time: "11:00" },
    { start_time: "11:00", end_time: "13:00" },
    { start_time: "14:00", end_time: "16:00" },
    { start_time: "16:00", end_time: "18:00" },
  ];
  for (let d = 0; d < 21; d++) {
    const day = new Date(start);
    day.setDate(day.getDate() + d);
    const date = day.toISOString().split("T")[0];
    for (let i = 0; i < templates.length; i++) {
      const { start_time, end_time } = templates[i];
      rows.push({
        date,
        start_time,
        end_time,
        available: !(d === 1 && i === 0),
      });
    }
  }
  return rows;
}

interface UseAvailableSlotsOptions {
  websiteId: string;
  apiBaseUrl: string;
  startDate?: Date;
  endDate?: Date;
  category?: string;
  enabled?: boolean;
}

export function useAvailableSlots({
  websiteId,
  apiBaseUrl,
  startDate,
  endDate,
  category,
  enabled = true,
}: UseAvailableSlotsOptions) {
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled || !websiteId) {
      return;
    }

    const fetchSlots = async () => {
      setLoading(true);
      setError(null);

      try {
        const start = startDate || new Date();
        const end = endDate || new Date();
        end.setDate(end.getDate() + 30); // Default 30 days ahead

        const params = new URLSearchParams({
          website_id: websiteId,
          start_date: start.toISOString().split('T')[0],
          end_date: end.toISOString().split('T')[0],
        });

        if (category) {
          params.append('category', category);
        }

        const url = `${apiBaseUrl}/api/bookings/create?${params.toString()}`;
        if (process.env.NODE_ENV === 'development') {
          console.log('[useAvailableSlots] Fetching slots from:', url);
        }

        const response = await fetch(url, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (process.env.NODE_ENV === 'development') {
          console.log('[useAvailableSlots] Response status:', response.status, response.statusText);
          console.log('[useAvailableSlots] Response headers:', Object.fromEntries(response.headers.entries()));
        }

        if (!response.ok) {
          const errorText = await response.text();
          console.error('[useAvailableSlots] Response not OK. Error text:', errorText);
          throw new Error(`Failed to fetch slots: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        if (process.env.NODE_ENV === 'development') {
          console.log('[useAvailableSlots] Response data:', data);
        }

        if (data.success && data.data?.slots) {
          if (process.env.NODE_ENV === 'development') {
            console.log('[useAvailableSlots] Setting slots:', data.data.slots.length);
          }
          setSlots(data.data.slots);
        } else {
          console.error('[useAvailableSlots] Invalid response structure:', { success: data.success, hasData: !!data.data, error: data.error });
          throw new Error(data.error || 'Failed to fetch slots');
        }
      } catch (err: any) {
        if (import.meta.env.DEV) {
          setSlots(buildLocalDevFallbackSlots());
          setError(null);
        } else {
          setError(err.message || "Failed to fetch available slots");
          setSlots([]);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSlots();
  }, [websiteId, apiBaseUrl, startDate, endDate, category, enabled]);

  return { slots, loading, error, refetch: () => {
    // Trigger refetch by updating enabled
    setError(null);
    // The useEffect will handle the refetch
  } };
}
