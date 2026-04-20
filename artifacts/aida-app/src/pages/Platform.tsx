import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { Video, Image, FileText, Mail, Search, MousePointer, Users, Globe, Bookmark, BarChart3, Target, Zap, TrendingUp } from "lucide-react";

const contentTypes = [
  { icon: Video, name: "Video", desc: "Engaging video scripts and storyboards for any channel." },
  { icon: Image, name: "Social Media Images", desc: "On-brand visuals for LinkedIn, Instagram, and more." },
  { icon: FileText, name: "Blog Posts", desc: "Long-form content that ranks and resonates." },
  { icon: Mail, name: "Email Sequences", desc: "Nurture sequences that convert prospects to buyers." },
  { icon: Search, name: "Search Ads", desc: "High-converting ad copy for Google and Bing." },
  { icon: MousePointer, name: "Landing Page Copy", desc: "Persuasive copy that drives conversions." },
  { icon: Users, name: "Account-Based Content", desc: "Personalised assets for your top accounts." },
  { icon: Globe, name: "SEO Content", desc: "Keyword-optimised content that drives organic traffic." },
  { icon: Bookmark, name: "Brochures", desc: "Professional 2-page brochures for any audience." },
  { icon: BarChart3, name: "Analytics Reports", desc: "Clear reports showing what worked and why." },
];

export default function Platform() {
  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <Navbar />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-[#111827] leading-tight max-w-3xl mx-auto">
          One AI Platform. Three Steps. Ten+ Content Types.
        </h1>
        <p className="mt-5 text-lg text-[#6B7280] max-w-2xl mx-auto">
          AIDA AI turns a single Campaign Brief into a full suite of ready-to-use marketing assets.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          {[
            { stat: "60%+", label: "Better ROI visibility" },
            { stat: "3x", label: "Faster content creation" },
            { stat: "10+", label: "Output formats" },
          ].map((item) => (
            <div key={item.stat} className="bg-white border border-[#E2E4EA] rounded-lg px-6 py-4 shadow-sm text-center min-w-[140px]">
              <div className="text-2xl font-bold text-[#6B4EFF]">{item.stat}</div>
              <div className="text-xs text-[#6B7280] mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Three Framework Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Target,
              title: "Plan",
              desc: "Define your campaign goal, audience, and message. AIDA AI helps you think it through before you create anything.",
            },
            {
              icon: Zap,
              title: "Generate",
              desc: "AIDA AI creates content across every channel you need — images, emails, ads, social posts, brochures, and more.",
            },
            {
              icon: TrendingUp,
              title: "Measure",
              desc: "Track which content performed, see what drove results, and improve your next campaign.",
            },
          ].map((item) => (
            <div key={item.title} className="bg-white border border-[#E2E4EA] rounded-lg p-8 shadow-sm">
              <div className="w-10 h-10 bg-[#EEE9FF] rounded-lg flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5 text-[#6B4EFF]" />
              </div>
              <h3 className="text-xl font-bold text-[#111827] mb-2">{item.title}</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Content Types Grid */}
      <section className="bg-white border-y border-[#E2E4EA] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-[#111827]">10+ Content Types, All From One Brief</h2>
            <p className="text-[#6B7280] mt-2 text-sm">Every format your marketing team needs, generated in seconds.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {contentTypes.map((type) => (
              <div key={type.name} className="bg-[#F5F6FA] border border-[#E2E4EA] rounded-lg p-4 hover:border-[#6B4EFF] hover:shadow-sm transition-all">
                <div className="w-8 h-8 bg-[#EEE9FF] rounded-lg flex items-center justify-center mb-3">
                  <type.icon className="w-4 h-4 text-[#6B4EFF]" />
                </div>
                <div className="text-sm font-semibold text-[#111827] mb-1">{type.name}</div>
                <div className="text-xs text-[#6B7280] leading-relaxed">{type.desc}</div>
                <div className="mt-2 inline-block text-xs font-semibold text-[#6B4EFF] bg-[#EEE9FF] px-2 py-0.5 rounded">AI-Generated</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#6B4EFF] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">See it in action</h2>
          <p className="text-[#EEE9FF] mt-3">Book a free 2-week Marketing Assessment with our team.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup" className="bg-white text-[#6B4EFF] font-semibold px-6 py-3 rounded-lg hover:bg-[#F5F6FA] transition-colors">
              Book Assessment
            </Link>
            <Link href="/resources" className="border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors">
              View Resources
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
