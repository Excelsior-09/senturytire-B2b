export const BUSINESS_TYPES = [
  "Tyre Distributor",
  "Tyre Importer",
  "Tyre Wholesaler",
  "Retailer / Dealership",
  "Automotive Parts Distributor",
  "Fleet Operator",
  "Other",
] as const;

export const PRODUCT_CATEGORIES = [
  "Passenger Car Tyres",
  "SUV Tyres",
  "Van Tyres",
  "Summer Tyres",
  "All-Season Tyres",
  "Winter Tyres",
] as const;

export const PURCHASING_VOLUMES = [
  "To Be Discussed",
  "Under 500 Tyres",
  "500–1,000 Tyres",
  "1,000–5,000 Tyres",
  "5,000–10,000 Tyres",
  "Over 10,000 Tyres",
] as const;

export interface ContactFormInput {
  companyName: string;
  contactName: string;
  businessEmail: string;
  country: string;
  businessType: string;
  interestedProducts: string[];
  businessPhone?: string;
  companyWebsite?: string;
  estimatedVolume?: string;
  additionalMessage?: string;
  consent: boolean;
  honeypot?: string;
}

export interface SanitizedContactPayload {
  companyName: string;
  contactName: string;
  businessEmail: string;
  country: string;
  businessType: string;
  interestedProducts: string[];
  businessPhone: string;
  companyWebsite: string;
  estimatedVolume: string;
  additionalMessage: string;
}

export type ValidationResult =
  | { ok: true; data: SanitizedContactPayload }
  | { ok: false; errors: Record<string, string>; isSpam?: boolean };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Strip ASCII control chars (except newlines in message) and trim excess whitespace. */
function cleanSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

function cleanMultiLine(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}

function normalizeWebsite(value: string): { valid: boolean; normalized: string } {
  if (!value) return { valid: true, normalized: "" };
  const candidate = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const parsed = new URL(candidate);
    if (!parsed.hostname.includes(".")) {
      return { valid: false, normalized: value };
    }
    return { valid: true, normalized: parsed.toString() };
  } catch {
    return { valid: false, normalized: value };
  }
}

export function validateContactSubmission(raw: unknown): ValidationResult {
  if (!raw || typeof raw !== "object") {
    return { ok: false, errors: { form: "Invalid submission payload." } };
  }

  const body = raw as Record<string, unknown>;

  // Honeypot anti-spam check: hidden field must remain empty
  if (typeof body.honeypot === "string" && body.honeypot.trim().length > 0) {
    return {
      ok: false,
      isSpam: true,
      errors: { form: "Unable to process submission." },
    };
  }

  const errors: Record<string, string> = {};

  const companyName = cleanSingleLine(body.companyName, 140);
  const contactName = cleanSingleLine(body.contactName, 120);
  const businessEmail = cleanSingleLine(body.businessEmail, 160).toLowerCase();
  const country = cleanSingleLine(body.country, 100);
  const businessType = cleanSingleLine(body.businessType, 80);
  const businessPhone = cleanSingleLine(body.businessPhone, 50);
  const rawWebsite = cleanSingleLine(body.companyWebsite, 200);
  const estimatedVolume = cleanSingleLine(body.estimatedVolume, 60) || "To Be Discussed";
  const additionalMessage = cleanMultiLine(body.additionalMessage, 2000);
  const consent = body.consent === true;

  if (companyName.length < 2) {
    errors.companyName = "Please enter your company name (at least 2 characters).";
  }

  if (contactName.length < 2) {
    errors.contactName = "Please enter the contact person's full name.";
  }

  if (!EMAIL_REGEX.test(businessEmail)) {
    errors.businessEmail = "Please enter a valid business email address.";
  }

  if (country.length < 2) {
    errors.country = "Please enter your country or market region.";
  }

  if (!BUSINESS_TYPES.includes(businessType as (typeof BUSINESS_TYPES)[number])) {
    errors.businessType = "Please select a valid business type.";
  }

  const rawProducts = Array.isArray(body.interestedProducts) ? body.interestedProducts : [];
  const validProducts = rawProducts
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter((item) => PRODUCT_CATEGORIES.includes(item as (typeof PRODUCT_CATEGORIES)[number]));
  const uniqueProducts = Array.from(new Set(validProducts));

  if (uniqueProducts.length === 0) {
    errors.interestedProducts = "Please select at least one tyre product category.";
  }

  const websiteCheck = normalizeWebsite(rawWebsite);
  if (!websiteCheck.valid) {
    errors.companyWebsite = "Please enter a valid company website URL (e.g., https://example.com).";
  }

  if (businessPhone && !/^[+\d\s().-]{6,32}$/.test(businessPhone)) {
    errors.businessPhone = "Please enter a valid telephone or WhatsApp number.";
  }

  const normalizedVolume = PURCHASING_VOLUMES.includes(
    estimatedVolume as (typeof PURCHASING_VOLUMES)[number]
  )
    ? estimatedVolume
    : "To Be Discussed";

  if (!consent) {
    errors.consent = "Please confirm consent to process your business enquiry.";
  }

  // Basic spam heuristic: excessive links inside message
  const urlMatches = additionalMessage.match(/https?:\/\//gi);
  if (urlMatches && urlMatches.length > 3) {
    errors.additionalMessage = "Please limit the number of URLs in your message.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      companyName,
      contactName,
      businessEmail,
      country,
      businessType,
      interestedProducts: uniqueProducts,
      businessPhone,
      companyWebsite: websiteCheck.normalized,
      estimatedVolume: normalizedVolume,
      additionalMessage,
    },
  };
}
