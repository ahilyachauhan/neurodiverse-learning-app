"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/learn", label: "Learn" },
  { href: "/games", label: "Games" },
  { href: "/mentor", label: "Mentor" },
  { href: "/progress", label: "Progress" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();

  const items = useMemo(() => navItems, []);

  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/60 shadow-sm">
      <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold text-emerald-700">
          🪶 VocalNest
        </Link>
        <ul className="flex items-center gap-2 sm:gap-3">
          {items.map((item) => {
            const isActive = item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={
                    `px-3 py-2 rounded-xl text-sm sm:text-base transition-colors duration-300 ` +
                    (isActive
                      ? "bg-emerald-500 text-white"
                      : "text-emerald-700 hover:bg-emerald-100")
                  }
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}


