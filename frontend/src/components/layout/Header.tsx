import Link from "next/link";
import { Globe2 } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2 font-semibold text-slate-900">
          <Globe2 className="h-6 w-6 text-indigo-600" aria-hidden />
          <span>VisaGlobe Hub</span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-6">
          <Link
            href="/countries"
            className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
          >
            Countries
          </Link>
          <Link
            href="/"
            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            Search
          </Link>
        </nav>
      </div>
    </header>
  );
}
