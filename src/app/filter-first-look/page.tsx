import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import LivePrice from "@/components/LivePrice";
import { FILTER_FIRST_LOOK_NAME } from "@/lib/checkout";

// Filter First Look is hidden for now. Remove the two lines marked "HIDDEN" below
// (the notFound() call) to bring this page back. All of its content is preserved.

export const metadata: Metadata = {
  title: `${FILTER_FIRST_LOOK_NAME} — Dry Swab of Your HVAC Filter`,
  description:
    "Rub a dry swab on your HVAC filter and mail it back. We take a first look at what your filter has been catching — mold, pollen, skin and more. A screening first look, not a certified inspection. From $29.",
};

const steps = [
  { step: "1", title: "Swab the filter", desc: "Rub the dry swab across your HVAC filter.", sub: "No tools. Takes a minute." },
  { step: "2", title: "Mail it back", desc: "Drop the swab in any mailbox.", sub: "Prepaid return shipping is included." },
  { step: "3", title: "Get your report", desc: "A plain-English first look hits your inbox.", sub: "Found or not found, screen by screen." },
];

const screens = [
  { title: "Water-damage indicator molds", text: "The molds most associated with water damage." },
  { title: "Growth structures", text: "Signs of mold that was actively growing." },
  { title: "Other common molds", text: "Everyday molds found in most homes." },
  { title: "Pollen", text: "Plant pollen your filter pulled from the air." },
  { title: "Insect fragments", text: "Tiny insect debris caught on the filter." },
  { title: "Skin cells & dander", text: "Shed skin and pet dander — normal household particles." },
];

export default function FilterFirstLookPage() {
  notFound(); // HIDDEN — remove this line to bring Filter First Look back.
  return (
    <>
      {/* HERO */}
      <section className="relative bg-navy pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan rounded-full opacity-[0.04] blur-[120px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <span className="text-cyan text-sm font-outfit font-medium tracking-widest uppercase mb-4 block">Test Your World</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-outfit font-extrabold text-white mb-6">
              <span className="text-gradient">{FILTER_FIRST_LOOK_NAME}</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl">
              Rub a dry swab on your HVAC filter and mail it back. We take a first look at what it&apos;s been catching — from{" "}
              <LivePrice productKey="filter-dry-swab" fallback={29} className="text-cyan font-semibold" />.
            </p>
          </div>
          <div className="hidden lg:block">
            <Image
              src="/images/types of filters.jpeg"
              alt="An HVAC filter"
              width={560}
              height={420}
              className="rounded-2xl shadow-2xl object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* WHAT IT IS */}
      <section className="py-20 bg-[#F7FAFC]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-lg">
            <div className="relative h-64">
              <Image src="/images/types of filters.jpeg" alt={`${FILTER_FIRST_LOOK_NAME} kit`} fill className="object-cover" />
              <span className="absolute top-4 left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full font-outfit tracking-wide">A FIRST LOOK</span>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-outfit font-bold mb-1">{FILTER_FIRST_LOOK_NAME}</h3>
              <p className="text-cyan font-semibold text-sm mb-4">A qualitative dry swab of your HVAC filter.</p>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Your HVAC filter quietly catches what floats through your air. {FILTER_FIRST_LOOK_NAME} is a quick, low-cost way to
                take a first look at what it&apos;s been collecting. You rub a dry swab across the filter, mail it back, and we read
                it in the lab. Your report tells you, screen by screen, simply whether something was <strong>found</strong> or{" "}
                <strong>not found</strong> on your swab.
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Rub a dry swab on your HVAC filter",
                  "Six plain-English screens — found or not found",
                  "Looks for water-damage indicator molds, growth structures, other molds, pollen, insect fragments, and skin & dander",
                  "A screening first look — no score, no counts",
                  "Results in 48 hours",
                  "Prepaid return shipping included",
                ].map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-cyan mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/order?product=filter-dry-swab" className="block bg-cyan text-navy text-center py-3.5 rounded-lg font-outfit font-bold text-lg hover:bg-cyan-dim transition-all">
                Get {FILTER_FIRST_LOOK_NAME} — <LivePrice productKey="filter-dry-swab" fallback={29} />
              </Link>
            </div>
          </div>

          {/* HONEST SCOPE */}
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <h4 className="font-outfit font-bold text-navy mb-2">What this is — and isn&apos;t</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              {FILTER_FIRST_LOOK_NAME} is a <strong>first look, not a certified inspection</strong>. A swab can tell you whether
              something was found on your filter — it cannot tell you how much is present, or where it came from. It is{" "}
              <strong>not the same as our whole-filter tests</strong>, which analyze the entire filter and give a full,
              measured breakdown of your home&apos;s air. If you want depth and numbers, choose whole-filter testing.
            </p>
          </div>
        </div>
      </section>

      {/* THE SIX SCREENS */}
      <section className="py-20 lg:py-28 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl lg:text-4xl font-outfit text-white mb-3">What We Look For</h2>
            <p className="text-gray-400">Six simple screens. Each one is just found or not found.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {screens.map((s) => (
              <div key={s.title} className="bg-navy-light border border-white/5 rounded-2xl p-7 hover:border-cyan/20 transition-all hover:-translate-y-1 duration-300">
                <h3 className="text-lg font-outfit text-white font-semibold mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 lg:py-28 bg-[#F7FAFC]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl lg:text-4xl font-outfit mb-3">How It Works</h2>
            <p className="text-gray-500">Three steps.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {steps.map(({ step, title, desc, sub }) => (
              <div key={step} className="text-center">
                <div className="w-16 h-16 rounded-full bg-navy text-cyan flex items-center justify-center text-2xl font-outfit font-bold mx-auto mb-5 shadow-lg">
                  {step}
                </div>
                <h3 className="text-xl font-outfit font-semibold mb-2">{title}</h3>
                <p className="text-gray-500 mb-1">{desc}</p>
                <p className="text-sm text-gray-400 italic">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan rounded-full opacity-[0.03] blur-[100px]" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-outfit text-white mb-4">
            Take a <span className="text-cyan">first look</span>.
          </h2>
          <p className="text-gray-400 mb-8">A quick, low-cost screen of what your HVAC filter has been catching. Real lab, plain-English report.</p>
          <Link href="/order?product=filter-dry-swab" className="inline-block bg-cyan text-navy px-10 py-4 rounded-lg font-outfit font-bold text-lg hover:bg-cyan-dim transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,229,255,0.3)]">
            Get {FILTER_FIRST_LOOK_NAME} — <LivePrice productKey="filter-dry-swab" fallback={29} />
          </Link>
        </div>
      </section>
    </>
  );
}
