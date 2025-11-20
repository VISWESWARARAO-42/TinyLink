"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const isActive = (path) =>
    pathname === path || (path !== "/" && pathname.startsWith(path));

  return (
    <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg">
          TinyLink
        </Link>
        <nav className="flex gap-3 text-sm">
          <Link
            href="/"
            className={`px-3 py-1 rounded-full ${
              isActive("/") ? "bg-slate-100 text-slate-900" : "hover:bg-slate-800"
            }`}
          >
            Dashboard
          </Link>
          <Link
            href="/healthz"
            className={`px-3 py-1 rounded-full ${
              isActive("/healthz")
                ? "bg-slate-100 text-slate-900"
                : "hover:bg-slate-800"
            }`}
          >
            Health
          </Link>
        </nav>
      </div>
    </header>
  );
}
