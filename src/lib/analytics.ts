// GA4 / Google Ads conversion helpers.
//
// These are deliberately no-ops when the gtag library is not present (for
// example in local builds where PUBLIC_GA4_ID is unset), so any form handler
// can call them unconditionally without guarding for a missing tag.

const GOOGLE_ADS_ID = 'AW-18287243813';

type GtagFn = (...args: unknown[]) => void;

function getGtag(): GtagFn | null {
  if (typeof window === 'undefined') return null;
  const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
  return typeof gtag === 'function' ? gtag : null;
}

export type LeadCategory = 'residential' | 'commercial';

export interface LeadConversion {
  /** Which journey produced the lead. */
  category: LeadCategory;
  /** Where the lead was captured, e.g. "wizard" or "lead_capture_cta". */
  source: string;
  /** Optional internal lead score from the savings wizard. */
  leadScore?: number;
  /** Optional intent label, e.g. "hot" / "warm". */
  intent?: string;
}

/**
 * Fires a GA4 `generate_lead` event for a captured lead, plus an optional
 * Google Ads conversion when PUBLIC_GOOGLE_ADS_CONVERSION_LABEL is configured.
 * Safe to call from any client-rendered form.
 */
export function trackLeadConversion({ category, source, leadScore, intent }: LeadConversion) {
  const gtag = getGtag();
  if (!gtag) return;

  gtag('event', 'generate_lead', {
    lead_category: category,
    lead_source: source,
    ...(typeof leadScore === 'number' ? { lead_score: leadScore } : {}),
    ...(intent ? { lead_intent: intent } : {}),
  });

  const adsLabel = import.meta.env.PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;
  if (adsLabel) {
    gtag('event', 'conversion', { send_to: `${GOOGLE_ADS_ID}/${adsLabel}` });
  }
}
