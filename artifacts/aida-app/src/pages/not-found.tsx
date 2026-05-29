import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F6FA]">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-[#1A7340]">404</h1>
        <h2 className="text-2xl font-semibold text-[#111827] mt-4">Page not found</h2>
        <p className="text-[#6B7280] mt-2">The page you're looking for doesn't exist.</p>
        <Link href="/" className="mt-6 inline-block bg-[#1A7340] text-white px-6 py-3 rounded-lg hover:bg-[#155E35] transition-colors">
          Back to home
        </Link>
      </div>
    </div>
  );
}
