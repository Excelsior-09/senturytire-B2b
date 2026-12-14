import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { TYRE_PRODUCTS, type TyreProduct } from "@/data/products";

interface ProductHighlightsProps {
  onEnquireProduct: (product: TyreProduct) => void;
}

const HIGHLIGHT_IDS = [
  "qirin-990",
  "qirin-990-ev",
  "qirin-990-suv",
  "seasonsdragon-2",
  "seasonsdragon-3",
  "seasonsdragon-van-3",
  "winterdragon",
];

export default function ProductHighlights({ onEnquireProduct }: ProductHighlightsProps) {
  const highlighted = HIGHLIGHT_IDS.map((id) =>
    TYRE_PRODUCTS.find((item) => item.id === id)
  ).filter((item): item is TyreProduct => Boolean(item));

  return (
    <section className="bg-[#061c36] py-16 sm:py-20 lg:py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#fcdd18]">
              Featured Patterns
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Product Highlights Across Core Segments
            </h2>
            <div className="mt-3 h-1 w-16 bg-[#fcdd18]" aria-hidden="true" />
            <p className="mt-4 text-base text-slate-300">
              Key summer, all-season, electric vehicle, SUV, commercial van, and
              winter patterns highlighted in Sentury Tyres&apos; English product
              range.
            </p>
          </div>
          <a
            href="#enquiry-form"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-[#fcdd18] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#061c36] hover:bg-[#ebd012] transition-colors"
          >
            <span>Request Portfolio Sheet</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {highlighted.map((product, index) => (
            <div
              key={product.id}
              className={`flex flex-col overflow-hidden rounded-sm border border-white/15 bg-[#0a2547] ${
                index === 0 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="flex h-48 items-end justify-center bg-white px-6 pt-5">
                <Image
                  src={product.image}
                  alt={`Sentury ${product.name} featured tyre`}
                  width={400}
                  height={303}
                  className="h-40 w-auto object-contain object-bottom"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold uppercase tracking-wider text-[#fcdd18]">
                    {product.season} · {product.applicationLabel}
                  </span>
                  <span className="rounded-sm bg-white/10 px-2 py-0.5 font-semibold text-white">
                    {product.rimRange}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-extrabold text-white">
                  {product.name}
                </h3>

                <ul className="mt-4 flex-1 space-y-2">
                  {product.features.slice(0, 3).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-200"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#fcdd18]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onEnquireProduct(product)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#fcdd18] hover:text-white transition-colors"
                  >
                    <span>Enquire About {product.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
