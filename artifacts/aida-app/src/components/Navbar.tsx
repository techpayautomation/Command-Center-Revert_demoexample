import { Link, useLocation } from "wouter";
import logoPath from "/redington-logo.webp";

export default function Navbar() {
  const [location] = useLocation();

  const navLinks = [
    { href: "/platform", label: "Platform" },
    { href: "/solutions", label: "Solutions" },
    { href: "/pricing", label: "Pricing" },
    { href: "/resources", label: "Resources" },
  ];

  return (
    <header className="bg-white border-b border-[#E2E4EA] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[120px]">
          <Link href="/" className="flex items-center h-full" style={{ transition: "transform 0.2s ease", marginLeft: "20px", marginRight: "28px", paddingTop: 0, paddingBottom: 0 }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = "scale(1.02)"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = "scale(1)"}
          >
            <img src={logoPath} alt="AIDA AI" style={{ height: "100%", maxHeight: "100%", width: "auto", objectFit: "contain", filter: "contrast(1.12)" }} />
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  location === link.href
                    ? "text-[#6B4EFF] underline underline-offset-4"
                    : "text-[#374151] hover:text-[#6B4EFF]"
                }`}
                data-testid={`nav-link-${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-[#374151] hover:text-[#6B4EFF] transition-colors"
              data-testid="nav-login"
            >
              Log In
            </Link>
            <Link
              href="/signup"
              className="bg-[#6B4EFF] text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#5a3de8] transition-colors"
              data-testid="nav-get-started"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
