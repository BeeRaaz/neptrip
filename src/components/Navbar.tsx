"use client";

import Link from "next/link";
import { useState } from "react";

import { Menu, X } from "lucide-react";
import { Container } from "./Container";

const navLinks = [
  { label: "Destinations", href: "/destinations" },
  { label: "Plan My Trip", href: "/plan" },
  { label: "Best Season", href: "/seasons" },
  { label: "Cost Guide", href: "/cost" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur py-5">
      <Container>
        <div className="flex w-full items-center justify-between">
          <Link href="/" className="font-heading text-2xl text-foreground">
            NepTrip
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex rounded-md border border-border p-2 text-foreground md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {open && (
        <nav className="absolute top-full left-0 w-full border-t border-border bg-background px-4 py-3 md:hidden">
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
