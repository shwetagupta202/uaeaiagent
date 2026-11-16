// Single source of truth for webinar date/time and pricing.
// When the schedule changes, update ONLY this file — every page
// (landing hero, reserve card, urgency sections, thank-you) reads from here.

export const WEBINAR = {
  /** Short date shown on cards, e.g. "22 November" */
  date: "22 November",
  /** Time with timezone, e.g. "9:30 AM GST" */
  time: "9:30 AM GST",
  /** Combined short form for the thank-you page */
  dateTimeShort: "22 November, 9:30 AM",
  /** Regular (strikethrough) price */
  regularPrice: "AED 99",
  /** Current offer price */
  offerPrice: "AED 0",
} as const;
