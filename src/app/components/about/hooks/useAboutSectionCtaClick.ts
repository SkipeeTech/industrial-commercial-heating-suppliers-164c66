import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useBookingData } from "../../booking/hooks/useBookingData";
import { handleCtaAction } from "../../../utils/cta-handler";

export function useAboutSectionCtaClick(siteData: any) {
  const navigate = useNavigate();
  const bookingData = useBookingData(siteData);
  const label = String(siteData.aboutSectionCtaText ?? "").trim();
  const type = String(siteData.aboutSectionCtaType ?? "");
  const target = String(siteData.aboutSectionCtaTarget ?? "");
  const hasCtaConfig = Boolean(type && target);

  const handleCtaClick = useCallback(() => {
    if (!label) return;
    if (hasCtaConfig) {
      handleCtaAction({
        siteData,
        cta: { label, type, target },
        navigate,
        isBookingEnabled: bookingData.isEnabled,
      });
      return;
    }
    handleCtaAction({
      siteData,
      cta: { label, type: "scroll", target: "contact" },
      navigate,
      isBookingEnabled: bookingData.isEnabled,
    });
  }, [
    siteData,
    navigate,
    bookingData.isEnabled,
    hasCtaConfig,
    label,
    type,
    target,
  ]);

  return { handleCtaClick };
}
