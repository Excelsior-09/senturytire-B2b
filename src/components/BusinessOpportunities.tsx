import {
  Building2,
  Ship,
  Warehouse,
  Store,
  Wrench,
  Truck,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

const CUSTOMER_TYPES = [
  {
    icon: Building2,
    title: "TYRE DISTRIBUTORS",
    description:
      "Businesses interested in evaluating Sentury tyre product lines for regional or national distribution.",
  },
  {
    icon: Ship,
    title: "TYRE IMPORTERS",
    description:
      "Companies sourcing tyres internationally to serve local or regional automotive replacement markets.",
  },
  {
    icon: Warehouse,
    title: "TYRE WHOLESALERS",
    description:
      "Wholesale trading businesses exploring additional passenger, SUV, and commercial van product ranges.",
  },
  {
    icon: Store,
    title: "RETAIL NETWORKS",
    description:
      "Independent tyre retailers and multi-location dealership groups reviewing seasonal tyre offerings.",
  },
  {
    icon: Wrench,
    title: "AUTOMOTIVE PARTS DISTRIBUTORS",
    description:
      "Aftermarket parts distributors seeking complementary tyre portfolios for trade customers.",
  },
  {
    icon: Truck,
    title: "COMMERCIAL BUYERS",
    description:
      "Qualified trade and fleet procurement teams whose operational requirements match available light commercial sizes.",
  },
];

export default function BusinessOpportunities() {
  return (
    <section
      id="business-opportunities"
      className="bg-[#f4f6f9] py-16 sm:py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0a509d]">
              Commercial Partnerships
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#061c36] sm:text-4xl">
              LET&apos;S BUILD BUSINESS OPPORTUNITIES TOGETHER.
            </h2>
            <div className="mt-3 h-1 w-16 bg-[#fcdd18]" aria-hidden="true" />
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              Sentury Tyres welcomes business enquiries from companies
              interested in exploring its tyre portfolio and potential
              commercial cooperation.
            </p>
          </div>
          <a
            href="#enquiry-form"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-[#0a509d] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#083d78] transition-colors shadow-xs"
          >
            <span>DISCUSS A BUSINESS OPPORTUNITY</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CUSTOMER_TYPES.map((partner) => {
            const Icon = partner.icon;
            return (
              <div
                key={partner.title}
                className="rounded-sm border border-slate-200 bg-white p-6 shadow-2xs transition-colors hover:border-[#0a509d]/40"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#061c36] text-[#fcdd18]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-base font-extrabold tracking-wide text-[#061c36]">
                  {partner.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {partner.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Commercial Review Disclosure */}
        <div className="mt-8 flex items-start gap-3 rounded-sm border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-600">
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-[#0a509d]"
            aria-hidden="true"
          />
          <p>
            <strong>Commercial Review Notice:</strong> Submitting an enquiry
            initiates an exploratory business conversation only. All commercial
            terms—including product availability, territory eligibility, volume
            requirements, pricing, and logistics conditions—are subject to
            internal review and confirmation.
          </p>
        </div>
      </div>
    </section>
  );
}
