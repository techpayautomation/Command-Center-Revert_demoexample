import { useUser } from "@/context/UserContext";
import DashboardLayout from "@/components/DashboardLayout";
import { getInitials } from "@/context/UserContext";
import { Upload, Save } from "lucide-react";
import { useState } from "react";

const brandColors = [
  { name: "Primary", hex: "#6B4EFF" },
  { name: "Secondary", hex: "#111827" },
  { name: "Accent", hex: "#EEE9FF" },
];

export default function SettingsPage() {
  const { user, setUser } = useUser();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [org, setOrg] = useState(user?.org ?? "");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setUser({ name, email, org });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <DashboardLayout title="Settings">
      <div className="px-6 lg:px-8 py-6 max-w-2xl space-y-7">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">Account Settings</h2>
          <p className="text-sm text-[#6B7280] mt-0.5">Manage your profile and brand preferences.</p>
        </div>

        {/* Profile */}
        <section className="bg-white border border-[#E2E4EA] rounded-xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-[#111827] mb-5">Profile</h3>

          {/* Avatar */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-[#EEE9FF] rounded-full flex items-center justify-center">
              <span className="text-lg font-bold text-[#6B4EFF]">{getInitials(name)}</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#111827]">{name || "Your Name"}</p>
              <p className="text-xs text-[#6B7280]">Avatar based on your initials</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">Full Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full border border-[#E2E4EA] rounded-lg px-3 py-2.5 text-sm text-[#111827] outline-none focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF] transition-colors"
                data-testid="input-settings-name"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                type="email"
                className="w-full border border-[#E2E4EA] rounded-lg px-3 py-2.5 text-sm text-[#111827] outline-none focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF] transition-colors"
                data-testid="input-settings-email"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">Organisation Name</label>
              <input
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                placeholder="Your company"
                className="w-full border border-[#E2E4EA] rounded-lg px-3 py-2.5 text-sm text-[#111827] outline-none focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF] transition-colors"
                data-testid="input-settings-org"
              />
            </div>
          </div>
        </section>

        {/* Brand Colors */}
        <section className="bg-white border border-[#E2E4EA] rounded-xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-[#111827] mb-4">Brand Colors</h3>
          <div className="flex gap-4">
            {brandColors.map((c) => (
              <div key={c.name} className="flex flex-col items-center gap-2">
                <div
                  className="w-10 h-10 rounded-lg border border-[#E2E4EA] cursor-pointer hover:scale-110 transition-transform"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="text-xs text-[#6B7280]">{c.name}</span>
              </div>
            ))}
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-lg border-2 border-dashed border-[#E2E4EA] flex items-center justify-center cursor-pointer hover:border-[#6B4EFF]/40 transition-colors">
                <span className="text-[#9CA3AF] text-xl leading-none">+</span>
              </div>
              <span className="text-xs text-[#9CA3AF]">Add</span>
            </div>
          </div>
        </section>

        {/* Logo Upload */}
        <section className="bg-white border border-[#E2E4EA] rounded-xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-[#111827] mb-4">Logo Upload</h3>
          <div className="border-2 border-dashed border-[#E2E4EA] rounded-xl p-8 flex flex-col items-center gap-3 hover:border-[#6B4EFF]/40 hover:bg-[#EEE9FF]/20 transition-all cursor-pointer">
            <div className="w-10 h-10 bg-[#EEE9FF] rounded-lg flex items-center justify-center">
              <Upload className="w-5 h-5 text-[#6B4EFF]" />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-[#374151]">Upload your logo</p>
              <p className="text-xs text-[#9CA3AF] mt-0.5">SVG, PNG or JPG — max 2MB</p>
            </div>
          </div>
        </section>

        {/* Save */}
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 font-semibold px-6 py-2.5 rounded-lg transition-all duration-200 ${
            saved
              ? "bg-emerald-500 text-white"
              : "bg-[#6B4EFF] text-white hover:bg-[#5a3de8] hover:shadow-md hover:scale-[1.02]"
          }`}
          data-testid="button-save-settings"
        >
          <Save className="w-4 h-4" />
          {saved ? "Saved!" : "Save Changes"}
        </button>
      </div>
    </DashboardLayout>
  );
}
