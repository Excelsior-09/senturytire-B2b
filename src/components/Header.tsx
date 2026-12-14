"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Menu, X, ArrowRight } from "lucide-react";
import { BUSINESS_EMAIL } from "@/data/products";

const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "PRODUCTS", href: "#products" },
  { label: "BUSINESS OPPORTUNITIES", href: "#business-opportunities" },
  { label: "CONTACT", href: "#contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
      {/* Top Corporate Utility Strip */}
      <div className="bg-[#061c36] text-slate-200 border-b border-[#0f3057]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6 lg:px-8">
          <p className="hidden sm:block tracking-wide text-slate-300">
            International B2B Tyre Product Showcase &amp; Trade Enquiry Channel
          </p>
          <p className="sm:hidden tracking-wide text-slate-300">
            International B2B Tyre Enquiries
          </p>
          <a
            href={`mailto:${BUSINESS_EMAIL}`}
            className="inline-flex items-center gap-1.5 font-medium text-[#fcdd18] hover:text-white transition-colors"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{BUSINESS_EMAIL}</span>
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="#home"
          className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a509d] rounded-sm"
          aria-label="Sentury Tyres B2B Home"
        >
          <Image
            src="/images/logo/sentury-logo.png"
            alt="Sentury Tyres Logo"
            width={168}
            height={86}
            priority
            className="h-11 w-auto sm:h-12 object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-semibold tracking-wider text-[#1a2230] hover:text-[#0a509d] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#enquiry-form"
            className="inline-flex items-center gap-2 rounded-sm bg-[#0a509d] px-4 py-2.5 text-xs font-bold tracking-wider text-white hover:bg-[#083d78] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a509d] focus-visible:ring-offset-2"
          >
            <span>REQUEST BUSINESS INFORMATION</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-sm border border-slate-300 p-2 text-[#061c36] hover:bg-slate-100 lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a509d]"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white lg:hidden shadow-lg"
        >
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-slate-100 py-3.5 text-sm font-semibold tracking-wide text-[#1a2230] hover:text-[#0a509d] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#0a509d]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{BUSINESS_EMAIL}</span>
              </a>
              <a
                href="#enquiry-form"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0a509d] px-4 py-3 text-xs font-bold tracking-wider text-white hover:bg-[#083d78] transition-colors"
              >
                <span>REQUEST BUSINESS INFORMATION</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
