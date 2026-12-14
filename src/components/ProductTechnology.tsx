import Image from "next/image";
import { Droplets, Snowflake, Shield, Zap, FileCheck2 } from "lucide-react";

const TECH_FEATURES = [
  {
    icon: Droplets,
    title: "Circumferential & 3D Water Drainage",
    description:
      "Models such as Qirin 990 and Seasonsdragon 2/3 incorporate four wide main grooves or multi-3D sipes to accelerate water evacuation and reduce aquaplaning risk on wet roads.",
  },
  {
    icon: Zap,
    title: "EV & SUV Compound Engineering",
    description:
      "Qirin 990 EV is tailored for electric vehicle high-speed stability and adapted grip, while Qirin 990 SUV employs a silica-enriched rubber compound for dry and wet traction.",
  },
  {
    icon: Snowflake,
    title: "Cold-Weather Flexibility & 3D Structure",
    description:
      "Winterdragon compounds are formulated to remain flexible in extreme cold, paired with a 3D structural tread pattern to support traction on snow and wet surfaces.",
  },
  {
    icon: Shield,
    title: "Reinforced Commercial Van Casings",
    description:
      "Qirin V88+, Seasonsdragon VAN 2/3, and Winterdragon VAN feature reinforced construction, wide treads, and abrasion-resistant zigzag or specialized grooves for heavy loads.",
  },
];

const EPREL_CATEGORIES = [
  {
    label: "Fuel Efficiency",
    detail: "5 classes from A (most efficient) to E, linked to tyre rolling resistance.",
  },
  {
    label: "Wet Grip",
    detail: "5 classes from A (shortest wet braking rating) to E under standardized testing.",
  },
  {
    label: "External Rolling Noise",
    detail: "Measured in decibels (dB) alongside acoustic classes A, B, or C.",
  },
  {
    label: "Snow & Ice Symbols",
    detail: "Applies where tyres meet UNECE Regulation No. 117 minimum snow or ice grip index values.",
  },
];

const INSPECTION_CARDS = [
  {
    title: "Tread Depth & TWI Indicators",
    image: "/images/scenes/tyre-depth-gauge.png",
    text: "New Sentury passenger tyres typically feature 7 mm to 9.5 mm tread depth. Replacement is recommended at 2 mm (4 mm for winter tyres), above the 1.6 mm European legal minimum marked by TWI indicators.",
  },
  {
    title: "Regular Tyre Pressure Checks",
    image: "/images/scenes/tyre-pressure.png",
    text: "Checking tyre pressure at least every two months—including the spare wheel—supports driving and braking stability, limits uneven wear, and reduces rolling resistance.",
  },
  {
    title: "Specialist Inspection & Replacement",
    image: "/images/scenes/tyre-replacement.png",
    text: "Any tyre affected by punctures, sharp objects, or curb impact should be removed from the rim for internal carcass inspection by a qualified specialist.",
  },
];

export default function ProductTechnology() {
  return (
    <section id="technology" className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0a509d]">
            Engineering &amp; Standards
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#061c36] sm:text-4xl">
            Product Technology &amp; Documented Characteristics
          </h2>
          <div className="mt-3 h-1 w-16 bg-[#fcdd18]" aria-hidden="true" />
          <p className="mt-4 text-base text-slate-600">
            Key design attributes and European regulatory labelling standards
            published in Sentury Tyres&apos; official technical documentation.
          </p>
        </div>

        {/* 4 Verified Technology Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-sm border border-slate-200 bg-[#f4f6f9] p-6 transition-colors hover:border-[#0a509d]/40"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#061c36] text-[#fcdd18]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#061c36]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Official EU Tyre Label Framework (Regulation EU 2020/740) */}
        <div className="mt-12 rounded-sm border border-slate-200 bg-[#061c36] p-6 sm:p-8 text-white">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#fcdd18]">
                <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                <span>Regulation (EU) 2020/740 &amp; EPREL</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold">
                Standardized EU Tyre Label Transparency
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Listed Sentury passenger, SUV, and van tyres include EPREL
                product database references allowing distributors and fleet
                buyers to review individual SKU label ratings.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:w-[54%]">
              {EPREL_CATEGORIES.map((cat) => (
                <div
                  key={cat.label}
                  className="rounded-sm border border-white/15 bg-white/5 p-3.5"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#fcdd18]">
                    {cat.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200">
                    {cat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Verified Service & Tyre Care Standards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {INSPECTION_CARDS.map((card) => (
            <div
              key={card.title}
              className="overflow-hidden rounded-sm border border-slate-200 bg-white shadow-2xs"
            >
              <div className="relative h-44 w-full bg-slate-100">
                <Image
                  src={card.image}
                  alt={card.title}
                  width={383}
                  height={355}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-base font-bold text-[#061c36]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {card.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
