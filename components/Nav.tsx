"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/health", label: "Health" },
  { href: "/funny", label: "Funny" },
  { href: "/gear", label: "Gear" },
  { href: "/community", label: "Community" },
  { href: "/tracker", label: "Log Your Log" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-2xl">💩</span>
          <span className="gradient-text">pooping.com</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "bg-amber-500/20 text-amber-400"
                  : "text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/adults"
            className="ml-2 px-3 py-1.5 rounded-lg text-sm font-medium border border-red-500/40 text-red-400 hover:bg-red-500/10 transition-colors"
          >
            18+
          </Link>
        </div>

        {/* Mobile: just show logo + 18+ */}
        <Link
          href="/adults"
          className="md:hidden px-3 py-1 rounded-lg text-sm font-medium border border-red-500/40 text-red-400"
        >
          18+
        </Link>
      </div>
    </nav>
  );
}
