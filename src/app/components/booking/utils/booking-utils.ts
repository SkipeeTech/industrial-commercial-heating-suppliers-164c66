/**
 * Booking utility functions for validation and formatting
 */

/**
 * Validate UK phone number format
 */
export function validateUKPhone(phone: string): boolean {
  if (!phone) return false;
  
  // Remove spaces, dashes, and parentheses
  const cleaned = phone.replace(/[\s\-\(\)]/g, '');
  
  // UK phone formats:
  // - Starts with +44 or 0
  // - Mobile: 07xxx (10 digits after 0, or 11 with +44)
  // - Landline: 01xxx or 02xxx (10-11 digits)
  const ukPhoneRegex = /^(\+44|0)[1-9]\d{8,9}$/;
  
  return ukPhoneRegex.test(cleaned);
}

/**
 * Format UK phone number for display
 */
export function formatUKPhone(phone: string): string {
  if (!phone) return '';
  
  const cleaned = phone.replace(/[\s\-\(\)]/g, '');
  
  // If starts with +44, convert to 0
  let formatted = cleaned.startsWith('+44') 
    ? '0' + cleaned.substring(3)
    : cleaned;
  
  // Format mobile numbers: 07123 456789
  if (formatted.match(/^07\d{9}$/)) {
    return formatted.substring(0, 5) + ' ' + formatted.substring(5);
  }
  
  // Format landline: 01234 567890
  if (formatted.match(/^0[12]\d{9,10}$/)) {
    const spacePos = formatted.length === 10 ? 5 : 6;
    return formatted.substring(0, spacePos) + ' ' + formatted.substring(spacePos);
  }
  
  return phone; // Return original if format doesn't match
}

/**
 * Validate email format
 */
export function validateEmail(email: string): boolean {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

/**
 * Validate UK postcode format
 */
export function validatePostcode(postcode: string): boolean {
  if (!postcode) return false;
  const ukPostcodeRegex = /^[A-Z]{1,2}[0-9][A-Z0-9]?\s?[0-9][A-Z]{2}$/i;
  return ukPostcodeRegex.test(postcode.trim());
}

/**
 * Format postcode with space
 */
export function formatPostcode(postcode: string): string {
  if (!postcode) return '';
  const cleaned = postcode.trim().toUpperCase().replace(/\s+/g, '');
  if (cleaned.length >= 5) {
    return cleaned.substring(0, cleaned.length - 3) + ' ' + cleaned.substring(cleaned.length - 3);
  }
  return cleaned;
}

/**
 * Parse YYYY-MM-DD to Date (local, no timezone shift)
 */
function parseDateString(date: string): Date {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Format date for display (e.g., "Monday, 15 Jan 2024")
 */
export function formatDateDisplay(date: string): string {
  const d = parseDateString(date);
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

/**
 * Format for date picker card: short day, date number, short month
 */
export function formatDateCard(date: string): { day: string; date: number; month: string; isToday: boolean } {
  const d = parseDateString(date);
  const today = new Date();
  const isToday =
    today.getFullYear() === d.getFullYear() &&
    today.getMonth() === d.getMonth() &&
    today.getDate() === d.getDate();
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return {
    day: days[d.getDay()],
    date: d.getDate(),
    month: months[d.getMonth()],
    isToday,
  };
}

/**
 * Format for time slot section header (e.g. "Monday, January 2")
 */
export function formatDateLong(date: string): string {
  const d = parseDateString(date);
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${days[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}`;
}

/**
 * Format time for display (e.g., "09:00" -> "9:00 AM")
 */
export function formatTimeDisplay(time: string): string {
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
}

/**
 * Format time slot for display (e.g., "9:00 AM - 11:00 AM")
 */
export function formatTimeSlot(startTime: string, endTime: string): string {
  return `${formatTimeDisplay(startTime)} - ${formatTimeDisplay(endTime)}`;
}

/**
 * Group slots by date
 */
export function groupSlotsByDate(slots: Array<{ date: string; start_time: string; end_time: string; available: boolean }>): Record<string, Array<{ start_time: string; end_time: string; available: boolean }>> {
  return slots.reduce((acc, slot) => {
    if (!acc[slot.date]) {
      acc[slot.date] = [];
    }
    acc[slot.date].push({
      start_time: slot.start_time,
      end_time: slot.end_time,
      available: slot.available,
    });
    return acc;
  }, {} as Record<string, Array<{ start_time: string; end_time: string; available: boolean }>>);
}

/** Shape used when validating schedule before booking submit or step advance */
export type BookingScheduleLike = {
  confirmed_date?: string;
  confirmed_start_time?: string;
  confirmed_end_time?: string;
  requested_slots?: Array<{ date: string; start_time: string; end_time: string }>;
};

/**
 * True when the user has a complete slot selection for the current booking mode.
 */
export function hasValidBookingSchedule(
  schedule: BookingScheduleLike,
  bookingMode: string
): boolean {
  if (bookingMode === "instant") {
    return Boolean(
      schedule.confirmed_date &&
        schedule.confirmed_start_time &&
        schedule.confirmed_end_time
    );
  }
  return Boolean(schedule.requested_slots && schedule.requested_slots.length > 0);
}
