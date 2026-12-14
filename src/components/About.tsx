import Image from "next/image";
import { CheckCircle2, Compass, Cpu, Car } from "lucide-react";

const VERIFIED_PILLARS = [
  {
    icon: Cpu,
    title: "Modern Production & Compounds",
    description:
      "Manufactured using advanced production lines and carefully formulated rubber compounds designed for consistent quality and environmental friendliness.",
  },
  {
    icon: Compass,
    title: "All-Weather Grip & Safety",
    description:
      "Engineered to deliver dependable grip, water drainage, and driving stability across summer, all-season, and winter road conditions.",
  },
  {
    icon: Car,
    title: "Multi-Segment Coverage",
    description:
      "A structured product portfolio spanning compact passenger cars, electric vehicles, SUVs, and light commercial vans.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-[#f4f6f9] py-16 sm:py-20 lg:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Text Content */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0a509d]">
              Brand Overview
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#061c36] sm:text-4xl">
              About Sentury Tyres
            </h2>
            <div className="mt-3 h-1 w-16 bg-[#fcdd18]" aria-hidden="true" />

            <p className="mt-5 text-base leading-relaxed text-slate-700">
              Sentury Tyres offers premium-quality tyres positioned for strong
              value for money. Using modern production lines and carefully
              selected rubber compounds, the brand focuses on delivering a
              balanced combination of innovation, road performance, and
              commercial affordability.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              Its product portfolio spans dedicated Summer, All-Season, and
              Winter tyre families tailored to passenger vehicles, electric cars,
              SUVs, and commercial vans—helping distributors and wholesale buyers
              address broad everyday market demand.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Passenger car, EV, SUV, and light commercial van fitments",
                "Three dedicated seasonal families: Qirin, Seasonsdragon, and Winterdragon",
                "EU tyre label EPREL documentation available across listed SKUs",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm font-medium text-[#1a2230]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0a509d]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Visual & Cards */}
          <div className="lg:col-span-6 space-y-5">
            <div className="overflow-hidden rounded-sm border border-slate-200 bg-white shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2">
                <div className="relative bg-white">
                  <Image
                    src="/images/scenes/qirin-summer-road.png"
                    alt="Open European asphalt road representing Sentury summer touring applications"
                    width={1000}
                    height={600}
                    className="h-48 w-full object-cover sm:h-52"
                  />
                  <span className="absolute bottom-3 left-3 rounded-sm bg-[#061c36]/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    Summer &amp; Touring
                  </span>
                </div>
                <div className="relative bg-white border-t sm:border-t-0 sm:border-l border-slate-200">
                  <Image
                    src="/images/scenes/winterdragon-snow-road.png"
                    alt="Snowy winter road illustrating Sentury Winterdragon cold-weather applications"
                    width={1000}
                    height={600}
                    className="h-48 w-full object-cover sm:h-52"
                  />
                  <span className="absolute bottom-3 left-3 rounded-sm bg-[#0a509d]/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#fcdd18]">
                    All-Season &amp; Winter
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {VERIFIED_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-sm border border-slate-200 bg-white p-4 shadow-2xs"
                  >
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[#0a509d]/10 text-[#0a509d]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-[#061c36]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
