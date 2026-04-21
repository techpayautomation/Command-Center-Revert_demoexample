import { useState, useRef } from "react";
import { useUser, getInitials } from "@/context/UserContext";
import { useBrand } from "@/context/BrandContext";
import DashboardLayout from "@/components/DashboardLayout";
import EditBrandModal from "@/components/EditBrandModal";
import { Upload, Save, Building2, Pencil, ExternalLink, User, Palette } from "lucide-react";
import type { Brand } from "@/context/BrandContext";

type Section = "profile" | "brands";

export default function SettingsPage() {
  const { user, setUser } = useUser();
  const { brands } = useBrand();
  const [section, setSection] = useState<Section>("profile");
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
      <div className="px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-[#111827]">Settings</h2>
          <p className="text-sm text-[#6B7280] mt-0.5">Manage your account, brands, and preferences.</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white border border-[#E2E4EA] rounded-xl p-0.5 mb-6 max-w-xs shadow-sm">
          {([
            { id: "profile" as Section, label: "Account", icon: User },
            { id: "brands"  as Section, label: "Brand Management", icon: Building2 },
          ] as { id: Section; label: string; icon: React.FC<{ className?: string }> }[]).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setSection(id)}
              className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-lg transition-all"
              style={section === id
                ? { background: "linear-gradient(135deg,#6B4EFF,#9B7DFF)", color: "#fff", boxShadow: "0 2px 8px rgba(107,78,255,0.25)" }
                : { color: "#9CA3AF" }}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {section === "profile" ? (
          <ProfileSection
            name={name} setName={setName}
            email={email} setEmail={setEmail}
            org={org} setOrg={setOrg}
            saved={saved} onSave={handleSave}
          />
        ) : (
          <BrandManagementSection brands={brands} />
        )}
      </div>
    </DashboardLayout>
  );
}

function ProfileSection({ name, setName, email, setEmail, org, setOrg, saved, onSave }: {
  name: string; setName: (v: string) => void;
  email: string; setEmail: (v: string) => void;
  org: string; setOrg: (v: string) => void;
  saved: boolean; onSave: () => void;
}) {
  return (
    <div className="max-w-lg space-y-5">
      <section className="bg-white border border-[#E2E4EA] rounded-2xl p-6 shadow-sm">
        <h3 className="text-sm font-bold text-[#111827] mb-5">Profile</h3>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 bg-[#EEE9FF] rounded-full flex items-center justify-center">
            <span className="text-lg font-bold text-[#6B4EFF]">{getInitials(name)}</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#111827]">{name || "Your Name"}</p>
            <p className="text-xs text-[#9CA3AF]">Avatar based on your initials</p>
          </div>
        </div>

        <div className="space-y-4">
          <Field label="Full Name" value={name} onChange={setName} placeholder="Your full name" testId="input-settings-name" />
          <Field label="Email" value={email} onChange={setEmail} placeholder="your@email.com" type="email" testId="input-settings-email" />
          <Field label="Organisation" value={org} onChange={setOrg} placeholder="Your company" testId="input-settings-org" />
        </div>
      </section>

      <button
        onClick={onSave}
        className={`flex items-center gap-2 font-semibold px-6 py-2.5 rounded-xl transition-all ${
          saved ? "bg-emerald-500 text-white" : "bg-[#6B4EFF] text-white hover:bg-[#5a3de8] hover:shadow-md"
        }`}
        data-testid="button-save-settings"
      >
        <Save className="w-4 h-4" />
        {saved ? "Saved!" : "Save Changes"}
      </button>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = "text", testId }: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder: string; type?: string; testId?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-[#374151] mb-1.5">{label}</label>
      <input
        type={type} value={value} onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder} data-testid={testId}
        className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] outline-none focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF]/20 transition-all"
      />
    </div>
  );
}

function BrandManagementSection({ brands }: { brands: Brand[] }) {
  const [editBrand, setEditBrand] = useState<Brand | null>(null);
  const { getBrandProjects } = useBrand();

  if (brands.length === 0) {
    return (
      <div className="max-w-lg">
        <div className="bg-white border border-[#E2E4EA] rounded-2xl p-8 text-center shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-[#EEE9FF] flex items-center justify-center mx-auto mb-4">
            <Building2 className="w-6 h-6 text-[#6B4EFF]" />
          </div>
          <h3 className="text-sm font-bold text-[#111827] mb-1">No brands yet</h3>
          <p className="text-xs text-[#6B7280]">Create a brand from the Command Center to manage it here.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {editBrand && <EditBrandModal brand={editBrand} onClose={() => setEditBrand(null)} />}

      <div className="max-w-2xl space-y-3">
        <p className="text-xs text-[#6B7280] mb-4">Edit brand details, update logos, and manage colors for each brand workspace.</p>

        {brands.map((brand) => {
          const projectCount = getBrandProjects(brand.id).length;
          return (
            <div key={brand.id} className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm hover:border-[#6B4EFF]/20 transition-all">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  {brand.logo ? (
                    <img src={brand.logo} alt={brand.name} className="w-12 h-12 object-contain rounded-xl border border-[#E2E4EA] flex-shrink-0" />
                  ) : (
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: brand.brandColor + "22" }}>
                      <Building2 className="w-5 h-5" style={{ color: brand.brandColor }} />
                    </div>
                  )}

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-bold text-[#111827]">{brand.name}</p>
                      {brand.industry && (
                        <span className="text-[10px] font-semibold text-[#6B4EFF] bg-[#EEE9FF] border border-[#6B4EFF]/20 px-2 py-0.5 rounded-full">{brand.industry}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-xs text-[#9CA3AF]">
                      {brand.websiteUrl && (
                        <a href={brand.websiteUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-[#6B4EFF] hover:underline">
                          <ExternalLink className="w-3 h-3" />
                          Website
                        </a>
                      )}
                      <span>{projectCount} {projectCount === 1 ? "project" : "projects"}</span>
                    </div>

                    {/* Color swatches */}
                    <div className="flex items-center gap-1.5 mt-2">
                      <Palette className="w-3 h-3 text-[#C4C9D4]" />
                      <div className="w-4 h-4 rounded-full border-2 border-white shadow" style={{ backgroundColor: brand.brandColor }} title="Primary" />
                      {brand.secondaryColor && (
                        <div className="w-4 h-4 rounded-full border-2 border-white shadow" style={{ backgroundColor: brand.secondaryColor }} title="Secondary" />
                      )}
                      <span className="text-[10px] font-mono text-[#9CA3AF]">{brand.brandColor}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setEditBrand(brand)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#6B4EFF] border border-[#6B4EFF]/20 bg-[#EEE9FF] px-3 py-2 rounded-xl hover:bg-[#6B4EFF] hover:text-white transition-all flex-shrink-0"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
