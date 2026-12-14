import {
  Grid3x3,
  CarFront,
  CalendarRange,
  Layers3,
  BookOpenCheck,
  MessageSquareMore,
} from "lucide-react";

const REASONS = [
  {
    icon: Grid3x3,
    title: "Multiple Tyre Categories",
    description:
      "Evaluate a structured product line-up covering everyday touring, SUV, electric vehicle, and light commercial requirements.",
  },
  {
    icon: CarFront,
    title: "Passenger, SUV & Van Applications",
    description:
      "Dedicated tread designs and casing constructions tailored for compact cars, passenger vehicles, EVs, SUVs, and commercial vans.",
  },
  {
    icon: CalendarRange,
    title: "Summer, All-Season & Winter Options",
    description:
      "Address diverse regional climates with verified patterns spanning Summer, All-Season, and Winter road categories.",
  },
  {
    icon: Layers3,
    title: "Three Distinct Product Families",
    description:
      "Clear model differentiation across the Qirin, Seasonsdragon, and Winterdragon product families from 13″ to 22″ rim sizes.",
  },
  {
    icon: BookOpenCheck,
    title: "Access to Official Product Information",
    description:
      "Review documented product characteristics, available size ranges, EU tyre label references, and English brochure specifications.",
  },
  {
    icon: MessageSquareMore,
    title: "Direct B2B Discussion Channel",
    description:
      "Connect directly through our designated international enquiry channel to share your market profile and product interests.",
  },
];

export default function WhySentury() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0a509d]">
            Portfolio Evaluation
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#061c36] sm:text-4xl">
            Why Explore Sentury Tyres?
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 bg-[#fcdd18]" aria-hidden="true" />
          <p className="mt-4 text-base text-slate-600">
            Practical reasons for international tyre importers, wholesalers, and
            retail groups to review the Sentury Tyres product range.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="rounded-sm border border-slate-200 bg-[#f4f6f9] p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#0a509d] text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#061c36]">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
