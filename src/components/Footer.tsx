import Image from "next/image";
import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import { BUSINESS_EMAIL, OFFICIAL_SITE_URL } from "@/data/products";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#061c36] text-slate-300 border-t border-[#0f3057]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="inline-flex rounded-sm bg-white px-3.5 py-2">
              <Image
                src="/images/logo/sentury-logo.png"
                alt="Sentury Tyres Logo"
                width={150}
                height={77}
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              International B2B product showcase and trade enquiry portal
              introducing the Sentury Tyres portfolio across passenger car, SUV,
              EV, and commercial van segments.
            </p>
            <div className="mt-4">
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#fcdd18] hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{BUSINESS_EMAIL}</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-[#fcdd18] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#fcdd18] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#fcdd18] transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#business-opportunities"
                  className="hover:text-[#fcdd18] transition-colors"
                >
                  Business Opportunities
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#fcdd18] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Product Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#products" className="hover:text-[#fcdd18] transition-colors">
                  Passenger Car Tyres
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#fcdd18] transition-colors">
                  SUV Tyres
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#fcdd18] transition-colors">
                  Van &amp; Light Commercial Tyres
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#fcdd18] transition-colors">
                  Summer, All-Season &amp; Winter
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-[#fcdd18] transition-colors"
                >
                  <span>Official Sentury Reference</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Enquiries & Legal */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              B2B Enquiries &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#enquiry-form"
                  className="font-semibold text-[#fcdd18] hover:text-white transition-colors"
                >
                  Submit Business Enquiry
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="hover:text-[#fcdd18] transition-colors"
                >
                  Email: {BUSINESS_EMAIL}
                </a>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-[#fcdd18] transition-colors"
                >
                  Privacy Policy (Draft)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Discreet & Accurate B2B Channel Disclaimer */}
        <div className="mt-10 border-t border-white/10 pt-6 text-xs leading-relaxed text-slate-400">
          <p>
            <strong>Disclosure:</strong> This website serves as an international
            B2B information and enquiry landing page introducing Sentury Tyres
            products. It is not presented as the official corporate website of
            Sentury Tyres. The designated contact email ({BUSINESS_EMAIL}) and
            enquiry form route commercial enquiries to the trade enquiry desk
            managing this portal; any representation of officially authorized
            distributor or corporate sales status is subject to confirmation by
            Sentury Tyres.
          </p>
          <p className="mt-3 text-slate-500">
            &copy; {currentYear} Sentury Tyres B2B Enquiry Portal. Product names
            and imagery referenced from official Sentury Tyres documentation.
          </p>
        </div>
      </div>
    </footer>
  );
}
