import { Link } from "wouter";
import logoPath from "/redington-logo.webp";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#E2E4EA] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1">
            <img src={logoPath} alt="AIDA AI" className="h-8 w-auto mb-3" />
            <p className="text-sm text-[#6B7280] leading-relaxed">
              Generate campaigns, images, brochures and more — powered by AI.
            </p>
            <p className="text-xs text-[#9CA3AF] mt-4">
              aida.co.in<br />
              saji.m@aida.co.in
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#111827] mb-3">Product</h4>
            <ul className="space-y-2">
              {[["Platform", "/platform"], ["Solutions", "/solutions"], ["Pricing", "/pricing"]].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-[#6B7280] hover:text-[#6B4EFF] transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#111827] mb-3">Resources</h4>
            <ul className="space-y-2">
              {[["How-To Guides", "/resources"], ["Case Studies", "/resources"], ["Campaign Library", "/resources"]].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-[#6B7280] hover:text-[#6B4EFF] transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#111827] mb-3">Company</h4>
            <ul className="space-y-2">
              {["About", "Contact", "Privacy"].map((label) => (
                <li key={label}>
                  <span className="text-sm text-[#6B7280] cursor-pointer hover:text-[#6B4EFF] transition-colors">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-[#E2E4EA] flex items-center justify-between">
          <p className="text-xs text-[#9CA3AF]">© 2024 AIDA AI. All rights reserved.</p>
          <p className="text-xs text-[#9CA3AF]">Ai Digital Agency</p>
        </div>
      </div>
    </footer>
  );
}
