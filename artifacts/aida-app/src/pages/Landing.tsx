import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, BarChart3, Zap, Target } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <Navbar />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-[#EEE9FF] text-[#6B4EFF] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
          <Zap className="w-3 h-3" />
          AI-Powered Marketing Platform
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-[#111827] leading-tight max-w-3xl mx-auto">
          One Brief.<br />
          <span className="text-[#6B4EFF]">Every Asset You Need.</span>
        </h1>
        <p className="mt-6 text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
          Generate campaigns, images, brochures and more — powered by AI. Turn a single Campaign Brief into a full suite of ready-to-use marketing assets.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/signup"
            className="bg-[#6B4EFF] text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-[#5a3de8] transition-colors text-base"
            data-testid="hero-get-started"
          >
            Get Started Free
          </Link>
          <Link
            href="/platform"
            className="flex items-center gap-2 text-[#6B4EFF] font-semibold hover:gap-3 transition-all text-base"
            data-testid="hero-see-platform"
          >
            See how it works <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            { stat: "60%+", label: "Better ROI visibility" },
            { stat: "3x", label: "Faster content creation" },
            { stat: "10+", label: "Content output formats" },
          ].map((item) => (
            <div key={item.stat} className="bg-white border border-[#E2E4EA] rounded-lg p-6 shadow-sm">
              <div className="text-3xl font-bold text-[#6B4EFF]">{item.stat}</div>
              <div className="text-sm text-[#6B7280] mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white border-y border-[#E2E4EA] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#111827]">Three steps. Full campaign.</h2>
            <p className="text-[#6B7280] mt-3">Everything you need from one brief.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Target,
                title: "Plan",
                desc: "Define your campaign goal, audience, and message. AIDA AI helps you think it through before you create anything.",
                step: "01",
              },
              {
                icon: Zap,
                title: "Generate",
                desc: "AIDA AI creates content across every channel you need — images, emails, ads, social posts, brochures, and more.",
                step: "02",
              },
              {
                icon: BarChart3,
                title: "Measure",
                desc: "Track which content performed, see what drove results, and improve your next campaign.",
                step: "03",
              },
            ].map((item) => (
              <div key={item.step} className="bg-[#F5F6FA] border border-[#E2E4EA] rounded-lg p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-bold text-[#6B4EFF] bg-[#EEE9FF] px-2 py-0.5 rounded">{item.step}</span>
                  <item.icon className="w-5 h-5 text-[#6B4EFF]" />
                </div>
                <h3 className="text-xl font-bold text-[#111827] mb-2">{item.title}</h3>
                <p className="text-[#6B7280] leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content types */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#111827]">10+ Content Types, All From One Brief</h2>
          <p className="text-[#6B7280] mt-3">Every format your marketing team needs.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {[
            "Video", "Social Media Images", "Blog Posts", "Email Sequences",
            "Search Ads", "Landing Page Copy", "Account-Based Content",
            "SEO Content", "Brochures", "Analytics Reports",
          ].map((type) => (
            <div key={type} className="bg-white border border-[#E2E4EA] rounded-lg p-4 text-center hover:border-[#6B4EFF] hover:shadow-sm transition-all">
              <div className="text-xs font-semibold text-[#6B4EFF] bg-[#EEE9FF] px-2 py-0.5 rounded inline-block mb-2">AI</div>
              <div className="text-sm font-medium text-[#111827]">{type}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#6B4EFF] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">Ready to create your first AI campaign?</h2>
          <p className="text-[#EEE9FF] mt-3 text-lg">Start for free. No credit card required.</p>
          <Link
            href="/signup"
            className="mt-8 inline-block bg-white text-[#6B4EFF] font-semibold px-8 py-3.5 rounded-lg hover:bg-[#F5F6FA] transition-colors"
            data-testid="cta-get-started"
          >
            Get Started Free
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
