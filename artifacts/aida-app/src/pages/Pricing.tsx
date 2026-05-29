import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { Check, Minus } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "£0",
    period: "/month",
    features: [
      "45 AI credits per month",
      "Core content generation (briefs, social posts, emails)",
      "1 user",
      "Community support",
    ],
    cta: "Get Started Free",
    ctaStyle: "border border-[#1A7340] text-[#1A7340] hover:bg-[#E8F5EE]",
    highlight: false,
  },
  {
    name: "Standard",
    price: "£99",
    period: "/month",
    features: [
      "Unlimited AI credits",
      "All content types including images and brochures",
      "Up to 5 users",
      "Priority support",
    ],
    cta: "Upgrade to Standard",
    ctaStyle: "bg-[#1A7340] text-white hover:bg-[#155E35]",
    highlight: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: [
      "Everything in Standard",
      "Unlimited users",
      "Campaign performance dashboard",
      "Dedicated success manager",
      "Custom onboarding",
    ],
    cta: "Talk to Sales",
    ctaStyle: "bg-[#1A7340] text-white hover:bg-[#155E35]",
    highlight: true,
  },
];

const tableRows = [
  {
    feature: "AI Credits",
    free: "45/month",
    standard: "Unlimited",
    enterprise: "Unlimited",
  },
  {
    feature: "Content Types",
    free: "Core only",
    standard: "All types",
    enterprise: "All types",
  },
  {
    feature: "Users",
    free: "1",
    standard: "Up to 5",
    enterprise: "Unlimited",
  },
  {
    feature: "Support",
    free: "Community",
    standard: "Priority",
    enterprise: "Dedicated manager",
  },
  {
    feature: "Dashboard",
    free: false,
    standard: false,
    enterprise: true,
  },
  {
    feature: "Onboarding",
    free: false,
    standard: false,
    enterprise: true,
  },
];

function TableCell({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value
      ? <Check className="w-4 h-4 text-[#1A7340] mx-auto" />
      : <Minus className="w-4 h-4 text-[#D1D5DB] mx-auto" />;
  }
  return <span className="text-sm text-[#374151]">{value}</span>;
}

export default function Pricing() {
  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <Navbar />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-[#111827]">Simple, Honest Pricing.</h1>
        <p className="mt-4 text-lg text-[#6B7280]">Start for free. Upgrade when you're ready.</p>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-lg p-8 shadow-sm relative ${
                plan.highlight
                  ? "border-2 border-[#1A7340]"
                  : "border border-[#E2E4EA]"
              }`}
              data-testid={`pricing-card-${plan.name.toLowerCase()}`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#1A7340] text-white text-xs font-bold px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-[#111827]">{plan.name}</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-[#111827]">{plan.price}</span>
                  {plan.period && <span className="text-[#6B7280] text-sm">{plan.period}</span>}
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#1A7340] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#374151]">{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className={`block text-center font-semibold py-2.5 px-4 rounded-lg transition-colors ${plan.ctaStyle}`}
                data-testid={`pricing-cta-${plan.name.toLowerCase()}`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Table */}
      <section className="bg-white border-y border-[#E2E4EA] py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-[#111827] mb-8 text-center">Feature Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E2E4EA]">
                  <th className="text-left py-3 text-sm font-semibold text-[#6B7280] w-1/4">Feature</th>
                  <th className="text-center py-3 text-sm font-semibold text-[#111827]">Free</th>
                  <th className="text-center py-3 text-sm font-semibold text-[#111827]">Standard</th>
                  <th className="text-center py-3 text-sm font-semibold text-[#1A7340]">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={`border-b border-[#E2E4EA] ${i % 2 === 0 ? "bg-white" : "bg-[#F5F6FA]"}`}
                  >
                    <td className="py-3 text-sm font-medium text-[#374151]">{row.feature}</td>
                    <td className="py-3 text-center"><TableCell value={row.free} /></td>
                    <td className="py-3 text-center"><TableCell value={row.standard} /></td>
                    <td className="py-3 text-center"><TableCell value={row.enterprise} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
