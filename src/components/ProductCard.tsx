import Image from "next/image";
import { ArrowUpRight, Sun, CloudRain, Snowflake, Ruler } from "lucide-react";
import type { TyreProduct, SeasonCategory } from "@/data/products";

interface ProductCardProps {
  product: TyreProduct;
  onSelect: (product: TyreProduct) => void;
}

function SeasonBadge({ season }: { season: SeasonCategory }) {
  if (season === "Summer") {
    return (
      <span className="inline-flex items-center gap-1 rounded-sm bg-amber-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-800 border border-amber-200">
        <Sun className="h-3 w-3" aria-hidden="true" />
        <span>Summer</span>
      </span>
    );
  }
  if (season === "All-Season") {
    return (
      <span className="inline-flex items-center gap-1 rounded-sm bg-sky-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0a509d] border border-sky-200">
        <CloudRain className="h-3 w-3" aria-hidden="true" />
        <span>All-Season</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-sm bg-slate-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#061c36] border border-slate-300">
      <Snowflake className="h-3 w-3" aria-hidden="true" />
      <span>Winter</span>
    </span>
  );
}

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-slate-200 bg-white shadow-2xs transition-all duration-200 hover:border-[#0a509d]/50 hover:shadow-md">
      {/* Clean White Product Stage preserving official Sentury baseline */}
      <div className="relative flex h-56 items-end justify-center bg-white px-6 pt-6 border-b border-slate-100">
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <SeasonBadge season={product.season} />
          {product.evAdapted && (
            <span className="rounded-sm bg-[#061c36] px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-[#fcdd18]">
              EV Ready
            </span>
          )}
        </div>
        <span className="absolute top-3 right-3 rounded-sm bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600">
          {product.family}
        </span>

        <Image
          src={product.image}
          alt={`Sentury ${product.name} ${product.season.toLowerCase()} tyre`}
          width={400}
          height={303}
          className="h-44 w-auto object-contain object-bottom transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0a509d]">
              {product.applicationLabel}
            </p>
            <h3 className="mt-1 font-display text-xl font-extrabold text-[#061c36]">
              {product.name}
            </h3>
          </div>
          <div className="inline-flex shrink-0 items-center gap-1 rounded-sm bg-[#f4f6f9] px-2.5 py-1 text-xs font-bold text-[#061c36] border border-slate-200">
            <Ruler className="h-3.5 w-3.5 text-[#0a509d]" aria-hidden="true" />
            <span>{product.rimRange}</span>
          </div>
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
          {product.shortDescription}
        </p>

        <div className="mt-5 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#061c36] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#0a509d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a509d] focus-visible:ring-offset-2"
          >
            <span>VIEW PRODUCT INFORMATION</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
