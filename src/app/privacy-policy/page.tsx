import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Mail } from "lucide-react";
import { BUSINESS_EMAIL } from "@/data/products";

export const metadata: Metadata = {
  title: "Privacy Policy (Draft) | Sentury Tyres B2B Enquiries",
  description:
    "Draft Privacy Policy explaining how business enquiry information submitted on this Sentury Tyres B2B landing page is processed.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f4f6f9] text-[#1a2230]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo/sentury-logo.png"
              alt="Sentury Tyres Logo"
              width={150}
              height={77}
              className="h-10 w-auto object-contain"
            />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0a509d] hover:text-[#061c36] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-sm bg-[#0a509d]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0a509d]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Draft Requiring Legal &amp; Company Review</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold text-[#061c36]">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Status: Draft template prepared for B2B enquiry processing. Please
            have legal counsel review and confirm final entity details before
            commercial launch.
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
            <section>
              <h2 className="font-display text-lg font-bold text-[#061c36]">
                1. Purpose of Data Collection
              </h2>
              <p className="mt-2">
                This website operates as an international B2B product showcase
                and business enquiry portal. Information submitted through the
                B2B enquiry form is collected solely to evaluate and respond to
                commercial, wholesale, distribution, or product-information
                requests.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-[#061c36]">
                2. Information You Provide
              </h2>
              <p className="mt-2">
                When you submit an enquiry, we process only the business details
                you voluntarily enter: company name, contact person&apos;s full
                name, business email address, country, business type, interested
                tyre categories, and optional phone number, company website,
                estimated purchasing volume, and enquiry notes.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-[#061c36]">
                3. How Enquiries Are Delivered &amp; Stored
              </h2>
              <p className="mt-2">
                Enquiry submissions are validated on our server and forwarded
                directly to our designated business notification channel via the
                Telegram Bot API so our trade contact desk can review and reply
                to your request. This website does not maintain a public
                database of submitted enquiries or sell personal data to third
                parties.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-[#061c36]">
                4. Data Minimization &amp; Security
              </h2>
              <p className="mt-2">
                We collect only information relevant to B2B commercial
                evaluation, apply input sanitization and spam-prevention checks,
                and protect notification credentials exclusively in server-side
                environment variables. The enquiry form is protected by Google
                reCAPTCHA to prevent automated spam submissions; your use of
                reCAPTCHA is subject to the{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0a509d] underline"
                >
                  Google Privacy Policy
                </a>{" "}
                and{" "}
                <a
                  href="https://policies.google.com/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0a509d] underline"
                >
                  Terms of Service
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-[#061c36]">
                5. Your Rights &amp; Contact
              </h2>
              <p className="mt-2">
                You may request access to, correction of, or deletion of
                business enquiry correspondence by contacting our designated B2B
                contact address:
              </p>
              <p className="mt-3">
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="inline-flex items-center gap-2 font-bold text-[#0a509d] underline"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{BUSINESS_EMAIL}</span>
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
