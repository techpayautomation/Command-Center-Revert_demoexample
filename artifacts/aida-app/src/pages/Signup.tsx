import { Link } from "wouter";
import logoPath from "/redington-logo.webp";

export default function Signup() {
  return (
    <div className="min-h-screen bg-[#F5F6FA] flex items-center justify-center p-4">
      <div className="bg-white border border-[#E2E4EA] rounded-lg shadow-sm w-full max-w-md p-8">
        <div className="text-center mb-8">
          <img src={logoPath} alt="AIDA AI" className="h-10 w-auto mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-[#111827]">Get started free</h1>
          <p className="text-sm text-[#6B7280] mt-1">Create your AIDA AI account today</p>
        </div>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#374151] mb-1.5">Full name</label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full border border-[#E2E4EA] rounded-lg px-3 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF] transition-colors"
              data-testid="input-name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#374151] mb-1.5">Work email</label>
            <input
              type="email"
              placeholder="you@company.com"
              className="w-full border border-[#E2E4EA] rounded-lg px-3 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF] transition-colors"
              data-testid="input-email"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#374151] mb-1.5">Password</label>
            <input
              type="password"
              placeholder="At least 8 characters"
              className="w-full border border-[#E2E4EA] rounded-lg px-3 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF] transition-colors"
              data-testid="input-password"
            />
          </div>
          <Link
            href="/dashboard"
            className="block w-full bg-[#6B4EFF] text-white text-sm font-semibold py-2.5 rounded-lg text-center hover:bg-[#5a3de8] transition-colors mt-2"
            data-testid="button-signup"
          >
            Create Account — Free
          </Link>
        </form>
        <p className="text-center text-sm text-[#6B7280] mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-[#6B4EFF] font-semibold hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
