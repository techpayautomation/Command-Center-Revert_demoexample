import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { BookOpen, BarChart2, Layers, ArrowRight } from "lucide-react";

const resources = [
  {
    icon: BookOpen,
    title: "How-To Guides",
    items: [
      "How to write a great Campaign Brief",
      "Best content types for B2B marketing",
      "How to use AIDA AI for events",
    ],
    cta: "Read the Guides →",
    href: "/resources",
  },
  {
    icon: BarChart2,
    title: "Case Studies",
    items: [
      "How one enterprise team cut content production time by 80%",
      "From siloed teams to one unified campaign — a real-world story",
    ],
    cta: "View Case Studies →",
    href: "/resources",
  },
  {
    icon: Layers,
    title: "Campaign Brief Library",
    items: [
      "Product Launch",
      "Webinar Promotion",
      "Brochure Generation",
      "Account-Based Campaigns",
      "Partner Marketing",
    ],
    cta: "Browse the Library →",
    href: "/resources",
    isLibrary: true,
  },
];

export default function Resources() {
  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <Navbar />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-[#111827]">Everything You Need to Get Started.</h1>
        <p className="mt-4 text-lg text-[#6B7280] max-w-xl mx-auto">
          Guides, examples, and ready-made Campaign Briefs to help you create faster.
        </p>
      </section>

      {/* Resource Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {resources.map((res) => (
            <div key={res.title} className="bg-white border border-[#E2E4EA] rounded-lg p-8 shadow-sm flex flex-col">
              <div className="w-10 h-10 bg-[#EEE9FF] rounded-lg flex items-center justify-center mb-4">
                <res.icon className="w-5 h-5 text-[#6B4EFF]" />
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-4">{res.title}</h3>
              <ul className="space-y-2 mb-6 flex-1">
                {res.items.map((item) => (
                  <li key={item} className={`text-sm ${res.isLibrary ? "" : "text-[#374151]"}`}>
                    {res.isLibrary ? (
                      <span className="inline-flex items-center gap-2 bg-[#F5F6FA] border border-[#E2E4EA] text-[#374151] px-3 py-1.5 rounded-lg w-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6B4EFF] flex-shrink-0" />
                        {item}
                      </span>
                    ) : (
                      <span className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9CA3AF] flex-shrink-0 mt-1.5" />
                        {item}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              <Link
                href={res.href}
                className="text-[#6B4EFF] text-sm font-semibold hover:underline flex items-center gap-1"
                data-testid={`resource-cta-${res.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {res.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white border-y border-[#E2E4EA] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-[#111827]">Ready to see AIDA AI in action?</h2>
          <p className="text-[#6B7280] mt-3">Book a free 2-week Marketing Assessment with our team.</p>
          <p className="text-sm text-[#9CA3AF] mt-1">aida.co.in | saji.m@aida.co.in</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="bg-[#6B4EFF] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#5a3de8] transition-colors flex items-center justify-center gap-2"
              data-testid="resources-book-assessment"
            >
              Book Assessment <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="border border-[#6B4EFF] text-[#6B4EFF] font-semibold px-6 py-3 rounded-lg hover:bg-[#EEE9FF] transition-colors"
              data-testid="resources-contact"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
