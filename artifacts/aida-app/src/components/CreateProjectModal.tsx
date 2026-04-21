import { useState } from "react";
import { X } from "lucide-react";
import { useBrand } from "@/context/BrandContext";

const CHANNEL_OPTIONS = ["Social", "Email", "Website", "Ads"];

interface Props { brandId: string; onClose: () => void; }

export default function CreateProjectModal({ brandId, onClose }: Props) {
  const { createProject } = useBrand();

  const [name, setName] = useState("");
  const [objective, setObjective] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [channels, setChannels] = useState<string[]>([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const toggleChannel = (ch: string) =>
    setChannels((prev) => prev.includes(ch) ? prev.filter((c) => c !== ch) : [...prev, ch]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Project name is required.";
    return errs;
  };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    setTimeout(() => {
      createProject({ brandId, name: name.trim(), objective, targetAudience, channels, startDate, endDate });
      setSaving(false);
      onClose();
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#F5F6FA]">
          <div>
            <h2 className="text-base font-bold text-[#111827]">Create New Project</h2>
            <p className="text-xs text-[#6B7280] mt-0.5">Define a project inside your brand workspace.</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg text-[#9CA3AF] hover:bg-[#F5F6FA] hover:text-[#374151] transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-4 max-h-[70vh]">
          <div>
            <label className="text-xs font-semibold text-[#374151] block mb-1.5">Project Name <span className="text-red-400">*</span></label>
            <input
              value={name} onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: "" })); }}
              placeholder="e.g. Q3 Product Launch"
              className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] placeholder:text-[#C4C9D4] focus:outline-none focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF]/20 transition-all"
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="text-xs font-semibold text-[#374151] block mb-1.5">Project Objective</label>
            <textarea
              value={objective} onChange={(e) => setObjective(e.target.value)}
              placeholder="e.g. Launch new AI product to enterprise market."
              rows={3}
              className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] placeholder:text-[#C4C9D4] focus:outline-none focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF]/20 transition-all resize-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#374151] block mb-1.5">Target Audience</label>
            <input
              value={targetAudience} onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="e.g. Enterprise Marketing Teams"
              className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] placeholder:text-[#C4C9D4] focus:outline-none focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF]/20 transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#374151] block mb-2">Channels</label>
            <div className="flex flex-wrap gap-2">
              {CHANNEL_OPTIONS.map((ch) => {
                const active = channels.includes(ch);
                return (
                  <button
                    key={ch} type="button" onClick={() => toggleChannel(ch)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full border transition-all"
                    style={active ? { background: "#EEE9FF", color: "#6B4EFF", borderColor: "rgba(107,78,255,0.3)" } : { background: "#F5F6FA", color: "#6B7280", borderColor: "#E2E4EA" }}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-[#374151] block mb-1.5">Start Date</label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)}
                className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#6B4EFF] transition-all" />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#374151] block mb-1.5">End Date</label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)}
                className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#6B4EFF] transition-all" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#F5F6FA]">
          <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-[#6B7280] hover:text-[#374151] transition-colors rounded-xl hover:bg-[#F5F6FA]">
            Cancel
          </button>
          <button
            onClick={handleSave} disabled={saving}
            className="flex items-center gap-2 bg-[#6B4EFF] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#5a3de8] transition-all disabled:opacity-60 hover:shadow-[0_4px_14px_rgba(107,78,255,.4)]"
          >
            {saving ? (
              <span className="flex items-center gap-2"><span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Creating...</span>
            ) : "Create Project"}
          </button>
        </div>
      </div>
    </div>
  );
}
