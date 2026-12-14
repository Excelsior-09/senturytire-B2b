import { Mail, ArrowRight, Globe, ShieldAlert } from "lucide-react";
import { BUSINESS_EMAIL } from "@/data/products";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-[#061c36] py-16 sm:py-20 text-white border-b border-[#0f3057]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#fcdd18]">
              International B2B Enquiries
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              YOUR NEXT BUSINESS ENQUIRY STARTS HERE.
            </h2>
            <div className="mt-3 h-1 w-16 bg-[#fcdd18]" aria-hidden="true" />
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              Whether you are a tyre importer, distributor, wholesaler or
              retailer, we welcome enquiries from businesses interested in
              learning more about Sentury Tyres products and exploring
              potential commercial opportunities.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#enquiry-form"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#fcdd18] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#061c36] hover:bg-[#ebd012] transition-colors"
              >
                <span>CONTACT OUR BUSINESS ENQUIRY TEAM</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <Mail className="h-4 w-4 text-[#fcdd18]" aria-hidden="true" />
                <span>{BUSINESS_EMAIL}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-sm border border-white/15 bg-[#0a2547] p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#0a509d] text-[#fcdd18]">
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#fcdd18]">
                    Designated B2B Contact Channel
                  </p>
                  <p className="text-base font-bold text-white">
                    Direct Trade Desk
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-white/10 pt-5 space-y-3 text-sm text-slate-200">
                <div>
                  <span className="block text-xs uppercase tracking-wider text-slate-400">
                    Business Enquiry Email
                  </span>
                  <a
                    href={`mailto:${BUSINESS_EMAIL}`}
                    className="mt-1 inline-flex items-center gap-2 font-bold text-[#fcdd18] hover:underline"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{BUSINESS_EMAIL}</span>
                  </a>
                </div>

                <div className="flex items-start gap-2.5 rounded-sm border border-white/10 bg-[#061c36]/60 p-3.5 text-xs leading-relaxed text-slate-300">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#fcdd18]"
                    aria-hidden="true"
                  />
                  <p>
                    {BUSINESS_EMAIL} is the designated B2B enquiry channel for
                    this landing page and is not represented as a Sentury
                    corporate email address. Any claim of officially authorized
                    Sentury sales or distributor status must be confirmed by the
                    company prior to commercial publication.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
