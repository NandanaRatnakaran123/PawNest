"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { navLinks, site } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface/85 backdrop-blur">
      <div aria-hidden="true" className="h-1.5 bg-linear-to-r from-brand via-[#f6a623] to-teal" />
      <Container className="flex flex-wrap items-center justify-between gap-3 py-4">
        <Link href="/" onClick={close} className="text-xl font-bold text-brand">
          🐾 {site.name}
        </Link>
        <button
          type="button"
          className="rounded-md border border-line px-3 py-1 text-sm sm:hidden"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
        <nav
          id="main-nav"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} w-full flex-col gap-2 sm:flex sm:w-auto sm:flex-row sm:items-center`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`rounded-full px-3 py-1.5 transition-colors ${isActive(link.href) ? "bg-brand-soft font-semibold text-brand" : "hover:bg-sun-soft hover:text-brand"}`}
            >
              {link.label}
            </Link>
          ))}
          <ButtonLink href="/booking" onClick={close}>
            Book now
          </ButtonLink>
        </nav>
      </Container>
    </header>
  );
}
