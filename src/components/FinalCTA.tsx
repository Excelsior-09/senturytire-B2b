import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#0a509d] py-16 sm:py-20 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
      >
        <Image
          src="/images/scenes/qirin-summer-road.png"
          alt=""
          fill
          className="object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061c36]/95 via-[#061c36]/85 to-[#0a509d]/85"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#fcdd18]">
          Start Your Commercial Discussion
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          READY TO EXPLORE A BUSINESS OPPORTUNITY?
        </h2>
        <div className="mx-auto mt-4 h-1 w-16 bg-[#fcdd18]" aria-hidden="true" />
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
          Tell us about your business and the tyre products you are interested
          in. Submit an enquiry to start the conversation.
        </p>

        <div className="mt-8">
          <a
            href="#enquiry-form"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#fcdd18] px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-[#061c36] shadow-md hover:bg-[#ebd012] transition-colors"
          >
            <span>SUBMIT YOUR ENQUIRY</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
