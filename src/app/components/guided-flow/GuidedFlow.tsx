import React, { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useBookingData } from "../booking/hooks/useBookingData";
import { usePublicServices } from "../booking/hooks/usePublicServices";
import type { PublicService, SelectedServiceItem } from "../booking/types";
import {
  formatPostcode,
  hasValidBookingSchedule,
  validateEmail,
  validatePostcode,
  validateUKPhone,
} from "../booking/utils/booking-utils";
import { buildServiceDescription, calculateEstimate } from "./estimate";
import { selectedServicesHaveExtrasLineItems } from "./extrasAvailability";
import {
  getDefaultGuidedFlowState,
  guidedFlowReducer,
} from "./types";
import { GuidedFlowShell } from "./GuidedFlowShell";
import { IntentStage } from "./stages/IntentStage";
import { ServicesStage } from "./stages/ServicesStage";
import { ExtrasStage } from "./stages/ExtrasStage";
import { ReviewStage } from "./stages/ReviewStage";
import { BookingScheduleStage } from "./stages/BookingScheduleStage";
import { BookingDetailsStage } from "./stages/BookingDetailsStage";
import { EnquiryContactStage } from "./stages/EnquiryContactStage";
import { EnquiryMessageStage } from "./stages/EnquiryMessageStage";
import { DoneStage } from "./stages/DoneStage";

import {
  getSpacing,
  getTypography,
  guidedFlowDestructiveCalloutClass,
  guidedFlowShadowSmClass,
} from "./layoutTokens";
import { computeCompleted, getMilestones } from "./progress";
import { getSectionStyleVars } from "../../utils/section-tokens";
import { SectionContainer } from "../layouts/SectionContainer";
import { getSectionLayoutTokens } from "../layouts/getSectionLayoutTokens";
import { hasSiteLayout } from "../../layout/resolve-section-layout";
import type { GuidedFlowTopActions } from "./GuidedFlowShell";

type GuidedFlowSiteData = {
  primaryColor?: string;
  /** Per-section tokens from CMS; `guidedFlow` scopes --bg/--text and optional --surface (inner card) */
  sectionTokens?: Record<string, Record<string, unknown>>;
  guidedFlowSectionTitle?: string;
  guidedFlowSectionSubtitle?: string;
  guidedFlowBookingTitle?: string;
  guidedFlowBookingDescription?: string;
  guidedFlowBookingNotAvailableText?: string;
  guidedFlowEnquiryTitle?: string;
  guidedFlowEnquiryDescription?: string;
  guidedFlowEstimateTitle?: string;
  guidedFlowEstimateDescription?: string;
  guidedFlowPrimaryLabelBooking?: string;
  guidedFlowPrimaryLabelEnquiry?: string;
  guidedFlowPrimaryLabelEstimate?: string;
  guidedFlowSecondaryLabelEstimateBookNow?: string;
  guidedFlowSecondaryLabelEstimateBookingNotAvailable?: string;
  guidedFlowSecondaryLabelEstimateSendThisEstimate?: string;
};

export function GuidedFlow({ siteData }: { siteData: GuidedFlowSiteData }) {
  const booking = useBookingData(siteData);
  const websiteId = booking.websiteId;
  const apiBaseUrl = booking.apiBaseUrl;
  const typography = useMemo(() => getTypography(siteData), [siteData]);
  const spacing = useMemo(() => getSpacing(siteData), [siteData]);
  const sectionStyleVars = useMemo(
    () => getSectionStyleVars(siteData.sectionTokens?.guidedFlow),
    [siteData.sectionTokens?.guidedFlow]
  );
  const mergedSectionStyle = useMemo(() => {
    const raw = siteData.sectionTokens?.guidedFlow?.surfaceBackgroundColor;
    const inner =
      typeof raw === "string" ? raw.trim() : "";
    if (!inner) return sectionStyleVars;
    return {
      ...sectionStyleVars,
      "--surface": inner,
    } as React.CSSProperties;
  }, [sectionStyleVars, siteData.sectionTokens?.guidedFlow]);
  const guidedFlowLayoutTokens = useMemo(
    () => getSectionLayoutTokens("guidedFlow", siteData),
    [siteData]
  );
  const primaryColor = siteData.primaryColor || "var(--accent)";
  const sectionRef = useRef<HTMLDivElement>(null!);

  // guidedFlow labels from CMS (templateData → siteData). Keep the current copy as fallback.
  const guidedFlowSectionTitle = siteData.guidedFlowSectionTitle || "Get started";
  const guidedFlowSectionSubtitle =
    siteData.guidedFlowSectionSubtitle || "Choose one option to start. You can change it later.";

  const guidedFlowBookingTitle = siteData.guidedFlowBookingTitle || "Book a service";
  const guidedFlowBookingDescription =
    siteData.guidedFlowBookingDescription || "Pick services and choose a time slot.";
  const guidedFlowBookingNotAvailableText =
    siteData.guidedFlowBookingNotAvailableText || "Not available";

  const guidedFlowEnquiryTitle = siteData.guidedFlowEnquiryTitle || "Enquire about a service";
  const guidedFlowEnquiryDescription =
    siteData.guidedFlowEnquiryDescription || "Tell us what you need and we’ll get back to you.";

  const guidedFlowEstimateTitle = siteData.guidedFlowEstimateTitle || "Get an estimate";
  const guidedFlowEstimateDescription =
    siteData.guidedFlowEstimateDescription || "Select services + extras to see an estimated total.";

  const guidedFlowPrimaryLabelBooking =
    siteData.guidedFlowPrimaryLabelBooking || "Choose a time";
  const guidedFlowPrimaryLabelEnquiry =
    siteData.guidedFlowPrimaryLabelEnquiry || "Continue";
  const guidedFlowPrimaryLabelEstimate =
    siteData.guidedFlowPrimaryLabelEstimate || "Done";

  const guidedFlowSecondaryLabelEstimateBookNow =
    siteData.guidedFlowSecondaryLabelEstimateBookNow || "Book now";
  const guidedFlowSecondaryLabelEstimateBookingNotAvailable =
    siteData.guidedFlowSecondaryLabelEstimateBookingNotAvailable || "Booking not available";
  const guidedFlowSecondaryLabelEstimateSendThisEstimate =
    siteData.guidedFlowSecondaryLabelEstimateSendThisEstimate || "Send this estimate";

  const { services, loading: servicesLoading, error: servicesError } = usePublicServices(
    websiteId,
    apiBaseUrl
  );
  const intentAvailability = useMemo(() => {
    const list = services as PublicService[];
    return {
      booking: list.some((s) => s.show_in_booking_flow !== false),
      enquiry: list.some((s) => s.show_in_enquiry_flow !== false),
      estimate: list.some((s) => s.show_in_estimate_flow !== false),
    };
  }, [services]);

  const [state, dispatch] = useReducer(guidedFlowReducer, undefined, getDefaultGuidedFlowState);
  const directionRef = useRef<"forward" | "back">("forward");
  const [topActions, setTopActions] = useState<GuidedFlowTopActions | null>(null);
  const [topActionsStage, setTopActionsStage] = useState<typeof state.stage | null>(null);

  const skipScrollToTopRef = useRef(true);

  useEffect(() => {
    if (skipScrollToTopRef.current) {
      skipScrollToTopRef.current = false;
      return;
    }
    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return;
    const instant =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true;

    const id = window.requestAnimationFrame(() => {
      let topInset = 0;
      const header = document.querySelector("header");
      if (header instanceof HTMLElement) {
        const pos = window.getComputedStyle(header).position;
        if (pos === "fixed" || pos === "sticky") {
          topInset = header.getBoundingClientRect().height;
        }
      }
      const top = el.getBoundingClientRect().top + window.scrollY - topInset;
      window.scrollTo({ top: Math.max(0, top), behavior: instant ? "auto" : "smooth" });
    });

    return () => window.cancelAnimationFrame(id);
  }, [state.stage]);

  // Catalog filter for selections + pricing. Use lead_intent (original funnel) when set so
  // estimate-only services are not dropped after set_intent_only switches display intent
  // to enquiry for contact/message stages.
  const intentForCatalog = state.lead_intent ?? state.intent;

  const filteredServices = useMemo(() => {
    if (!intentForCatalog) return services as PublicService[];

    if (intentForCatalog === "booking") {
      return (services as PublicService[]).filter((s) => s.show_in_booking_flow !== false);
    }
    if (intentForCatalog === "enquiry") {
      return (services as PublicService[]).filter((s) => s.show_in_enquiry_flow !== false);
    }
    // estimate
    return (services as PublicService[]).filter((s) => s.show_in_estimate_flow !== false);
  }, [services, intentForCatalog]);

  // Minimal safety: if services change and a previously selected service is now hidden
  // for the catalog intent, drop it from the selection.
  useEffect(() => {
    if (!intentForCatalog) return;
    const allowed = new Set(filteredServices.map((s) => s.id));
    const next = state.selected_services.filter((sel) => allowed.has(sel.service_id));
    if (next.length !== state.selected_services.length) {
      dispatch({ type: "set_selected_services", selected_services: next });
    }
  }, [intentForCatalog, filteredServices]); // eslint-disable-line react-hooks/exhaustive-deps

  const hasExtrasLineItemsOnSelection = useMemo(
    () =>
      selectedServicesHaveExtrasLineItems(
        state.selected_services,
        filteredServices as PublicService[]
      ),
    [state.selected_services, filteredServices]
  );

  useEffect(() => {
    if (state.stage !== "extras") return;
    if (!hasExtrasLineItemsOnSelection) {
      dispatch({ type: "set_stage", stage: "review" });
    }
  }, [state.stage, hasExtrasLineItemsOnSelection]);

  const estimate = useMemo(
    () => calculateEstimate(state.selected_services, filteredServices as PublicService[], { currency: "gbp" }),
    [state.selected_services, filteredServices]
  );

  const milestones = useMemo(() => getMilestones(state.intent), [state.intent]);
  const completed = useMemo(() => computeCompleted(state, state.intent), [state]);
  const progress = useMemo(() => {
    if (state.submit.status === "success") return 1;
    const total = milestones.length || 1;
    const done = milestones.filter((m) => completed.has(m)).length;
    return done / total;
  }, [milestones, completed, state.submit.status]);

  // Auto-advance stage based on intent selection if user revisits
  useEffect(() => {
    if (!state.intent && state.stage !== "intent") dispatch({ type: "set_stage", stage: "intent" });
  }, [state.intent, state.stage]);

  const canContinueFromServices =
    Array.isArray(state.selected_services) &&
    state.selected_services.length > 0 &&
    state.selected_services.every((sel) => {
      const svc = filteredServices.find((s) => s.id === sel.service_id);
      if (!svc) return false;
      if (svc.pricing_mode !== "tiered") return true;
      return (
        Array.isArray(sel.selected_tiers) &&
        sel.selected_tiers.some((t) => (t.quantity ?? 0) > 0)
      );
    });

  const canContinueFromExtras =
    canContinueFromServices &&
    state.selected_services.some(
      (s) =>
        (s.base_quantity ?? 0) > 0 ||
        (s.selected_tiers || []).some((t) => (t.quantity ?? 0) > 0) ||
        (s.add_ons || []).some((a) => (a.quantity ?? 0) > 0)
    );

  const canEditExtras = useMemo(() => {
    if (!Array.isArray(state.selected_services) || state.selected_services.length === 0) return false;
    return state.selected_services.some((sel) =>
      Array.isArray(sel.add_ons) && sel.add_ons.some((a) => (a.quantity ?? 0) > 0)
    );
  }, [state.selected_services]);

  const goto = React.useCallback((stage: typeof state.stage) => {
    // "Change option" (from ServicesStage) means the user wants to pick a different intent.
    // Reset the flow so progress isn't stuck at the already-completed "choose_intent" milestone.
    if (stage === "intent") {
      dispatch({ type: "reset" });
      return;
    }

    // When coming from estimate and choosing "Book now", switch to booking so schedule/address stages
    // and shell copy match. Keep `intent === "estimate"` for enquiry_contact / enquiry_message so the
    // shell and progress stay on the estimate funnel (submit still sends estimate via intent / lead_intent).
    if (state.intent === "estimate" && String(stage).startsWith("booking_")) {
      dispatch({ type: "set_intent_only", intent: "booking" });
    }

    directionRef.current = "forward";
    dispatch({ type: "set_stage", stage });
  }, [state.intent]);

  const goBack = React.useCallback(() => {
    directionRef.current = "back";
    dispatch({ type: "go_back" });
  }, []);

  const handleSubmitEnquiry = async () => {
    const shouldBypassEnquirySubmit =
      typeof import.meta !== "undefined" &&
      import.meta.env?.MODE === "development" &&
      import.meta.env?.VITE_BYPASS_ENQUIRY_SUBMIT === "true";
    if (shouldBypassEnquirySubmit) {
      dispatch({ type: "submit_success", message: "Estimate sent! (local dev bypass)" });
      goto("done");
      return;
    }
    if (!websiteId) {
      dispatch({ type: "submit_error", error: "Website ID missing." });
      return;
    }
    if (!state.contact.name.trim() || !validateEmail(state.contact.email)) {
      dispatch({ type: "submit_error", error: "Please enter your name and a valid email." });
      return;
    }

    dispatch({ type: "submit_start" });
    try {
      const url = `${apiBaseUrl.replace(/\/$/, "")}/api/enquiries/submit`;
      const payload = {
        websiteId,
        formData: {
          name: state.contact.name.trim(),
          email: state.contact.email.trim(),
          phone: state.contact.phone.trim() || undefined,
          message: state.contact.message.trim() || undefined,
          attachments: state.attachments,
          // Send the original lead intent so the app can show the right advanced lead details.
          intent: state.lead_intent ?? state.intent,
          selected_services: state.selected_services,
          estimate_total: estimate.total,
          estimate_visibility: estimate.visibility,
        },
      };

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        throw new Error(json.error || `Failed to submit enquiry (${res.status})`);
      }
      const { trackMarketingLead } = await import("@/app/utils/marketing-pixels");
      trackMarketingLead();
      dispatch({
        type: "submit_success",
        message:
          "Thanks — your enquiry has been sent. We’ve also sent a confirmation to your email.",
      });
      goto("done");
    } catch (e) {
      dispatch({
        type: "submit_error",
        error: e instanceof Error ? e.message : "Failed to submit enquiry",
      });
    }
  };

  const handleSubmitBooking = async () => {
    if (!websiteId) {
      dispatch({ type: "submit_error", error: "Website ID missing." });
      return;
    }
    if (!state.contact.name.trim() || !validateEmail(state.contact.email) || !validateUKPhone(state.contact.phone)) {
      dispatch({ type: "submit_error", error: "Please enter your name, a valid email, and a valid phone number." });
      return;
    }
    if (!state.address.line1.trim() || !state.address.city.trim() || !validatePostcode(state.address.postcode)) {
      dispatch({ type: "submit_error", error: "Please enter a valid address and postcode." });
      return;
    }

    const bookingMode = booking.bookingMode;
    if (!hasValidBookingSchedule(state.schedule, bookingMode)) {
      dispatch({ type: "submit_error", error: "Please select a time slot." });
      return;
    }

    dispatch({ type: "submit_start" });
    try {
      const url = `${apiBaseUrl.replace(/\/$/, "")}/api/bookings/create`;
      const serviceDescription =
        buildServiceDescription(state.selected_services, filteredServices as PublicService[]) ||
        "Selected services";

      type BookingPayload = {
        website_id: string;
        customer_name: string;
        customer_email: string;
        customer_phone: string;
        service_description: string;
        selected_services: SelectedServiceItem[];
        estimate_total: number;
        service_address: {
          line1: string;
          line2?: string;
          postcode: string;
          city: string;
          country: string;
        };
        booking_mode: string;
        confirmed_date?: string;
        confirmed_start_time?: string;
        confirmed_end_time?: string;
        requested_slots?: Array<{ date: string; start_time: string; end_time: string }>;
      };

      const payload: BookingPayload = {
        website_id: websiteId,
        customer_name: state.contact.name.trim(),
        customer_email: state.contact.email.trim(),
        customer_phone: state.contact.phone.trim(),
        service_description: serviceDescription,
        selected_services: state.selected_services,
        estimate_total: estimate.total,
        service_address: {
          line1: state.address.line1.trim(),
          line2: state.address.line2.trim() || undefined,
          postcode: formatPostcode(state.address.postcode),
          city: state.address.city.trim(),
          country: state.address.country || "UK",
        },
        booking_mode: bookingMode,
      };

      if (bookingMode === "instant") {
        payload.confirmed_date = state.schedule.confirmed_date;
        payload.confirmed_start_time = state.schedule.confirmed_start_time;
        payload.confirmed_end_time = state.schedule.confirmed_end_time;
      } else {
        payload.requested_slots = state.schedule.requested_slots;
      }

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        throw new Error(json.error || `Failed to create booking (${res.status})`);
      }
      const { trackMarketingLead: trackLeadBooking } = await import("@/app/utils/marketing-pixels");
      trackLeadBooking();
      dispatch({
        type: "submit_success",
        message:
          "Booking submitted successfully. We’ve also sent a confirmation to your email.",
      });
      goto("done");
    } catch (e) {
      dispatch({
        type: "submit_error",
        error: e instanceof Error ? e.message : "Failed to submit booking",
      });
    }
  };

  const onStartOver = () => {
    // Reset the entire guided-flow model so progress returns to 0%.
    dispatch({ type: "reset" });
  };

  const secondaryActions = undefined;
  const callbacksEqual = (
    prevAction?: { label: string; onClick: () => void; disabled?: boolean },
    nextAction?: { label: string; onClick: () => void; disabled?: boolean }
  ) =>
    prevAction?.label === nextAction?.label &&
    prevAction?.onClick === nextAction?.onClick &&
    prevAction?.disabled === nextAction?.disabled;

  const setTopActionsForStage = React.useCallback(
    (stage: typeof state.stage, actions: GuidedFlowTopActions | null) => {
      setTopActionsStage((prevStage) => (prevStage === stage ? prevStage : stage));
      setTopActions((prevActions) => {
        if (!actions && !prevActions) return prevActions;
        if (!actions || !prevActions) return actions;
        if (
          callbacksEqual(prevActions.back, actions.back) &&
          callbacksEqual(prevActions.primary, actions.primary)
        ) {
          return prevActions;
        }
        return actions;
      });
    },
    []
  );

  const onEditServices = React.useCallback(() => goto("services"), [goto]);
  const onEditExtras = React.useCallback(
    () => goto(hasExtrasLineItemsOnSelection ? "extras" : "services"),
    [goto, hasExtrasLineItemsOnSelection]
  );
  const onReviewPrimaryAction = React.useCallback(() => goto("enquiry_contact"), [goto]);
  const onCloseEstimate = React.useCallback(() => dispatch({ type: "reset" }), []);

  const shellProps = {
    state,
    estimate,
    progress,
    guidedFlowSectionTitle,
    guidedFlowSectionSubtitle,
    guidedFlowBookingTitle,
    guidedFlowBookingDescription,
    guidedFlowEnquiryTitle,
    guidedFlowEnquiryDescription,
    guidedFlowEstimateTitle,
    guidedFlowEstimateDescription,
    onStartOver,
    sectionRef,
    stage: state.stage,
    direction: directionRef.current,
    topActions,
    topActionsStage,
  };

  const wrapGuidedSection = (shell: React.ReactNode) => {
    const sectionBgClass = "bg-[var(--bg)]";
    const sectionOrder: string[] =
      siteData.pageMode === "multi"
        ? (siteData.pages?.[0]?.sections ?? [])
        : (siteData.singlePageSections ?? []);
    const heroIndex = sectionOrder.indexOf("hero");
    const guidedIndex = sectionOrder.indexOf("guidedFlow");
    const guidedFollowsHero =
      heroIndex >= 0 && guidedIndex === heroIndex + 1;
    /** Extra top gap after hero only when legacy spacing (no CMS layout runtime). */
    const afterHeroSpacingClass =
      guidedFollowsHero && !hasSiteLayout(siteData)
        ? "mt-10 md:mt-14"
        : "";
    if (guidedFlowLayoutTokens) {
      return (
        <SectionContainer
          id="guidedFlow"
          siteData={siteData}
          layout={guidedFlowLayoutTokens}
          background="transparent"
          className={`${sectionBgClass} ${afterHeroSpacingClass}`.trim()}
          style={mergedSectionStyle}
          maxWidth="max-w-6xl"
          marginBottom={false}
        >
          {shell}
        </SectionContainer>
      );
    }
    return (
      <section
        id="guidedFlow"
        className={`w-full ${sectionBgClass} ${afterHeroSpacingClass}`}
        style={mergedSectionStyle}
      >
        <div className="mx-auto w-full min-w-0 max-w-6xl px-4 py-12 sm:px-6 sm:py-14 md:px-10 md:py-16 lg:px-12 lg:py-20">
          {shell}
        </div>
      </section>
    );
  };

  
  if (servicesError) {
    return wrapGuidedSection(
      <GuidedFlowShell {...shellProps}>
        {() => (
          <div
            className={`${guidedFlowDestructiveCalloutClass} ${guidedFlowShadowSmClass} !rounded-2xl !p-5 leading-relaxed`}
          >
            {servicesError}
          </div>
        )}
      </GuidedFlowShell>
    );
  }

  return wrapGuidedSection(
    <GuidedFlowShell {...shellProps}>
      {(renderStage, renderIntent) => (
        <>
          {servicesLoading && filteredServices.length === 0 && (
            <div className="mb-4 text-sm font-[family-name:var(--font-family)] text-[color-mix(in_srgb,var(--text)_62%,var(--bg))]">
              Loading services…
            </div>
          )}

          {renderStage === "intent" && (
            <IntentStage
              state={state}
              bookingEnabled={booking.isEnabled}
              showBooking={intentAvailability.booking}
              showEnquiry={intentAvailability.enquiry}
              showEstimate={intentAvailability.estimate}
              bookingTitle={guidedFlowBookingTitle}
              bookingDescription={guidedFlowBookingDescription}
              bookingNotAvailableText={guidedFlowBookingNotAvailableText}
              enquiryTitle={guidedFlowEnquiryTitle}
              enquiryDescription={guidedFlowEnquiryDescription}
              estimateTitle={guidedFlowEstimateTitle}
              estimateDescription={guidedFlowEstimateDescription}
              onSelectIntent={(intent) => dispatch({ type: "set_intent", intent })}
            />
          )}

          {renderStage === "services" && (
            <ServicesStage
              services={filteredServices as PublicService[]}
              selected={state.selected_services}
              canContinue={canContinueFromServices}
              intent={renderIntent}
              estimateTotal={estimate.total}
              estimateVisibility={estimate.visibility}
              onGoto={goto}
              onChangeSelected={(next) =>
                dispatch({ type: "set_selected_services", selected_services: next })
              }
              nextStageAfterServices={
                renderIntent === "estimate"
                  ? "enquiry_contact"
                  : renderIntent === "booking"
                    ? "booking_schedule"
                    : hasExtrasLineItemsOnSelection
                      ? "extras"
                      : "review"
              }
              onTopActionsChange={setTopActionsForStage}
            />
          )}

          {renderStage === "extras" &&
            renderIntent === "enquiry" &&
            hasExtrasLineItemsOnSelection && (
              <ExtrasStage
                services={filteredServices as PublicService[]}
                selected={state.selected_services}
                canContinue={canContinueFromExtras}
                onGoto={goto}
                onChangeSelected={(next) =>
                  dispatch({ type: "set_selected_services", selected_services: next })
                }
                onTopActionsChange={setTopActionsForStage}
              />
            )}

          {renderStage === "review" &&
            (renderIntent === "enquiry" || renderIntent === "booking") && (
              <ReviewStage
                intent={renderIntent}
                estimate={estimate}
                canEditExtras={canEditExtras}
                onEditServices={onEditServices}
                onEditExtras={onEditExtras}
                onBack={goBack}
                primaryLabel={
                  renderIntent === "booking"
                    ? guidedFlowPrimaryLabelBooking
                    : guidedFlowPrimaryLabelEnquiry
                }
                onPrimaryAction={
                  renderIntent === "booking"
                    ? () => goto("booking_schedule")
                    : onReviewPrimaryAction
                }
                secondaryActions={secondaryActions}
                onTopActionsChange={setTopActionsForStage}
              />
            )}

          {renderStage === "booking_schedule" &&
            renderIntent === "booking" &&
            websiteId && (
              <BookingScheduleStage
                state={state}
                dispatch={dispatch}
                bookingMode={booking.bookingMode}
                websiteId={websiteId}
                apiBaseUrl={apiBaseUrl}
                typography={typography}
                spacing={spacing}
                primaryColor={primaryColor}
                goto={goto}
                onTopActionsChange={setTopActionsForStage}
              />
            )}

          {renderStage === "booking_contact" && renderIntent === "booking" && (
            <BookingDetailsStage
              state={state}
              estimate={estimate}
              dispatch={dispatch}
              goto={goto}
              onSubmitBooking={handleSubmitBooking}
              onTopActionsChange={setTopActionsForStage}
            />
          )}

          {renderStage === "enquiry_contact" &&
            (renderIntent === "enquiry" || renderIntent === "estimate") && (
              <EnquiryContactStage
                state={state}
                estimate={estimate}
                dispatch={dispatch}
                goto={goto}
                onSubmitEnquiry={handleSubmitEnquiry}
                onTopActionsChange={setTopActionsForStage}
              />
            )}

          {renderStage === "enquiry_message" &&
            renderIntent === "enquiry" && (
              <EnquiryMessageStage
                state={state}
                estimate={estimate}
                dispatch={dispatch}
                goto={goto}
                apiBaseUrl={apiBaseUrl}
                onSubmitEnquiry={handleSubmitEnquiry}
                onTopActionsChange={setTopActionsForStage}
              />
            )}

          {renderStage === "done" && (
            <DoneStage
              state={state}
              intent={renderIntent}
              estimate={estimate}
              onCloseEstimate={onCloseEstimate}
              bookingEnabled={booking.isEnabled}
              goto={goto}
              onTopActionsChange={setTopActionsForStage}
            />
          )}
        </>
      )}
    </GuidedFlowShell>
  );
}

