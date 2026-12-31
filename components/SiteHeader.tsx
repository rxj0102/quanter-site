"use client";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/#research", label: "Studies", match: "/research" },
  { href: "/competitions", label: "Competitions", match: "/competitions" },
  { href: "/live", label: "Live", match: "/live" },
  { href: "/code", label: "Code", match: "/code" },
  { href: "/method", label: "Method", match: "/method" },
  { href: "/#about", label: "About", match: "" },
];

export default function SiteHeader() {
  const path = usePathname();
  return (
    <header className="head">
      <a href="/" className="brand">
        Quanter <span>Research by Raj Jadhav</span>
      </a>
      <nav aria-label="Main">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} aria-current={l.match && path.startsWith(l.match) ? "page" : undefined}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
