/**
 * Fetches services for the booking page from the public API (no auth).
 */

import { useState, useEffect, useCallback } from "react";
import type { PublicService } from "../types";

/** Used only when `import.meta.env.DEV` and the public services API is unreachable (e.g. `npm run dev` on the template alone). */
const LOCAL_DEV_FALLBACK_SERVICES: PublicService[] = [
  {
    id: "local-dev-svc-1",
    name: "Sample service (local)",
    description: "Placeholder — replace by running the main app API or real siteData.",
    base_price: 100,
    line_items: [
      {
        type: "material",
        description: "Sample extra / add-on (local dev)",
        quantity: 1,
        unit_price: 25,
        vat_applicable: true,
      },
    ],
    show_price_to_customer: true,
    show_in_booking_flow: true,
    show_in_enquiry_flow: true,
    show_in_estimate_flow: true,
  },
  {
    id: "local-dev-svc-2",
    name: "Another sample (local)",
    description: "Second dummy row for list UI and estimates.",
    base_price: 75,
    line_items: [],
    show_price_to_customer: true,
    show_in_booking_flow: true,
    show_in_enquiry_flow: true,
    show_in_estimate_flow: true,
  },
];

export interface UsePublicServicesResult {
  services: PublicService[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function usePublicServices(
  websiteId: string | undefined,
  apiBaseUrl: string
): UsePublicServicesResult {
  const [services, setServices] = useState<PublicService[]>([]);
  const [loading, setLoading] = useState(!!websiteId);
  const [error, setError] = useState<string | null>(null);

  const fetchServices = useCallback(async () => {
    if (!websiteId || !apiBaseUrl) {
      setServices([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const url = `${apiBaseUrl.replace(/\/$/, "")}/api/websites/${websiteId}/services/public`;
      const res = await fetch(url);
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || `Failed to load services (${res.status})`);
      }
      const data = await res.json();
      const list = Array.isArray(data?.data?.services) ? data.data.services : [];
      setServices(list);
    } catch (e) {
      if (import.meta.env.DEV) {
        setServices(LOCAL_DEV_FALLBACK_SERVICES);
        setError(null);
      } else {
        setError(e instanceof Error ? e.message : "Failed to load services");
        setServices([]);
      }
    } finally {
      setLoading(false);
    }
  }, [websiteId, apiBaseUrl]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  return { services, loading, error, refetch: fetchServices };
}
