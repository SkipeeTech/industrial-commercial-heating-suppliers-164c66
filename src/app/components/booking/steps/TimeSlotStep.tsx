import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Check, Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import type { TypographyTokens, SpacingTokens } from '../../hero/types';
import { useAvailableSlots } from '../hooks/useAvailableSlots';
import {
  formatTimeSlot,
  groupSlotsByDate,
  formatDateCard,
  formatDateLong,
} from '../utils/booking-utils';

interface TimeSlotStepProps {
  data: {
    confirmed_date?: string;
    confirmed_start_time?: string;
    confirmed_end_time?: string;
    requested_slots?: Array<{ date: string; start_time: string; end_time: string }>;
  };
  onChange: (field: string, value: any) => void;
  errors: Record<string, string>;
  bookingMode: 'instant' | 'request';
  websiteId: string;
  apiBaseUrl: string;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  primaryColor: string;
  Button: any;
  /** When true (e.g. guided flow), use smaller type scale to match step panels. */
  compactTypography?: boolean;
  /** Optional custom heading copy (used by guided flow). */
  title?: string;
  subtitle?: string;
  /** Optional heading classnames (used by guided flow tokens). */
  titleClassName?: string;
  subtitleClassName?: string;
}

export function TimeSlotStep({
  data,
  onChange,
  errors,
  bookingMode,
  websiteId,
  apiBaseUrl,
  typography,
  spacing,
  primaryColor,
  Button,
  compactTypography = false,
  title,
  subtitle,
  titleClassName,
  subtitleClassName,
}: TimeSlotStepProps) {
  const ty = useMemo((): TypographyTokens => {
    if (!compactTypography) return typography;
    return {
      ...typography,
      h3: { ...typography.h3, size: "20px" },
      h4: { ...typography.h4, size: "18px" },
      body: { ...typography.body, size: "14px" },
      bodyLarge: {
        ...(typography.bodyLarge ?? typography.body),
        size: "16px",
      },
      label: typography.label ? { ...typography.label, size: "11px" } : typography.label,
    };
  }, [compactTypography, typography]);

  const { slots, loading, error } = useAvailableSlots({
    websiteId,
    apiBaseUrl,
    enabled: !!websiteId,
  });

  const slotsByDate = groupSlotsByDate(slots);
  const sortedDates = Object.keys(slotsByDate).sort();
  const sortedDatesKey = sortedDates.join('|');

  /** Null until user picks a date or data hydrates from an existing booking selection */
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  /** In phase 2, full date carousel is hidden until user taps "Change date". */
  const [datePickerExpanded, setDatePickerExpanded] = useState(false);

  const dateScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    if (sortedDates.length === 0) return;

    let fromData: string | null = null;
    if (data.confirmed_date && slotsByDate[data.confirmed_date]) {
      fromData = data.confirmed_date;
    } else if (
      bookingMode === 'request' &&
      data.requested_slots?.[0]?.date &&
      slotsByDate[data.requested_slots[0].date]
    ) {
      fromData = data.requested_slots[0].date;
    }

    setSelectedDate((prev) => {
      if (prev && slotsByDate[prev]) return prev;
      if (fromData) return fromData;
      return null;
    });
  }, [sortedDatesKey, bookingMode, data.confirmed_date, data.requested_slots]);

  const checkScrollButtons = () => {
    const el = dateScrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    if (selectedDate == null) setDatePickerExpanded(false);
  }, [selectedDate]);

  useEffect(() => {
    checkScrollButtons();
    const el = dateScrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', checkScrollButtons);
    return () => el.removeEventListener('scroll', checkScrollButtons);
  }, [sortedDatesKey, datePickerExpanded, selectedDate]);

  const scrollDates = (dir: 'left' | 'right') => {
    const el = dateScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'left' ? -280 : 280, behavior: 'smooth' });
  };

  /** Expands date carousel and drops committed times so the next pick is a fresh selection (no "change slot?" dialog). */
  const beginChangeDate = () => {
    setChangeDialog({ open: false, oldSlot: null, newSlot: null });
    if (bookingMode === 'instant') {
      onChange('confirmed_start_time', '');
      onChange('confirmed_end_time', '');
    } else {
      onChange('requested_slots', []);
    }
    setDatePickerExpanded(true);
  };

  type SlotInfo = { date: string; start_time: string; end_time: string };
  const [changeDialog, setChangeDialog] = useState<{
    open: boolean;
    oldSlot: SlotInfo | null;
    newSlot: SlotInfo | null;
  }>({ open: false, oldSlot: null, newSlot: null });

  const applyNewSlot = (newSlot: SlotInfo) => {
    if (bookingMode === 'instant') {
      onChange('confirmed_date', newSlot.date);
      onChange('confirmed_start_time', newSlot.start_time);
      onChange('confirmed_end_time', newSlot.end_time);
      setSelectedDate(newSlot.date);
    } else {
      const current = data.requested_slots || [];
      const withoutOld = changeDialog.oldSlot
        ? current.filter(
            (s) =>
              !(
                s.date === changeDialog.oldSlot!.date &&
                s.start_time === changeDialog.oldSlot!.start_time &&
                s.end_time === changeDialog.oldSlot!.end_time
              )
          )
        : current;
      const updated = [...withoutOld, newSlot].slice(0, 3);
      onChange('requested_slots', updated);
    }
    setChangeDialog({ open: false, oldSlot: null, newSlot: null });
  };

  const handleSlotSelect = (date: string, startTime: string, endTime: string) => {
    const newSlot: SlotInfo = { date, start_time: startTime, end_time: endTime };
    if (bookingMode === 'instant') {
      const hasCurrent =
        data.confirmed_date && data.confirmed_start_time && data.confirmed_end_time;
      const isSame =
        data.confirmed_date === date &&
        data.confirmed_start_time === startTime &&
        data.confirmed_end_time === endTime;
      if (hasCurrent && !isSame) {
        setChangeDialog({
          open: true,
          oldSlot: {
            date: data.confirmed_date!,
            start_time: data.confirmed_start_time!,
            end_time: data.confirmed_end_time!,
          },
          newSlot,
        });
        return;
      }
      onChange('confirmed_date', date);
      onChange('confirmed_start_time', startTime);
      onChange('confirmed_end_time', endTime);
      setSelectedDate(date);
    } else {
      const currentSlots = data.requested_slots || [];
      const exists = currentSlots.some(
        (s) => s.date === date && s.start_time === startTime && s.end_time === endTime
      );
      if (exists) {
        const newSlots = currentSlots.filter(
          (s) => !(s.date === date && s.start_time === startTime && s.end_time === endTime)
        );
        onChange('requested_slots', newSlots);
        return;
      }
      if (currentSlots.length > 0) {
        setChangeDialog({
          open: true,
          oldSlot: currentSlots[0],
          newSlot,
        });
        return;
      }
      onChange('requested_slots', [...currentSlots, newSlot]);
    }
  };

  const isSlotSelected = (date: string, startTime: string, endTime: string): boolean => {
    if (bookingMode === 'instant') {
      return (
        data.confirmed_date === date &&
        data.confirmed_start_time === startTime &&
        data.confirmed_end_time === endTime
      );
    }
    return (data.requested_slots || []).some(
      (s) => s.date === date && s.start_time === startTime && s.end_time === endTime
    );
  };

  const selectedSlotsCount =
    bookingMode === 'request' ? (data.requested_slots || []).length : 0;
  const currentDateSlots = selectedDate ? slotsByDate[selectedDate] || [] : [];
  const availableCount = currentDateSlots.filter((s) => s.available).length;

  const cardBase: React.CSSProperties = {
    background: 'var(--surface)',
    border: '1px solid var(--stroke)',
    borderRadius: 'var(--radius-lg)',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
  };

  const sectionHeader: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  };

  const sectionTitle: React.CSSProperties = {
    fontSize: ty.bodyLarge?.size || '18px',
    fontFamily: 'var(--font-family)',
    fontWeight: 600,
    color: 'var(--text)',
  };

  const dateCardStyle = (isSelected: boolean): React.CSSProperties => ({
    flexShrink: 0,
    width: 80,
    minHeight: 96,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'var(--radius-lg)',
    border: `2px solid ${isSelected ? primaryColor : 'var(--stroke)'}`,
    background: isSelected ? primaryColor : 'var(--surface)',
    color: isSelected ? '#fff' : 'var(--text)',
    fontFamily: 'var(--font-family)',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  });

  const slotButtonStyle = (selected: boolean, available: boolean): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: `${spacing.sm} ${spacing.md}`,
    borderRadius: 'var(--radius-lg)',
    border: `2px solid ${selected ? primaryColor : 'var(--stroke)'}`,
    background: available ? (selected ? `${primaryColor}15` : 'var(--surface)') : 'var(--surfaceAlt)',
    color: available ? 'var(--text)' : 'var(--textMuted)',
    cursor: available ? 'pointer' : 'not-allowed',
    opacity: available ? 1 : 0.6,
    transition: 'all 0.2s ease',
    fontFamily: 'var(--font-family)',
    fontSize: ty.body.size,
    fontWeight: selected ? 600 : 500,
    textAlign: 'left',
    width: '100%',
  });

  if (loading) {
    return (
      <div
        role="status"
        aria-label="Loading available time slots"
        style={{ textAlign: 'center', padding: spacing.xl }}
      >
        <div
          className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[var(--strokeSoft)] border-t-[var(--accent)]"
          style={{ fontFamily: 'var(--font-family)' }}
        />
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          padding: spacing.md,
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          borderRadius: 'var(--radius-md)',
          color: '#dc2626',
          fontSize: ty.body.size,
        }}
      >
        {error}
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: spacing.xl }}>
        <div style={{ fontSize: ty.body.size, color: 'var(--textMuted)' }}>
          No available time slots found. Please try a different date range or contact us directly.
        </div>
      </div>
    );
  }

  const showFullDatePicker = selectedDate === null || datePickerExpanded;
  const showTimeGrid = selectedDate !== null && !datePickerExpanded;

  const dateHeaderStyle: React.CSSProperties = {
    ...sectionHeader,
    marginBottom: spacing.md,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.lg, width: '100%' }}>
      <div>
        <h2
          className={titleClassName}
          style={
            titleClassName
              ? undefined
              : {
                  fontSize: ty.h3.size,
                  fontFamily: 'var(--font-family)',
                  fontWeight: 600,
                  color: 'var(--text)',
                  marginBottom: spacing.sm,
                }
          }
        >
          {title ?? 'Select your preferred time slots'}
        </h2>
        <p
          className={subtitleClassName}
          style={
            subtitleClassName
              ? undefined
              : {
                  fontSize: ty.body.size,
                  fontFamily: 'var(--font-family)',
                  color: 'var(--textMuted)',
                  margin: 0,
                }
          }
        >
          {subtitle ??
            (bookingMode === 'instant'
              ? "Choose a time slot for your appointment."
              : "Choose one or more 2-hour time slots. We'll confirm availability and get back to you.")}
        </p>
      </div>

      <div style={{ ...cardBase, padding: spacing.lg }}>
        {showFullDatePicker && (
          <>
            <div style={dateHeaderStyle}>
              <Calendar size={20} color="var(--textMuted)" style={{ flexShrink: 0 }} />
              <h3 style={{ ...sectionTitle, margin: 0 }}>Select a date</h3>
            </div>
            <div style={{ position: 'relative' }}>
              {canScrollLeft && (
                <button
                  type="button"
                  onClick={() => scrollDates('left')}
                  aria-label="Scroll left"
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 10,
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    border: '1px solid var(--stroke)',
                    background: 'var(--surface)',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ChevronLeft size={20} color="var(--text)" />
                </button>
              )}
              <div
                ref={dateScrollRef}
                style={{
                  display: 'flex',
                  gap: spacing.md,
                  overflowX: 'auto',
                  padding: `${spacing.sm} ${canScrollLeft || canScrollRight ? 44 : 0}px`,
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                  overscrollBehaviorX: 'contain',
                }}
              >
                {sortedDates.map((date) => {
                  const card = formatDateCard(date);
                  const isSelected = selectedDate === date;
                  return (
                    <button
                      key={date}
                      type="button"
                      onClick={() => {
                        setSelectedDate(date);
                        setDatePickerExpanded(false);
                      }}
                      style={dateCardStyle(isSelected)}
                      onMouseEnter={(e) => {
                        if (!isSelected) {
                          e.currentTarget.style.borderColor = `${primaryColor}80`;
                          e.currentTarget.style.background = `${primaryColor}08`;
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isSelected) {
                          e.currentTarget.style.borderColor = 'var(--stroke)';
                          e.currentTarget.style.background = 'var(--surface)';
                        }
                      }}
                    >
                      <span style={{ fontSize: ty.label?.size || '12px', fontWeight: 500, opacity: isSelected ? 0.9 : 0.8 }}>
                        {card.day}
                      </span>
                      <span
                        style={{
                          fontSize: compactTypography ? "20px" : "24px",
                          fontWeight: 600,
                          marginTop: 2,
                        }}
                      >
                        {card.date}
                      </span>
                      <span style={{ fontSize: ty.label?.size || '12px', marginTop: 2, opacity: isSelected ? 0.9 : 0.8 }}>
                        {card.month}
                      </span>
                      {card.isToday && (
                        <span
                          style={{
                            fontSize: compactTypography ? 10 : 11,
                            fontWeight: 600,
                            marginTop: 2,
                            opacity: isSelected ? 0.9 : 1,
                          }}
                        >
                          Today
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {canScrollRight && (
                <button
                  type="button"
                  onClick={() => scrollDates('right')}
                  aria-label="Scroll right"
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 10,
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    border: '1px solid var(--stroke)',
                    background: 'var(--surface)',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ChevronRight size={20} color="var(--text)" />
                </button>
              )}
            </div>
            {selectedDate === null && (
              <p
                style={{
                  margin: `${spacing.md} 0 0`,
                  fontSize: ty.label?.size || '13px',
                  fontFamily: 'var(--font-family)',
                  color: 'var(--textMuted)',
                }}
              >
                Select a date to see available times.
              </p>
            )}
          </>
        )}

        {!showFullDatePicker && selectedDate && (
          <div
            className="time-slot-step-reveal"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: spacing.md,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, minWidth: 0 }}>
              <Calendar size={18} color="var(--textMuted)" style={{ flexShrink: 0 }} />
              <span
                style={{
                  fontSize: ty.body.size,
                  fontFamily: 'var(--font-family)',
                  fontWeight: 600,
                  color: 'var(--text)',
                }}
              >
                {formatDateLong(selectedDate)}
              </span>
            </div>
            <button
              type="button"
              onClick={beginChangeDate}
              style={{
                border: 'none',
                background: 'none',
                padding: `${spacing.xs} ${spacing.sm}`,
                fontFamily: 'var(--font-family)',
                fontSize: ty.body.size,
                fontWeight: 600,
                color: primaryColor,
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              Change date
            </button>
          </div>
        )}

        {showTimeGrid && (
          <>
            <div
              key={`time-grid-${selectedDate}`}
              className="time-slot-step-reveal"
              style={{
                marginTop: spacing.md,
                paddingTop: spacing.md,
                borderTop: '1px solid var(--stroke)',
                animationDelay: '45ms',
              }}
            >
              <div
                style={{
                  ...sectionHeader,
                  marginBottom: spacing.md,
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm }}>
                  <Clock size={20} color="var(--textMuted)" style={{ flexShrink: 0 }} />
                  <h3 style={{ ...sectionTitle, margin: 0 }}>
                    Choose a time <span style={{ color: 'var(--destructive)' }}>*</span>
                  </h3>
                </div>
                <span style={{ fontSize: ty.label?.size || '13px', color: 'var(--textMuted)' }}>
                  {availableCount} available
                </span>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(148px, 1fr))',
                  gap: spacing.md,
                }}
              >
                {currentDateSlots
                  .sort((a, b) => a.start_time.localeCompare(b.start_time))
                  .map((slot, index) => {
                    const selected = isSlotSelected(selectedDate!, slot.start_time, slot.end_time);
                    return (
                      <button
                        key={`${selectedDate}-${slot.start_time}-${index}`}
                        type="button"
                        onClick={() => {
                          if (slot.available) {
                            handleSlotSelect(selectedDate!, slot.start_time, slot.end_time);
                          }
                        }}
                        disabled={!slot.available}
                        style={slotButtonStyle(selected, slot.available)}
                        onMouseEnter={(e) => {
                          if (slot.available && !selected) {
                            e.currentTarget.style.borderColor = `${primaryColor}80`;
                            e.currentTarget.style.background = `${primaryColor}08`;
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!selected) {
                            e.currentTarget.style.borderColor = 'var(--stroke)';
                            e.currentTarget.style.background = slot.available ? 'var(--surface)' : 'var(--surfaceAlt)';
                          }
                        }}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                          <span style={{ fontWeight: 600 }}>
                            {formatTimeSlot(slot.start_time, slot.end_time)}
                          </span>
                          {!slot.available && (
                            <span
                              style={{
                                fontSize: compactTypography ? 11 : 12,
                                color: "var(--textMuted)",
                                marginTop: 2,
                              }}
                            >
                              Unavailable
                            </span>
                          )}
                        </div>
                        {selected && slot.available && (
                          <div
                            style={{
                              width: 22,
                              height: 22,
                              borderRadius: '50%',
                              background: primaryColor,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            <Check size={12} color="#fff" />
                          </div>
                        )}
                      </button>
                    );
                  })}
              </div>
              {currentDateSlots.length === 0 && (
                <div style={{ textAlign: 'center', padding: spacing.lg, color: 'var(--textMuted)' }}>
                  No time slots available for this date.
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Selected slots summary (request mode) */}
      {bookingMode === 'request' && selectedSlotsCount > 0 && (
        <div
          style={{
            background: `${primaryColor}12`,
            border: `2px solid ${primaryColor}40`,
            borderRadius: 'var(--radius-lg)',
            padding: spacing.lg,
          }}
        >
          <h3
            style={{
              fontSize: ty.body.size,
              fontFamily: 'var(--font-family)',
              fontWeight: 600,
              color: 'var(--text)',
              marginBottom: spacing.md,
            }}
          >
            {selectedSlotsCount} {selectedSlotsCount === 1 ? 'slot' : 'slots'} selected
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm }}>
            {(data.requested_slots || []).map((slot, index) => (
              <div
                key={`${slot.date}-${slot.start_time}-${index}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: `${spacing.sm} ${spacing.md}`,
                  background: 'var(--surface)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: ty.body.size,
                  fontFamily: 'var(--font-family)',
                  color: 'var(--text)',
                }}
              >
                <span>
                  {formatDateLong(slot.date)}, {formatTimeSlot(slot.start_time, slot.end_time)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {errors.time_slot && (
        <div
          style={{
            padding: spacing.sm,
            fontSize: ty.body.size,
            color: '#dc2626',
          }}
        >
          {errors.time_slot}
        </div>
      )}

      {/* Change slot confirmation dialog */}
      {changeDialog.open && changeDialog.oldSlot && changeDialog.newSlot && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0,0,0,0.4)',
            padding: spacing.lg,
          }}
          onClick={() => setChangeDialog({ open: false, oldSlot: null, newSlot: null })}
        >
          <div
            style={{
              background: 'var(--surface)',
              borderRadius: 'var(--radius-lg)',
              padding: spacing.xl,
              maxWidth: 400,
              width: '100%',
              boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              style={{
                fontSize: ty.h4.size,
                fontFamily: 'var(--font-family)',
                fontWeight: 600,
                color: 'var(--text)',
                marginBottom: spacing.md,
              }}
            >
              Change time slot?
            </h3>
            <p
              style={{
                fontSize: ty.body.size,
                fontFamily: 'var(--font-family)',
                color: 'var(--text)',
                marginBottom: spacing.md,
                lineHeight: 1.5,
              }}
            >
              Do you want to change from{' '}
              <strong>
                {formatDateLong(changeDialog.oldSlot.date)},{' '}
                {formatTimeSlot(changeDialog.oldSlot.start_time, changeDialog.oldSlot.end_time)}
              </strong>{' '}
              to{' '}
              <strong>
                {formatDateLong(changeDialog.newSlot.date)},{' '}
                {formatTimeSlot(changeDialog.newSlot.start_time, changeDialog.newSlot.end_time)}
              </strong>
              ?
            </p>
            <div style={{ display: 'flex', gap: spacing.md, justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => setChangeDialog({ open: false, oldSlot: null, newSlot: null })}
                style={{
                  padding: `${spacing.sm} ${spacing.md}`,
                  border: '1px solid var(--stroke)',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--surfaceAlt)',
                  color: 'var(--text)',
                  fontFamily: 'var(--font-family)',
                  fontSize: ty.body.size,
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => applyNewSlot(changeDialog.newSlot!)}
                style={{
                  padding: `${spacing.sm} ${spacing.md}`,
                  border: 'none',
                  borderRadius: 'var(--radius-md)',
                  background: primaryColor,
                  color: '#fff',
                  fontFamily: 'var(--font-family)',
                  fontSize: ty.body.size,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Change
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
