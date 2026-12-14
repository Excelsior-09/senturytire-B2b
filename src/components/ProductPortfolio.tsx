"use client";

import { useMemo, useState } from "react";
import { Filter, RotateCcw, Info, FileText } from "lucide-react";
import {
  TYRE_PRODUCTS,
  OFFICIAL_BROCHURE_URL,
  type TyreProduct,
  type VehicleCategory,
  type SeasonCategory,
  type ProductFamily,
} from "@/data/products";
import ProductCard from "./ProductCard";
import ProductDetailModal from "./ProductDetailModal";

interface ProductPortfolioProps {
  onEnquireProduct: (product: TyreProduct) => void;
}

const VEHICLE_FILTERS: Array<"All" | VehicleCategory> = [
  "All",
  "Passenger Car",
  "SUV",
  "Van",
];

const SEASON_FILTERS: Array<"All" | SeasonCategory> = [
  "All",
  "Summer",
  "All-Season",
  "Winter",
];

const FAMILY_FILTERS: Array<"All" | ProductFamily> = [
  "All",
  "Qirin",
  "Seasonsdragon",
  "Winterdragon",
];

export default function ProductPortfolio({ onEnquireProduct }: ProductPortfolioProps) {
  const [vehicleFilter, setVehicleFilter] = useState<"All" | VehicleCategory>("All");
  const [seasonFilter, setSeasonFilter] = useState<"All" | SeasonCategory>("All");
  const [familyFilter, setFamilyFilter] = useState<"All" | ProductFamily>("All");
  const [selectedProduct, setSelectedProduct] = useState<TyreProduct | null>(null);

  const filteredProducts = useMemo(() => {
    return TYRE_PRODUCTS.filter((product) => {
      const matchesVehicle =
        vehicleFilter === "All" || product.vehicleCategories.includes(vehicleFilter);
      const matchesSeason = seasonFilter === "All" || product.season === seasonFilter;
      const matchesFamily = familyFilter === "All" || product.family === familyFilter;
      return matchesVehicle && matchesSeason && matchesFamily;
    });
  }, [vehicleFilter, seasonFilter, familyFilter]);

  const hasActiveFilters =
    vehicleFilter !== "All" || seasonFilter !== "All" || familyFilter !== "All";

  const resetFilters = () => {
    setVehicleFilter("All");
    setSeasonFilter("All");
    setFamilyFilter("All");
  };

  return (
    <section id="products" className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0a509d]">
              Verified Product Catalogue
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#061c36] sm:text-4xl">
              Sentury Tyre Product Portfolio
            </h2>
            <div className="mt-3 h-1 w-16 bg-[#fcdd18]" aria-hidden="true" />
            <p className="mt-4 text-base text-slate-600">
              Explore all 10 verified passenger car, SUV, and light commercial
              van models currently listed on Sentury Tyres&apos; official English
              product catalogue and brochure.
            </p>
          </div>

          <a
            href={OFFICIAL_BROCHURE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-[#0a509d]/30 bg-[#0a509d]/5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0a509d] hover:bg-[#0a509d] hover:text-white transition-colors"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Official English Brochure (PDF)</span>
          </a>
        </div>

        {/* Filter Bar */}
        <div className="mt-10 rounded-sm border border-slate-200 bg-[#f4f6f9] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#061c36]">
              <Filter className="h-4 w-4 text-[#0a509d]" aria-hidden="true" />
              <span>Filter Portfolio ({filteredProducts.length} of {TYRE_PRODUCTS.length} models)</span>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0a509d] hover:text-[#061c36] transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Vehicle Filter */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Vehicle Category
              </p>
              <div className="flex flex-wrap gap-1.5">
                {VEHICLE_FILTERS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setVehicleFilter(item)}
                    aria-pressed={vehicleFilter === item}
                    className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors ${
                      vehicleFilter === item
                        ? "bg-[#0a509d] text-white shadow-2xs"
                        : "bg-white text-slate-700 border border-slate-200 hover:border-[#0a509d]/50"
                    }`}
                  >
                    {item === "All" ? "All Vehicles" : item}
                  </button>
                ))}
              </div>
            </div>

            {/* Season Filter */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Season
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SEASON_FILTERS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSeasonFilter(item)}
                    aria-pressed={seasonFilter === item}
                    className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors ${
                      seasonFilter === item
                        ? "bg-[#0a509d] text-white shadow-2xs"
                        : "bg-white text-slate-700 border border-slate-200 hover:border-[#0a509d]/50"
                    }`}
                  >
                    {item === "All" ? "All Seasons" : item}
                  </button>
                ))}
              </div>
            </div>

            {/* Family Filter */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Product Family
              </p>
              <div className="flex flex-wrap gap-1.5">
                {FAMILY_FILTERS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFamilyFilter(item)}
                    aria-pressed={familyFilter === item}
                    className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors ${
                      familyFilter === item
                        ? "bg-[#0a509d] text-white shadow-2xs"
                        : "bg-white text-slate-700 border border-slate-200 hover:border-[#0a509d]/50"
                    }`}
                  >
                    {item === "All" ? "All Families" : item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={setSelectedProduct}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-sm border border-slate-200 bg-[#f4f6f9] p-10 text-center">
            <p className="text-base font-bold text-[#061c36]">
              No Sentury tyre models match the selected filter combination.
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Try clearing one or more filters to view the full available portfolio.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-2 rounded-sm bg-[#0a509d] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#083d78] transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Show All Products</span>
            </button>
          </div>
        )}

        {/* Verification Note regarding unconfirmed models */}
        <div className="mt-8 flex items-start gap-3 rounded-sm border border-slate-200 bg-[#f4f6f9] p-4 text-xs leading-relaxed text-slate-600">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0a509d]" aria-hidden="true" />
          <p>
            <strong>Catalogue Verification Note:</strong> Models shown above are
            verified directly against the current official English Sentury Tyres
            catalogue and brochure. Regional or market-specific patterns not
            listed on the English official site (such as Snow Star, Ice Star 33,
            or Ice Star 37) require direct company confirmation regarding
            availability and technical specifications.
          </p>
        </div>
      </div>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onEnquire={(product) => {
          setSelectedProduct(null);
          onEnquireProduct(product);
        }}
      />
    </section>
  );
}
