"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { BUSINESS_EMAIL } from "@/data/products";

const FAQ_ITEMS = [
  {
    question: "What tyre categories are available?",
    answer:
      "The verified Sentury Tyres portfolio featured on this site includes Summer, All-Season, and Winter tyres across the Qirin, Seasonsdragon, and Winterdragon product families.",
  },
  {
    question: "Which vehicle applications are covered?",
    answer:
      "Available patterns cover Passenger Cars (including dedicated EV fitments such as Qirin 990 EV), SUVs (Qirin 990 SUV, Seasonsdragon 2 & 3), and Light Commercial Vans (Qirin V88+, Seasonsdragon VAN 2 & 3, and Winterdragon VAN).",
  },
  {
    question: "Where can I find product specifications?",
    answer:
      "Click 'View Product Information' on any product card to view verified characteristics, rim ranges, and sample sizes, or open the linked official Sentury Tyres specification pages and English brochure PDF.",
  },
  {
    question: "Can international companies submit distribution enquiries?",
    answer:
      "Yes. Tyre distributors, importers, wholesalers, retail networks, automotive parts distributors, and commercial buyers worldwide can submit enquiries through the B2B enquiry form on this page. All potential commercial arrangements are subject to review.",
  },
  {
    question: "Can I request product information?",
    answer:
      "Yes. Use the 'Submit Your Business Enquiry' form to specify the product categories, models, or rim sizes of interest, and your request will be routed directly to our business contact channel.",
  },
  {
    question: "How do I submit a wholesale enquiry?",
    answer:
      "Complete the B2B enquiry form above with your company name, country, business type, interested product categories, and optional estimated purchasing volume, then submit to initiate a conversation.",
  },
  {
    question: "How can I contact the business enquiry team?",
    answer: `You can submit an enquiry directly through the online form on this page or send an email to our designated B2B contact address at ${BUSINESS_EMAIL}.`,
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0a509d]">
            Frequently Asked Questions
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#061c36] sm:text-4xl">
            B2B &amp; Product Information FAQ
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 bg-[#fcdd18]" aria-hidden="true" />
        </div>

        <div className="mt-10 divide-y divide-slate-200 rounded-sm border border-slate-200 bg-white">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50 transition-colors sm:px-6"
                >
                  <span className="font-display text-sm font-bold text-[#061c36] sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#0a509d] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 bg-[#f4f6f9]/60 px-5 py-4 text-sm leading-relaxed text-slate-700 sm:px-6">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
