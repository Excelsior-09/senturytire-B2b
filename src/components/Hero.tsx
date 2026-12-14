import Image from "next/image";
import { ArrowRight, ChevronDown, ShieldCheck, Layers, Globe2 } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white border-b border-slate-200"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:48px_48px] opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[55%] bg-gradient-to-l from-white via-white/90 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-sm border border-[#0a509d]/20 bg-[#0a509d]/5 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-[#0a509d]">
              <span className="h-2 w-2 rounded-full bg-[#fcdd18] ring-2 ring-[#0a509d]" />
              <span>International B2B Tyre Portfolio</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#061c36] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              DRIVE WITH CONFIDENCE.
            </h1>

            <p className="mt-3 text-base font-bold tracking-wide text-[#0a509d] sm:text-lg uppercase">
              Explore Sentury Tyres. Build New Business Opportunities.
            </p>

            <div className="mt-4 h-1 w-20 bg-[#fcdd18]" aria-hidden="true" />

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Discover a diverse tyre portfolio covering passenger cars, SUVs and
              vans. Explore our products and connect with our international
              business enquiry channel to discuss potential distribution and
              wholesale opportunities.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#enquiry-form"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#0a509d] px-6 py-3.5 text-sm font-bold tracking-wide text-white shadow-sm hover:bg-[#083d78] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a509d] focus-visible:ring-offset-2"
              >
                <span>REQUEST BUSINESS INFORMATION</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#061c36]/25 bg-white px-6 py-3.5 text-sm font-bold tracking-wide text-[#061c36] hover:border-[#0a509d] hover:text-[#0a509d] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a509d]"
              >
                <span>EXPLORE OUR PRODUCTS</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Verified Portfolio Summary Bar (strictly factual) */}
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 sm:gap-6">
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Layers className="h-3.5 w-3.5 text-[#0a509d]" aria-hidden="true" />
                  <span>Vehicle Segments</span>
                </dt>
                <dd className="mt-1 text-sm font-bold text-[#061c36] sm:text-base">
                  Car, SUV &amp; Van
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#0a509d]" aria-hidden="true" />
                  <span>Seasons</span>
                </dt>
                <dd className="mt-1 text-sm font-bold text-[#061c36] sm:text-base">
                  Summer, All-Season &amp; Winter
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Globe2 className="h-3.5 w-3.5 text-[#0a509d]" aria-hidden="true" />
                  <span>Rim Range</span>
                </dt>
                <dd className="mt-1 text-sm font-bold text-[#061c36] sm:text-base">
                  13″ to 22″
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-sm border border-slate-200 bg-white shadow-md">
              <Image
                src="/images/scenes/sentury-hero-banner.png"
                alt="Sentury Tyres fitted on a modern vehicle illustrating passenger car, SUV and van tread applications"
                width={1386}
                height={597}
                priority
                className="w-full h-auto object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-[#061c36] px-4 py-3 text-xs text-slate-200">
                <span className="font-semibold tracking-wide text-white">
                  Qirin · Seasonsdragon · Winterdragon
                </span>
                <span className="font-medium text-[#fcdd18]">
                  B2B Importer &amp; Distributor Enquiries Welcome
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
