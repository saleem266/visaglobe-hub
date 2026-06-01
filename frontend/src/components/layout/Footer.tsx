import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-white">VisaGlobe Hub</p>
            <p className="mt-1 text-sm">Global Visa, Career & Travel Intelligence</p>
          </div>
          <nav className="flex gap-6 text-sm">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <Link href="/countries" className="hover:text-white">
              Countries
            </Link>
          </nav>
        </div>
        <p className="mt-8 border-t border-slate-700 pt-6 text-center text-xs text-slate-500">
          For guidance only. Always verify requirements on official government portals before applying.
        </p>
      </div>
    </footer>
  );
}
