import Link from "next/link";
import { Building2 } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/property", label: "Tokenization" },
  { href: "/invest", label: "Invest" },
  { href: "/distributions", label: "Distribution" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/risk-compliance", label: "Risk & Compliance" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/92 backdrop-blur">
      <nav className="page-shell flex min-h-16 flex-col items-start justify-between gap-3 py-3 lg:flex-row lg:items-center">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-ink text-white">
            <Building2 size={21} aria-hidden="true" />
          </span>
          <span>
            <span className="block text-base font-black tracking-normal text-ink">Taipei EstateX</span>
            <span className="block text-xs font-medium text-harbor">RWA Tokenization POC</span>
          </span>
        </Link>

        <div className="flex w-full flex-wrap items-center gap-1 lg:w-auto">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-semibold text-graphite transition hover:bg-cloud hover:text-harbor"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
