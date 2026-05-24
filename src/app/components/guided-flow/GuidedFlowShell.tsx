import React from "react";
import { Button } from "../Button";
import { ProgressBar } from "./ProgressBar";
import { EnquiryJourneyAside } from "./EnquiryJourneyAside";
import type { GuidedFlowState } from "./types";
import type { EstimateResult } from "./types";
import { formatGBP } from "./progress";
import {
  guidedFlowSeekBackClass,
  guidedFlowSeekPrimaryClass,
  guidedFlowShadowMdClass,
  guidedFlowStageBelowProgressScaleClass,
} from "./layoutTokens";

const pricingAsideChromeClass = [
  "relative flex flex-col justify-between overflow-hidden rounded-xl border border-[color-mix(in_srgb,var(--surface)_50%,transparent)] bg-[color-mix(in_srgb,var(--surface)_82%,transparent)] p-5 text-center backdrop-blur-md sm:p-6 md:col-span-5 md:p-8 before:pointer-events-none before:absolute before:-right-4 before:-top-4 before:h-24 before:w-24 before:rounded-full before:bg-[color-mix(in_srgb,var(--accent)_22%,transparent)] before:blur-2xl before:content-['']",
  guidedFlowShadowMdClass,
].join(" ");

export type GuidedFlowTopActions = {
  back?: {
    label: string;
    onClick: () => void;
    disabled?: boolean;
  };
  primary?: {
    label: string;
    onClick: () => void;
    disabled?: boolean;
  };
};

export function GuidedFlowShell({
  state,
  stage,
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
  direction,
  topActions,
  topActionsStage,
  children,
}: {
  state: GuidedFlowState;
  stage: GuidedFlowState["stage"];
  estimate: EstimateResult;
  progress: number;
  guidedFlowSectionTitle: string;
  guidedFlowSectionSubtitle: string;
  guidedFlowBookingTitle: string;
  guidedFlowBookingDescription: string;
  guidedFlowEnquiryTitle: string;
  guidedFlowEnquiryDescription: string;
  guidedFlowEstimateTitle: string;
  guidedFlowEstimateDescription: string;
  onStartOver: () => void;
  sectionRef?: React.RefObject<HTMLDivElement | null>;
  direction: "forward" | "back";
  topActions: GuidedFlowTopActions | null;
  topActionsStage: GuidedFlowState["stage"] | null;
  children: (
    renderStage: GuidedFlowState["stage"],
    renderIntent: GuidedFlowState["intent"]
  ) => React.ReactNode;
}) {
  const showRightAside = Boolean(state.intent);
  const prefersReducedMotionRef = React.useRef(false);
  const [visibleStage, setVisibleStage] = React.useState(stage);
  const [phase, setPhase] = React.useState<"idle" | "exiting" | "entering">("idle");
  const [renderStage, setRenderStage] = React.useState(stage);
  const [renderIntent, setRenderIntent] = React.useState<GuidedFlowState["intent"]>(state.intent);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    prefersReducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  React.useEffect(() => {
    if (stage === visibleStage) return;

    const isIntentToServices = visibleStage === "intent" && stage === "services";
    if (isIntentToServices) {
      setRenderStage(stage);
      setRenderIntent(state.intent);
      setVisibleStage(stage);
      setPhase("entering");
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setPhase("idle");
        });
      });
      return;
    }

    setPhase("exiting");

    const exitTimer = window.setTimeout(() => {
      setRenderStage(stage);
      setRenderIntent(state.intent);
      setVisibleStage(stage);
      setPhase("entering");

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setPhase("idle");
        });
      });
    }, prefersReducedMotionRef.current ? 150 : 220);

    return () => window.clearTimeout(exitTimer);
  }, [stage, visibleStage, state.intent]);

  React.useEffect(() => {
    if (stage !== visibleStage) return;
    if (renderIntent === state.intent) return;
    setRenderIntent(state.intent);
  }, [stage, visibleStage, renderIntent, state.intent]);

  const activeStage = renderStage;
  const activeIntent = renderIntent;
  const isEstimateFlow =
    activeIntent === "estimate" || state.lead_intent === "estimate";
  const isBookingFlow = activeIntent === "booking";

  const estimateStep = (() => {
    if (!isEstimateFlow) return 0;
    if (activeStage === "services") return 1;
    if (activeStage === "enquiry_contact") return 2;
    if (activeStage === "done") return 3;
    return 1;
  })();

  const bookingStep = (() => {
    if (!isBookingFlow) return 0;
    if (activeStage === "services") return 1;
    if (activeStage === "booking_schedule") return 2;
    if (activeStage === "booking_contact" || activeStage === "booking_address") return 3;
    if (activeStage === "done") return 4;
    return 1;
  })();

  const transitionEaseClass =
    direction === "forward"
      ? "ease-[cubic-bezier(0.22,1,0.36,1)]"
      : "ease-[cubic-bezier(0.22,1,0.36,1)]";
  const transitionClass = prefersReducedMotionRef.current
    ? phase === "exiting"
      ? "opacity-0 transition-opacity duration-[150ms] ease-in"
      : phase === "entering"
        ? "opacity-0"
        : "opacity-100 transition-opacity duration-[150ms] ease-out"
    : phase === "exiting"
      ? "opacity-0 transition-opacity duration-[220ms] ease-in"
      : phase === "entering"
        ? "opacity-0"
        : `opacity-100 transition-opacity duration-[300ms] ${transitionEaseClass}`;
  const activeTopActions = topActionsStage === activeStage ? topActions : null;
  const renderTopActions = () => {
    if (!activeTopActions || (!activeTopActions.back && !activeTopActions.primary)) return null;
    return (
      <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-[color-mix(in_srgb,var(--stroke)_60%,transparent)] bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] px-1.5 py-1">
        {activeTopActions.back && (
          <Button
            variant="ghost"
            className={`${guidedFlowSeekBackClass} !w-auto !py-1.5 !text-sm sm:!w-auto sm:!justify-center`}
            onClick={activeTopActions.back.onClick}
            disabled={activeTopActions.back.disabled}
          >
            {activeTopActions.back.label}
          </Button>
        )}
        {activeTopActions.primary && (
          <Button
            variant="primary"
            className={`${guidedFlowSeekPrimaryClass} !w-auto sm:!min-w-[9.5rem] !rounded-full !px-4 !py-1.5 !text-sm`}
            onClick={activeTopActions.primary.onClick}
            disabled={activeTopActions.primary.disabled}
          >
            {activeTopActions.primary.label}
          </Button>
        )}
      </div>
    );
  };

  const renderPricingAside = (eyebrow: string, showHelper: boolean) => (
    <div className={pricingAsideChromeClass}>
      <div className="relative z-[1] flex flex-col items-center">
        <span className="mb-2 text-xs font-bold font-[family-name:var(--font-family)] uppercase tracking-[0.05em] text-[color-mix(in_srgb,var(--text)_55%,var(--bg))]">
          {eyebrow}
        </span>
        <div className="mb-4 flex w-full max-w-[14rem] flex-col items-center gap-2">
          {estimate.visibility !== "hidden" ? (
            <div className="font-[family-name:var(--font-family)] text-3xl font-black tabular-nums tracking-tighter text-[var(--text)] sm:text-4xl sm:leading-none md:text-5xl">
              {formatGBP(estimate.total)}
            </div>
          ) : (
            <div
              className="font-[family-name:var(--font-family)] text-3xl font-black tabular-nums text-[color-mix(in_srgb,var(--text)_45%,var(--bg))] sm:text-4xl"
              aria-hidden
            >
              —
            </div>
          )}
          {showHelper && estimate.visibility !== "hidden" && (
            <p className="text-center text-xs font-[family-name:var(--font-family)] leading-snug text-[color-mix(in_srgb,var(--text)_58%,var(--bg))]">
              Fixed service prices plus any add-ons you've selected.
            </p>
          )}
        </div>
        <button
          type="button"
          className="text-sm font-semibold font-[family-name:var(--font-family)] text-[var(--accent)] underline-offset-4 transition-opacity hover:opacity-90 hover:underline"
          onClick={onStartOver}
        >
          Start over
        </button>
      </div>
    </div>
  );

  return (
    <div ref={sectionRef} className="w-full">
      <div className="mx-auto w-full max-w-4xl min-w-0">
        <div
          className="rounded-2xl border border-[color-mix(in_srgb,var(--stroke)_70%,transparent)] bg-[var(--surface)] px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10"
          style={{
            boxShadow:
              "0 4px 14px rgba(15, 23, 42, 0.05), 0 22px 56px -12px rgba(15, 23, 42, 0.14)",
          }}
        >
          <div className={isEstimateFlow ? "mb-4" : "mb-4 sm:mb-6 md:mb-8"}>
            <header className="mb-4 sm:mb-5 md:mb-8">
              <h2 className="font-bold font-[family-name:var(--font-family)] tracking-tight text-[var(--text)] text-xl leading-snug sm:text-2xl sm:leading-tight md:text-3xl md:leading-[1.12] lg:text-4xl">
                {activeIntent === "booking"
                  ? guidedFlowBookingTitle
                  : activeIntent === "enquiry"
                    ? guidedFlowEnquiryTitle
                    : activeIntent === "estimate"
                      ? guidedFlowEstimateTitle
                      : guidedFlowSectionTitle}
              </h2>
              {activeStage !== "done" && (
                <p className="mt-1.5 max-w-2xl font-[family-name:var(--font-family)] font-medium leading-snug text-[color-mix(in_srgb,var(--text)_68%,var(--bg))] text-sm sm:mt-2 sm:text-base md:mt-3 md:text-lg">
                  {activeIntent === "booking"
                    ? guidedFlowBookingDescription
                    : activeIntent === "enquiry"
                      ? guidedFlowEnquiryDescription
                      : activeIntent === "estimate"
                        ? guidedFlowEstimateDescription
                        : guidedFlowSectionSubtitle}
                </p>
              )}
            </header>

            {(isEstimateFlow || isBookingFlow) && activeStage !== "done" ? (
              <div className="max-w-[32.5rem] lg:max-w-4xl">
                <div className="flex flex-col items-start gap-3">
                  <div
                    className={[
                      "inline-flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--stroke)_72%,transparent)] bg-[color-mix(in_srgb,var(--text)_2.5%,var(--surface))] px-3 py-1.5",
                      guidedFlowShadowMdClass,
                    ].join(" ")}
                  >
                    <span className="text-xs font-semibold text-[var(--text)]">
                      Step {isEstimateFlow ? estimateStep : bookingStep} of {isEstimateFlow ? 3 : 4}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {(isEstimateFlow ? [1, 2, 3] : [1, 2, 3, 4]).map((step) => {
                        const active = (isEstimateFlow ? estimateStep : bookingStep) === step;
                        return (
                          <span
                            key={step}
                            className={`inline-block h-2.5 w-2.5 rounded-full transition-transform duration-200 ${
                              active ? "scale-110" : "scale-100"
                            }`}
                            style={{
                              background: active
                                ? "var(--accent)"
                                : "color-mix(in_srgb, var(--text) 25%, transparent)",
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className={[
                  "grid grid-cols-1 gap-3 sm:gap-4 md:gap-6",
                  showRightAside ? "md:grid-cols-12" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <div
                  className={[
                    "flex min-w-0 flex-col rounded-xl p-4 sm:p-5 md:p-7 lg:p-8",
                    "bg-[color-mix(in_srgb,var(--text)_2.5%,var(--surface))]",
                    guidedFlowShadowMdClass,
                    showRightAside ? "md:col-span-7" : "md:col-span-12",
                  ].join(" ")}
                >
                  <ProgressBar value={progress} label="Current progress" variant="editorial" />
                </div>

                {showRightAside && state.intent === "enquiry" && (
                  <div className={pricingAsideChromeClass}>
                    <EnquiryJourneyAside onStartOver={onStartOver} />
                  </div>
                )}

                {showRightAside && state.intent === "booking" && renderPricingAside("Current total", true)}
                {showRightAside && state.intent === "estimate" && renderPricingAside("Estimate", false)}
              </div>
            )}
            <div className="mt-1 flex justify-center">
              {renderTopActions()}
            </div>
          </div>

          <div
            className={[
              guidedFlowStageBelowProgressScaleClass,
              isEstimateFlow || isBookingFlow ? "mx-auto max-w-[32.5rem] lg:max-w-4xl" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <div className={`overflow-hidden will-change-transform ${transitionClass}`}>
              {children(renderStage, renderIntent)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
