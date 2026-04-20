import { Plus, Bookmark, Image, FileText, Zap, Copy } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

const brandLogos = [
  { name: "Primary Logo", format: "SVG + PNG", color: "bg-violet-50" },
  { name: "Dark Logo", format: "SVG + PNG", color: "bg-gray-50" },
  { name: "Icon Only", format: "SVG + PNG", color: "bg-sky-50" },
];

const templates = [
  { name: "Product Launch Brief", type: "Campaign Template", icon: Rocket },
  { name: "Webinar Promo Brief", type: "Campaign Template", icon: Zap },
  { name: "LinkedIn Banner", type: "Image Template", icon: Image },
  { name: "2-Page Brochure", type: "Brochure Template", icon: Bookmark },
  { name: "Welcome Email", type: "Email Template", icon: FileText },
];

const savedPrompts = [
  { title: "Enterprise B2B social post", prompt: "Create a professional LinkedIn post targeting marketing directors at enterprise companies..." },
  { title: "Webinar registration email", prompt: "Write a compelling email inviting marketing managers to register for a 45-minute AI webinar..." },
  { title: "Product feature announcement", prompt: "Generate a product update post highlighting our new AI-powered content generation feature..." },
];

function Rocket(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}

export default function LibraryPage() {
  return (
    <DashboardLayout title="Content Library">
      <div className="px-6 lg:px-8 py-6 space-y-8">
        {/* Brand Logos */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-[#111827]">Brand Logos</h2>
              <p className="text-xs text-[#6B7280] mt-0.5">Your approved brand assets.</p>
            </div>
            <button className="flex items-center gap-1.5 text-xs text-[#6B4EFF] font-semibold hover:underline" data-testid="button-upload-logo">
              <Plus className="w-3.5 h-3.5" />Upload
            </button>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            {brandLogos.map((logo) => (
              <div key={logo.name} className={`${logo.color} border border-[#E2E4EA] rounded-xl p-4 flex flex-col items-center gap-2 hover:shadow-sm transition-all`}>
                <div className="w-10 h-10 bg-white/80 rounded-lg flex items-center justify-center">
                  <Image className="w-5 h-5 text-[#9CA3AF]" />
                </div>
                <span className="text-xs font-semibold text-[#374151] text-center leading-tight">{logo.name}</span>
                <span className="text-xs text-[#9CA3AF]">{logo.format}</span>
              </div>
            ))}
            <button
              className="border-2 border-dashed border-[#E2E4EA] rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-[#6B4EFF]/40 hover:bg-[#EEE9FF]/30 transition-all"
              data-testid="button-add-logo"
            >
              <Plus className="w-5 h-5 text-[#9CA3AF]" />
              <span className="text-xs text-[#9CA3AF]">Add Logo</span>
            </button>
          </div>
        </section>

        {/* Templates */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-[#111827]">Templates</h2>
              <p className="text-xs text-[#6B7280] mt-0.5">Reusable starting points for campaigns.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {templates.map((t, idx) => (
              <div key={idx} className="bg-white border border-[#E2E4EA] rounded-xl p-4 flex items-center gap-3 hover:shadow-sm hover:border-[#6B4EFF]/30 transition-all cursor-pointer group">
                <div className="w-9 h-9 bg-[#EEE9FF] rounded-lg flex items-center justify-center flex-shrink-0">
                  <t.icon className="w-4 h-4 text-[#6B4EFF]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#111827] leading-tight">{t.name}</p>
                  <p className="text-xs text-[#9CA3AF]">{t.type}</p>
                </div>
                <button className="text-xs text-[#6B4EFF] font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Use →
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Saved Prompts */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-[#111827]">Saved Prompts</h2>
              <p className="text-xs text-[#6B7280] mt-0.5">Your favourite Campaign Brief starters.</p>
            </div>
            <button className="flex items-center gap-1.5 text-xs text-[#6B4EFF] font-semibold hover:underline" data-testid="button-save-prompt">
              <Plus className="w-3.5 h-3.5" />Save Prompt
            </button>
          </div>
          <div className="space-y-3">
            {savedPrompts.map((p, idx) => (
              <div key={idx} className="bg-white border border-[#E2E4EA] rounded-xl p-4 hover:shadow-sm hover:border-[#6B4EFF]/30 transition-all group">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#111827] mb-1">{p.title}</p>
                    <p className="text-xs text-[#6B7280] leading-relaxed line-clamp-2">{p.prompt}</p>
                  </div>
                  <button
                    className="w-7 h-7 bg-[#F5F6FA] border border-[#E2E4EA] rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-[#EEE9FF]"
                    data-testid={`copy-prompt-${idx}`}
                  >
                    <Copy className="w-3.5 h-3.5 text-[#6B4EFF]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
