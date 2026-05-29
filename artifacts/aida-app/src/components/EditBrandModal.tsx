import { useState, useRef } from "react";
import { X, Upload, Building2, ChevronDown } from "lucide-react";
import { useBrand, Brand } from "@/context/BrandContext";

const INDUSTRIES = ["Technology", "Healthcare", "Finance", "Retail", "Manufacturing", "Education", "Other"];

interface Props { brand: Brand; onClose: () => void; }

export default function EditBrandModal({ brand, onClose }: Props) {
  const { updateBrand } = useBrand();
  const fileRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(brand.name);
  const [logo, setLogo] = useState<string | null>(brand.logo);
  const [industry, setIndustry] = useState(brand.industry);
  const [description, setDescription] = useState(brand.description);
  const [brandColor, setBrandColor] = useState(brand.brandColor);
  const [secondaryColor, setSecondaryColor] = useState(brand.secondaryColor ?? "#111827");
  const [websiteUrl, setWebsiteUrl] = useState(brand.websiteUrl);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const handleLogo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setLogo(reader.result as string);
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Brand name is required.";
    return errs;
  };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    setTimeout(() => {
      updateBrand(brand.id, { name: name.trim(), logo, industry, description, brandColor, secondaryColor, websiteUrl });
      setSaving(false);
      onClose();
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#F5F6FA]">
          <div>
            <h2 className="text-base font-bold text-[#111827]">Edit Brand</h2>
            <p className="text-xs text-[#6B7280] mt-0.5">Update brand details, logo, and colors.</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg text-[#9CA3AF] hover:bg-[#F5F6FA] hover:text-[#374151] transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-4 max-h-[70vh]">
          {/* Brand Name */}
          <div>
            <label className="text-xs font-semibold text-[#374151] block mb-1.5">Brand Name <span className="text-red-400">*</span></label>
            <input
              value={name} onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: "" })); }}
              className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] placeholder:text-[#C4C9D4] focus:outline-none focus:border-[#1A7340] focus:ring-1 focus:ring-[#1A7340]/20 transition-all"
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>

          {/* Logo */}
          <div>
            <label className="text-xs font-semibold text-[#374151] block mb-1.5">Brand Logo</label>
            <div
              onClick={() => fileRef.current?.click()}
              className="border-2 border-dashed border-[#E2E4EA] rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:border-[#1A7340]/40 hover:bg-[#E8F5EE]/10 transition-all"
            >
              {logo ? (
                <img src={logo} alt="logo" className="w-14 h-14 object-contain rounded-lg border border-[#E2E4EA]" />
              ) : (
                <div className="w-14 h-14 bg-[#F5F6FA] rounded-lg flex items-center justify-center border border-[#E2E4EA]">
                  <Building2 className="w-6 h-6 text-[#C4C9D4]" />
                </div>
              )}
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1A7340]">
                  <Upload className="w-3.5 h-3.5" />
                  {logo ? "Change Logo" : "Upload Logo"}
                </div>
                <p className="text-xs text-[#9CA3AF] mt-0.5">PNG, JPG, SVG — updates Brand Library</p>
              </div>
            </div>
            <input ref={fileRef} type="file" accept=".png,.jpg,.jpeg,.svg" className="hidden" onChange={handleLogo} />
          </div>

          {/* Industry */}
          <div>
            <label className="text-xs font-semibold text-[#374151] block mb-1.5">Industry</label>
            <div className="relative">
              <select
                value={industry} onChange={(e) => setIndustry(e.target.value)}
                className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] appearance-none bg-white focus:outline-none focus:border-[#1A7340] transition-all"
              >
                <option value="">Select industry</option>
                {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-xs font-semibold text-[#374151] block mb-1.5">Brand Description</label>
            <textarea
              value={description} onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] placeholder:text-[#C4C9D4] focus:outline-none focus:border-[#1A7340] transition-all resize-none"
            />
          </div>

          {/* Colors */}
          <div>
            <label className="text-xs font-semibold text-[#374151] block mb-2">Brand Colors</label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] text-[#9CA3AF] mb-1.5">Primary Color</p>
                <div className="flex items-center gap-3 border border-[#E2E4EA] rounded-xl px-3 py-2">
                  <input type="color" value={brandColor} onChange={(e) => setBrandColor(e.target.value)}
                    className="w-7 h-7 rounded-lg cursor-pointer border-none bg-transparent" />
                  <span className="text-xs font-mono text-[#374151]">{brandColor}</span>
                </div>
              </div>
              <div>
                <p className="text-[10px] text-[#9CA3AF] mb-1.5">Secondary Color</p>
                <div className="flex items-center gap-3 border border-[#E2E4EA] rounded-xl px-3 py-2">
                  <input type="color" value={secondaryColor} onChange={(e) => setSecondaryColor(e.target.value)}
                    className="w-7 h-7 rounded-lg cursor-pointer border-none bg-transparent" />
                  <span className="text-xs font-mono text-[#374151]">{secondaryColor}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Website */}
          <div>
            <label className="text-xs font-semibold text-[#374151] block mb-1.5">Website URL</label>
            <input
              value={websiteUrl} onChange={(e) => setWebsiteUrl(e.target.value)}
              placeholder="https://brand.com"
              className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] placeholder:text-[#C4C9D4] focus:outline-none focus:border-[#1A7340] transition-all"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#F5F6FA]">
          <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-[#6B7280] hover:text-[#374151] transition-colors rounded-xl hover:bg-[#F5F6FA]">
            Cancel
          </button>
          <button
            onClick={handleSave} disabled={saving}
            className="flex items-center gap-2 bg-[#1A7340] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#155E35] transition-all disabled:opacity-60"
          >
            {saving ? (
              <span className="flex items-center gap-2"><span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving...</span>
            ) : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
