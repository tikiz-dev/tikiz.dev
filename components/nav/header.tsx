"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/nav/theme-toggle";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";
import { NEXUS_PROFILE } from "@/lib/mods";

const NAV = [
  { label: "PC Store Together", href: "/#pc-store-together" },
  { label: "TCG Card Shop", href: "/#tcg-card-shop-simulator" },
  { label: "Schedule I", href: "/#schedule-i" },
  { label: "Bug reports", href: "/berichte" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      lang="en"
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[backdrop-filter,background-color,border-color] duration-300",
        scrolled
          ? "backdrop-blur-xl bg-[color:var(--color-surface)]/75 border-b border-white/5"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="container-tx flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
          aria-label="Tikiz · Home"
        >
          <Logo className="h-7 w-auto" />
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-sm text-[color:var(--color-text-muted)] transition-colors hover:text-[color:var(--color-text)] hover:bg-white/5"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <ButtonLink
            href={NEXUS_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
            variant="primary"
            withArrow
          >
            Nexus
          </ButtonLink>
        </div>
      </div>
    </motion.header>
  );
}
