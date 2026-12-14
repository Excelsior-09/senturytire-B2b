"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, CheckCircle2, ExternalLink, ArrowRight, Ruler, Layers } from "lucide-react";
import type { TyreProduct } from "@/data/products";

interface ProductDetailModalProps {
  product: TyreProduct | null;
  onClose: () => void;
  onEnquire: (product: TyreProduct) => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onEnquire,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061c36]/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-[#061c36] px-6 py-4 text-white">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#fcdd18]">
              {product.family} Family · {product.season} Tyre
            </p>
            <h3 id="product-modal-title" className="font-display text-xl font-extrabold">
              Sentury {product.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product specification modal"
            className="rounded-sm p-1.5 text-slate-300 hover:bg-white/10 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fcdd18]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12">
          <div className="md:col-span-5 flex flex-col items-center justify-center rounded-sm border border-slate-200 bg-[#f8fafc] p-5">
            <Image
              src={product.image}
              alt={`Sentury ${product.name}`}
              width={400}
              height={303}
              className="h-52 w-auto object-contain"
            />
            <div className="mt-4 w-full space-y-2 border-t border-slate-200 pt-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-500">
                  <Layers className="h-3.5 w-3.5 text-[#0a509d]" aria-hidden="true" />
                  Application
                </span>
                <span className="font-bold text-[#061c36]">{product.applicationLabel}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-500">
                  <Ruler className="h-3.5 w-3.5 text-[#0a509d]" aria-hidden="true" />
                  Rim Range
                </span>
                <span className="font-bold text-[#061c36]">{product.rimRange}</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0a509d]">
                Verified Product Characteristics
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {product.shortDescription}
              </p>

              <ul className="mt-4 space-y-2.5">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-[#1a2230]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0a509d]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {product.sampleSizes.length > 0 && (
                <div className="mt-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Sample Published Tyre Sizes
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {product.sampleSizes.map((size) => (
                      <span
                        key={size}
                        className="rounded-sm border border-slate-200 bg-[#f4f6f9] px-2.5 py-1 font-mono text-xs font-semibold text-[#061c36]"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {product.sizeNote && (
                <p className="mt-3 text-xs text-slate-500">{product.sizeNote}</p>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row">
              <button
                type="button"
                onClick={() => onEnquire(product)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#0a509d] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#083d78] transition-colors"
              >
                <span>Enquire About This Model</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={product.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-slate-300 bg-white px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#061c36] hover:border-[#0a509d] hover:text-[#0a509d] transition-colors"
              >
                <span>Official Spec Page</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
