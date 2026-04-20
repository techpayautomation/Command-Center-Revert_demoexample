import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { X, Check } from "lucide-react";

const problems = [
  {
    title: "Wrong Audience Targeting",
    pct: "60%",
    desc: "Campaigns go live before the audience is properly defined.",
    color: "text-red-500",
    bg: "bg-red-50",
    border: "border-red-200",
  },
  {
    title: "Duplicated Work",
    pct: "30%",
    desc: "Multiple teams create the same content with no visibility into each other's work.",
    color: "text-amber-500",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  {
    title: "Unused Partner Budgets",
    pct: "50%",
    desc: "Complex processes leave partner marketing funds unspent.",
    color: "text-red-500",
    bg: "bg-red-50",
    border: "border-red-200",
  },
  {
    title: "Content Rework",
    pct: "40%",
    desc: "Assets get remade for every region, event, and segment from scratch.",
    color: "text-amber-500",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  {
    title: "Events With No Follow-Through",
    pct: "60%",
    desc: "Event leads are collected but never connected to sales results.",
    color: "text-red-500",
    bg: "bg-red-50",
    border: "border-red-200",
  },
  {
    title: "Reporting That Comes Too Late",
    pct: "40%",
    desc: "Teams find out what worked only at end-of-quarter reviews.",
    color: "text-amber-500",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
];

const without = [
  "Separate plans for every team",
  "10+ agencies doing the same work",
  "Spreadsheet-based budget tracking",
  "Results reported as activity numbers",
  "Partner budgets mostly unused",
];

const withAida = [
  "One brief powers all content",
  "Single AI platform for all formats",
  "Live dashboard showing spend vs. results",
  "Revenue and leads tracked per asset",
  "90%+ of partner budgets activated",
];

export default function Solutions() {
  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <Navbar />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-[#111827] leading-tight max-w-3xl mx-auto">
          Where Marketing Budgets Go to Waste — And How AIDA AI Fixes It.
        </h1>
        <p className="mt-5 text-lg text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
          Most enterprise marketing teams waste over 60% of their budget on content that can't be tracked, measured, or reused.
        </p>
      </section>

      {/* Problem Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {problems.map((p) => (
            <div key={p.title} className={`bg-white border rounded-lg p-6 shadow-sm ${p.border}`}>
              <div className={`inline-block text-xs font-bold px-2 py-1 rounded ${p.bg} ${p.color} mb-3`}>
                {p.pct} of teams affected
              </div>
              <h3 className="text-base font-semibold text-[#111827] mb-2">{p.title}</h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Before / After */}
      <section className="bg-white border-y border-[#E2E4EA] py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-[#111827]">What changes when you use AIDA AI</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#F5F6FA] border border-[#E2E4EA] rounded-lg p-6">
              <h3 className="font-bold text-[#374151] mb-4 text-sm uppercase tracking-wide">Without AIDA AI</h3>
              <ul className="space-y-3">
                {without.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <X className="w-3 h-3 text-red-500" />
                    </div>
                    <span className="text-sm text-[#374151]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[#EEE9FF] border border-[#6B4EFF]/20 rounded-lg p-6">
              <h3 className="font-bold text-[#6B4EFF] mb-4 text-sm uppercase tracking-wide">With AIDA AI</h3>
              <ul className="space-y-3">
                {withAida.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#6B4EFF] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm text-[#374151]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#6B4EFF] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">Stop wasting budget. Start generating results.</h2>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup" className="bg-white text-[#6B4EFF] font-semibold px-6 py-3 rounded-lg hover:bg-[#F5F6FA] transition-colors">
              Get Started Free
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
