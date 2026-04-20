import { useState, useRef } from "react";
import { X, Upload, Building2, ChevronDown } from "lucide-react";
import { useProject } from "@/context/ProjectContext";

const INDUSTRIES = ["Technology", "Healthcare", "Finance", "Retail", "Manufacturing", "Other"];

type Props = { onClose: () => void };

export default function CreateProjectModal({ onClose }: Props) {
  const { createProject } = useProject();
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    companyName: "",
    name: "",
    logo: null as string | null,
    industry: "",
    description: "",
    targetAudience: "",
    brandColor: "#6B4EFF",
  });
  const [errors, setErrors] = useState({ companyName: false, name: false, industry: false });

  const set = (k: keyof typeof form, v: string | null) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleLogo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => set("logo", ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    const newErrors = {
      companyName: !form.companyName.trim(),
      name: !form.name.trim(),
      industry: !form.industry,
    };
    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;

    createProject({
      companyName: form.companyName.trim(),
      name: form.name.trim(),
      logo: form.logo,
      industry: form.industry,
      description: form.description.trim(),
      targetAudience: form.targetAudience.trim(),
      brandColor: form.brandColor,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(17,24,39,0.45)", backdropFilter: "blur(4px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto aida-fade-slide"
        style={{ boxShadow: "0 24px 64px rgba(107,78,255,0.18), 0 4px 16px rgba(0,0,0,0.08)" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E2E4EA]">
          <div>
            <h2 className="text-base font-bold text-[#111827]">Create New Project</h2>
            <p className="text-xs text-[#6B7280] mt-0.5">Set up your project workspace before generating assets.</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#9CA3AF] hover:bg-[#F5F6FA] hover:text-[#374151] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4">
          {/* Company Name */}
          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1.5">
              Company Name <span className="text-red-400">*</span>
            </label>
            <input
              value={form.companyName}
              onChange={(e) => set("companyName", e.target.value)}
              placeholder="Enter company name"
              className={`w-full border rounded-xl px-3 py-2.5 text-sm text-[#111827] outline-none transition-colors ${errors.companyName ? "border-red-300 bg-red-50" : "border-[#E2E4EA] focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF]"}`}
              data-testid="input-company-name"
            />
            {errors.companyName && <p className="text-xs text-red-400 mt-1">Company name is required.</p>}
          </div>

          {/* Project Name */}
          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1.5">
              Project Name <span className="text-red-400">*</span>
            </label>
            <input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="e.g. Q3 Product Launch"
              className={`w-full border rounded-xl px-3 py-2.5 text-sm text-[#111827] outline-none transition-colors ${errors.name ? "border-red-300 bg-red-50" : "border-[#E2E4EA] focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF]"}`}
              data-testid="input-project-name"
            />
            {errors.name && <p className="text-xs text-red-400 mt-1">Project name is required.</p>}
          </div>

          {/* Logo Upload */}
          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1.5">Company Logo</label>
            <div
              className="border-2 border-dashed border-[#E2E4EA] rounded-xl p-4 flex items-center gap-4 hover:border-[#6B4EFF]/40 hover:bg-[#EEE9FF]/20 transition-all cursor-pointer"
              onClick={() => fileRef.current?.click()}
            >
              {form.logo ? (
                <img src={form.logo} alt="Logo preview" className="w-12 h-12 object-contain rounded-lg border border-[#E2E4EA]" />
              ) : (
                <div className="w-12 h-12 bg-[#EEE9FF] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-5 h-5 text-[#6B4EFF]" />
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-[#374151]">
                  {form.logo ? "Logo uploaded" : "Upload logo"}
                </p>
                <p className="text-xs text-[#9CA3AF]">PNG or JPG · max 2MB</p>
              </div>
              <Upload className="w-4 h-4 text-[#9CA3AF] ml-auto" />
            </div>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleLogo} data-testid="input-logo-upload" />
          </div>

          {/* Industry */}
          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1.5">
              Industry <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <select
                value={form.industry}
                onChange={(e) => set("industry", e.target.value)}
                className={`w-full border rounded-xl px-3 py-2.5 text-sm outline-none appearance-none transition-colors bg-white ${errors.industry ? "border-red-300 bg-red-50 text-red-400" : `border-[#E2E4EA] focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF] ${!form.industry ? "text-[#9CA3AF]" : "text-[#111827]"}`}`}
                data-testid="select-industry"
              >
                <option value="">Select industry</option>
                {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
            </div>
            {errors.industry && <p className="text-xs text-red-400 mt-1">Please select an industry.</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1.5">Company Description</label>
            <textarea
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="e.g. AI-driven cybersecurity platform for enterprise teams."
              rows={2}
              className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] outline-none focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF] transition-colors resize-none"
              data-testid="input-description"
            />
          </div>

          {/* Target Audience */}
          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1.5">Target Audience</label>
            <input
              value={form.targetAudience}
              onChange={(e) => set("targetAudience", e.target.value)}
              placeholder="e.g. Enterprise IT Teams"
              className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] outline-none focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF] transition-colors"
              data-testid="input-target-audience"
            />
          </div>

          {/* Brand Color */}
          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1.5">Brand Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={form.brandColor}
                onChange={(e) => set("brandColor", e.target.value)}
                className="w-10 h-10 rounded-lg border border-[#E2E4EA] cursor-pointer p-0.5"
                data-testid="input-brand-color"
              />
              <span className="text-sm font-mono text-[#374151] font-medium">{form.brandColor}</span>
              <span className="text-xs text-[#9CA3AF]">Your primary brand colour</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#F5F6FA] flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-[#374151] border border-[#E2E4EA] hover:bg-[#F5F6FA] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-5 py-2 rounded-xl text-sm font-semibold bg-[#6B4EFF] text-white hover:bg-[#5a3de8] transition-all duration-150 hover:shadow-[0_4px_14px_rgba(107,78,255,0.4)]"
            data-testid="button-create-project-submit"
          >
            Create Project
          </button>
        </div>
      </div>
    </div>
  );
}
