"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Send,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Mail,
} from "lucide-react";
import {
  BUSINESS_TYPES,
  PRODUCT_CATEGORIES,
  PURCHASING_VOLUMES,
} from "@/lib/validation";
import { BUSINESS_EMAIL } from "@/data/products";
import RecaptchaWidget, { type RecaptchaWidgetHandle } from "./RecaptchaWidget";

interface ContactFormProps {
  preselectedCategories?: string[];
  preselectedNote?: string;
}

interface FormState {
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
  consent: boolean;
  honeypot: string;
}

const INITIAL_STATE: FormState = {
  companyName: "",
  contactName: "",
  businessEmail: "",
  country: "",
  businessType: "",
  interestedProducts: [],
  businessPhone: "",
  companyWebsite: "",
  estimatedVolume: "To Be Discussed",
  additionalMessage: "",
  consent: false,
  honeypot: "",
};

export default function ContactForm({
  preselectedCategories = [],
  preselectedNote = "",
}: ContactFormProps) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [recaptchaToken, setRecaptchaToken] = useState<string>("");
  const recaptchaRef = useRef<RecaptchaWidgetHandle | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    if (preselectedCategories.length === 0 && !preselectedNote) return;
    setForm((prev) => ({
      ...prev,
      interestedProducts: Array.from(
        new Set([...prev.interestedProducts, ...preselectedCategories])
      ),
      additionalMessage:
        preselectedNote && !prev.additionalMessage.includes(preselectedNote)
          ? prev.additionalMessage
            ? `${prev.additionalMessage}\n${preselectedNote}`
            : preselectedNote
          : prev.additionalMessage,
    }));
  }, [preselectedCategories, preselectedNote]);

  const toggleProductCategory = (category: string) => {
    setForm((prev) => {
      const exists = prev.interestedProducts.includes(category);
      const updated = exists
        ? prev.interestedProducts.filter((item) => item !== category)
        : [...prev.interestedProducts, category];
      return { ...prev, interestedProducts: updated };
    });
    if (fieldErrors.interestedProducts) {
      setFieldErrors((prev) => ({ ...prev, interestedProducts: "" }));
    }
  };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.companyName.trim().length < 2) {
      errors.companyName = "Please enter your company name.";
    }
    if (form.contactName.trim().length < 2) {
      errors.contactName = "Please enter the contact person's full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.businessEmail.trim())) {
      errors.businessEmail = "Please enter a valid business email address.";
    }
    if (form.country.trim().length < 2) {
      errors.country = "Please enter your country.";
    }
    if (!form.businessType) {
      errors.businessType = "Please select your business type.";
    }
    if (form.interestedProducts.length === 0) {
      errors.interestedProducts = "Please select at least one product category.";
    }
    if (!form.consent) {
      errors.consent = "Please confirm consent so we can process your enquiry.";
    }
    if (!recaptchaToken) {
      errors.recaptcha = "Please complete the Google reCAPTCHA verification.";
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("idle");
    setStatusMessage("");

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          recaptchaToken,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        errors?: Record<string, string>;
      };

      if (!res.ok || !data.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        // Reset reCAPTCHA so user receives a fresh token on retry
        setRecaptchaToken("");
        recaptchaRef.current?.reset();
        setStatus("error");
        setStatusMessage(
          data.message ||
            "We could not submit your enquiry right now. Please try again or email admin@toumitrading.org directly."
        );
        return;
      }

      setStatus("success");
      setStatusMessage(
        data.message ||
          "Thank you for your business enquiry. Your information has been submitted successfully. We will review your request through the appropriate business contact channel."
      );
      setForm(INITIAL_STATE);
      setRecaptchaToken("");
      recaptchaRef.current?.reset();
    } catch {
      setRecaptchaToken("");
      recaptchaRef.current?.reset();
      setStatus("error");
      setStatusMessage(
        "A network error prevented your enquiry from being delivered. Please check your connection and try again, or email admin@toumitrading.org."
      );
    }
  };

  return (
    <section
      id="enquiry-form"
      className="bg-[#f4f6f9] py-16 sm:py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="border-b border-slate-200 pb-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0a509d]">
              B2B Enquiry Form
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#061c36] sm:text-3xl">
              SUBMIT YOUR BUSINESS ENQUIRY
            </h2>
            <div className="mt-3 h-1 w-16 bg-[#fcdd18]" aria-hidden="true" />
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Tell us about your company and tyre requirements. Submit your
              details and your enquiry will be forwarded to our business contact
              channel.
            </p>
          </div>

          {status === "success" && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 flex items-start gap-3 rounded-sm border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-900"
            >
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
              <div>
                <p className="font-bold">Enquiry Delivered</p>
                <p className="mt-1 leading-relaxed">{statusMessage}</p>
              </div>
            </div>
          )}

          {status === "error" && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-3 rounded-sm border border-red-300 bg-red-50 p-4 text-sm text-red-900"
            >
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
                aria-hidden="true"
              />
              <div>
                <p className="font-bold">Enquiry Delivery Failed</p>
                <p className="mt-1 leading-relaxed">{statusMessage}</p>
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#0a509d] underline"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email {BUSINESS_EMAIL} directly</span>
                </a>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
            {/* Honeypot anti-spam trap */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="website_confirm">Leave this field blank</label>
              <input
                id="website_confirm"
                name="honeypot"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.honeypot}
                onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
              />
            </div>

            {/* Company & Contact Row */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="companyName"
                  className="block text-xs font-bold uppercase tracking-wider text-[#061c36]"
                >
                  Company Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  required
                  placeholder="e.g., Horizon Tyre Distribution Ltd."
                  value={form.companyName}
                  onChange={(e) => {
                    setForm({ ...form, companyName: e.target.value });
                    if (fieldErrors.companyName) {
                      setFieldErrors({ ...fieldErrors, companyName: "" });
                    }
                  }}
                  aria-invalid={Boolean(fieldErrors.companyName)}
                  className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1a2230] placeholder:text-slate-400 focus:border-[#0a509d] focus:outline-none focus:ring-2 focus:ring-[#0a509d]/20"
                />
                {fieldErrors.companyName && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {fieldErrors.companyName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contactName"
                  className="block text-xs font-bold uppercase tracking-wider text-[#061c36]"
                >
                  Contact Person&apos;s Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="contactName"
                  name="contactName"
                  type="text"
                  required
                  placeholder="e.g., Daniel Weber"
                  value={form.contactName}
                  onChange={(e) => {
                    setForm({ ...form, contactName: e.target.value });
                    if (fieldErrors.contactName) {
                      setFieldErrors({ ...fieldErrors, contactName: "" });
                    }
                  }}
                  aria-invalid={Boolean(fieldErrors.contactName)}
                  className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1a2230] placeholder:text-slate-400 focus:border-[#0a509d] focus:outline-none focus:ring-2 focus:ring-[#0a509d]/20"
                />
                {fieldErrors.contactName && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {fieldErrors.contactName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="businessEmail"
                  className="block text-xs font-bold uppercase tracking-wider text-[#061c36]"
                >
                  Business Email <span className="text-red-600">*</span>
                </label>
                <input
                  id="businessEmail"
                  name="businessEmail"
                  type="email"
                  required
                  placeholder="purchasing@yourcompany.com"
                  value={form.businessEmail}
                  onChange={(e) => {
                    setForm({ ...form, businessEmail: e.target.value });
                    if (fieldErrors.businessEmail) {
                      setFieldErrors({ ...fieldErrors, businessEmail: "" });
                    }
                  }}
                  aria-invalid={Boolean(fieldErrors.businessEmail)}
                  className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1a2230] placeholder:text-slate-400 focus:border-[#0a509d] focus:outline-none focus:ring-2 focus:ring-[#0a509d]/20"
                />
                {fieldErrors.businessEmail && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {fieldErrors.businessEmail}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="country"
                  className="block text-xs font-bold uppercase tracking-wider text-[#061c36]"
                >
                  Country <span className="text-red-600">*</span>
                </label>
                <input
                  id="country"
                  name="country"
                  type="text"
                  required
                  placeholder="e.g., Germany, Morocco, UAE, UK"
                  value={form.country}
                  onChange={(e) => {
                    setForm({ ...form, country: e.target.value });
                    if (fieldErrors.country) {
                      setFieldErrors({ ...fieldErrors, country: "" });
                    }
                  }}
                  aria-invalid={Boolean(fieldErrors.country)}
                  className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1a2230] placeholder:text-slate-400 focus:border-[#0a509d] focus:outline-none focus:ring-2 focus:ring-[#0a509d]/20"
                />
                {fieldErrors.country && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {fieldErrors.country}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="businessType"
                  className="block text-xs font-bold uppercase tracking-wider text-[#061c36]"
                >
                  Business Type <span className="text-red-600">*</span>
                </label>
                <select
                  id="businessType"
                  name="businessType"
                  required
                  value={form.businessType}
                  onChange={(e) => {
                    setForm({ ...form, businessType: e.target.value });
                    if (fieldErrors.businessType) {
                      setFieldErrors({ ...fieldErrors, businessType: "" });
                    }
                  }}
                  aria-invalid={Boolean(fieldErrors.businessType)}
                  className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1a2230] focus:border-[#0a509d] focus:outline-none focus:ring-2 focus:ring-[#0a509d]/20"
                >
                  <option value="">Select your business type</option>
                  {BUSINESS_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {fieldErrors.businessType && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {fieldErrors.businessType}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="estimatedVolume"
                  className="block text-xs font-bold uppercase tracking-wider text-[#061c36]"
                >
                  Estimated Purchasing Volume
                </label>
                <select
                  id="estimatedVolume"
                  name="estimatedVolume"
                  value={form.estimatedVolume}
                  onChange={(e) =>
                    setForm({ ...form, estimatedVolume: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1a2230] focus:border-[#0a509d] focus:outline-none focus:ring-2 focus:ring-[#0a509d]/20"
                >
                  {PURCHASING_VOLUMES.map((volume) => (
                    <option key={volume} value={volume}>
                      {volume}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="businessPhone"
                  className="block text-xs font-bold uppercase tracking-wider text-[#061c36]"
                >
                  Business Phone / WhatsApp
                </label>
                <input
                  id="businessPhone"
                  name="businessPhone"
                  type="tel"
                  placeholder="Optional (e.g., +44 20 7946 0000)"
                  value={form.businessPhone}
                  onChange={(e) => {
                    setForm({ ...form, businessPhone: e.target.value });
                    if (fieldErrors.businessPhone) {
                      setFieldErrors({ ...fieldErrors, businessPhone: "" });
                    }
                  }}
                  aria-invalid={Boolean(fieldErrors.businessPhone)}
                  className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1a2230] placeholder:text-slate-400 focus:border-[#0a509d] focus:outline-none focus:ring-2 focus:ring-[#0a509d]/20"
                />
                {fieldErrors.businessPhone && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {fieldErrors.businessPhone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="companyWebsite"
                  className="block text-xs font-bold uppercase tracking-wider text-[#061c36]"
                >
                  Company Website
                </label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="url"
                  placeholder="Optional (e.g., https://yourcompany.com)"
                  value={form.companyWebsite}
                  onChange={(e) => {
                    setForm({ ...form, companyWebsite: e.target.value });
                    if (fieldErrors.companyWebsite) {
                      setFieldErrors({ ...fieldErrors, companyWebsite: "" });
                    }
                  }}
                  aria-invalid={Boolean(fieldErrors.companyWebsite)}
                  className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1a2230] placeholder:text-slate-400 focus:border-[#0a509d] focus:outline-none focus:ring-2 focus:ring-[#0a509d]/20"
                />
                {fieldErrors.companyWebsite && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {fieldErrors.companyWebsite}
                  </p>
                )}
              </div>
            </div>

            {/* Interested Product Categories */}
            <div>
              <fieldset>
                <legend className="block text-xs font-bold uppercase tracking-wider text-[#061c36]">
                  Interested Product Categories <span className="text-red-600">*</span>
                </legend>
                <p className="mt-1 text-xs text-slate-500">
                  Select all tyre categories relevant to your business enquiry.
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                  {PRODUCT_CATEGORIES.map((category) => {
                    const checked = form.interestedProducts.includes(category);
                    return (
                      <label
                        key={category}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-sm border px-3.5 py-2.5 text-sm transition-colors ${
                          checked
                            ? "border-[#0a509d] bg-[#0a509d]/5 font-semibold text-[#061c36]"
                            : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleProductCategory(category)}
                          className="h-4 w-4 rounded-xs border-slate-300 text-[#0a509d] focus:ring-[#0a509d]"
                        />
                        <span>{category}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              {fieldErrors.interestedProducts && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {fieldErrors.interestedProducts}
                </p>
              )}
            </div>

            {/* Additional Message */}
            <div>
              <label
                htmlFor="additionalMessage"
                className="block text-xs font-bold uppercase tracking-wider text-[#061c36]"
              >
                Additional Message / Target Sizes or Models
              </label>
              <textarea
                id="additionalMessage"
                name="additionalMessage"
                rows={4}
                placeholder="Share specific tyre models, rim sizes, target markets, or questions for our B2B enquiry channel."
                value={form.additionalMessage}
                onChange={(e) =>
                  setForm({ ...form, additionalMessage: e.target.value })
                }
                className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1a2230] placeholder:text-slate-400 focus:border-[#0a509d] focus:outline-none focus:ring-2 focus:ring-[#0a509d]/20"
              />
              {fieldErrors.additionalMessage && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {fieldErrors.additionalMessage}
                </p>
              )}
            </div>

            {/* Privacy Consent */}
            <div className="rounded-sm border border-slate-200 bg-[#f4f6f9] p-4">
              <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-slate-700">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => {
                    setForm({ ...form, consent: e.target.checked });
                    if (fieldErrors.consent) {
                      setFieldErrors({ ...fieldErrors, consent: "" });
                    }
                  }}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded-xs border-slate-300 text-[#0a509d] focus:ring-[#0a509d]"
                />
                <span>
                  I confirm that the information submitted is for a genuine B2B
                  trade enquiry and consent to forwarding these details to the
                  designated business contact channel ({BUSINESS_EMAIL}) in
                  accordance with the{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-semibold text-[#0a509d] underline hover:text-[#061c36]"
                  >
                    Privacy Policy
                  </Link>
                  . <span className="text-red-600">*</span>
                </span>
              </label>
              {fieldErrors.consent && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {fieldErrors.consent}
                </p>
              )}
            </div>

            {/* Google reCAPTCHA v2 Security Verification */}
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#061c36]">
                Security Verification <span className="text-red-600">*</span>
              </p>
              <RecaptchaWidget
                ref={recaptchaRef}
                onVerify={(token) => {
                  setRecaptchaToken(token);
                  if (fieldErrors.recaptcha) {
                    setFieldErrors((prev) => ({ ...prev, recaptcha: "" }));
                  }
                }}
                onExpire={() => {
                  setRecaptchaToken("");
                  setFieldErrors((prev) => ({
                    ...prev,
                    recaptcha: "reCAPTCHA expired. Please verify again.",
                  }));
                }}
                onError={() => {
                  setRecaptchaToken("");
                }}
              />
              {fieldErrors.recaptcha && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {fieldErrors.recaptcha}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-500">
                <span className="text-red-600">*</span> Indicates required
                fields.
              </p>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0a509d] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#083d78] disabled:cursor-not-allowed disabled:opacity-60 transition-colors sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a509d] focus-visible:ring-offset-2"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending Enquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Submit Business Enquiry</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
