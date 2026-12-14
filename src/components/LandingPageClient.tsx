"use client";

import { useState, useCallback } from "react";
import type { TyreProduct } from "@/data/products";
import Header from "./Header";
import Hero from "./Hero";
import About from "./About";
import ProductPortfolio from "./ProductPortfolio";
import ProductHighlights from "./ProductHighlights";
import ProductTechnology from "./ProductTechnology";
import BusinessOpportunities from "./BusinessOpportunities";
import WhySentury from "./WhySentury";
import ContactSection from "./ContactSection";
import ContactForm from "./ContactForm";
import FAQ from "./FAQ";
import FinalCTA from "./FinalCTA";
import Footer from "./Footer";

function mapProductToFormCategories(product: TyreProduct): string[] {
  const categories: string[] = [];

  if (product.vehicleCategories.includes("Passenger Car")) {
    categories.push("Passenger Car Tyres");
  }
  if (product.vehicleCategories.includes("SUV")) {
    categories.push("SUV Tyres");
  }
  if (product.vehicleCategories.includes("Van")) {
    categories.push("Van Tyres");
  }

  if (product.season === "Summer") categories.push("Summer Tyres");
  if (product.season === "All-Season") categories.push("All-Season Tyres");
  if (product.season === "Winter") categories.push("Winter Tyres");

  return categories;
}

export default function LandingPageClient() {
  const [preselectedCategories, setPreselectedCategories] = useState<string[]>([]);
  const [preselectedNote, setPreselectedNote] = useState<string>("");

  const handleEnquireProduct = useCallback((product: TyreProduct) => {
    const mapped = mapProductToFormCategories(product);
    setPreselectedCategories(mapped);
    setPreselectedNote(`Product of interest: Sentury ${product.name} (${product.rimRange}, ${product.season})`);

    const formEl = document.getElementById("enquiry-form");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <ProductPortfolio onEnquireProduct={handleEnquireProduct} />
        <ProductHighlights onEnquireProduct={handleEnquireProduct} />
        <ProductTechnology />
        <BusinessOpportunities />
        <WhySentury />
        <ContactSection />
        <ContactForm
          preselectedCategories={preselectedCategories}
          preselectedNote={preselectedNote}
        />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
