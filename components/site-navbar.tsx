"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { createPortal } from "react-dom";

const NAV_ITEMS: Array<{ href: string; label: string }> = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function SiteNavbar() {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const mobileMenuId = "mobile-menu";
  const [mounted, setMounted] = React.useState(false);

  const closeMenu = React.useCallback(() => setOpen(false), []);
  const toggleMenu = React.useCallback(() => setOpen((v) => !v), []);

  React.useEffect(() => {
    // Close the menu when navigating to a different route.
    setOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, closeMenu]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight"
          onClick={closeMenu}
        >
          School
        </Link>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/90 transition-colors hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-foreground/90 transition-colors hover:bg-muted md:hidden"
          onClick={toggleMenu}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={mobileMenuId}
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {mounted
        ? createPortal(
            <>
              {open ? (
                <div
                  className="fixed inset-0 z-[60] bg-black/40 md:hidden"
                  onClick={closeMenu}
                  aria-hidden="true"
                />
              ) : null}

              <div
                id={mobileMenuId}
                className={[
                  "fixed right-0 top-0 bottom-0 z-[70] w-72 max-w-[85vw] md:hidden",
                  "transition-transform duration-200 ease-out will-change-transform",
                  open
                    ? "translate-x-0 pointer-events-auto"
                    : "translate-x-full pointer-events-none",
                ].join(" ")}
              >
                <div className="flex h-full flex-col border-l border-border/60 bg-background/95 shadow-lg backdrop-blur">
                  <div className="flex h-16 items-center justify-between gap-3 border-b border-border/60 px-4">
                    <Link
                      href="/"
                      className="text-base font-semibold tracking-tight"
                      onClick={closeMenu}
                    >
                      School
                    </Link>
                    <button
                      type="button"
                      className="inline-flex items-center justify-center rounded-lg p-2 text-foreground/90 transition-colors hover:bg-muted"
                      onClick={closeMenu}
                      aria-label="Close menu"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>

                  <nav
                    className="flex flex-col gap-1 overflow-y-auto p-3"
                    aria-label="Mobile"
                  >
                    {NAV_ITEMS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeMenu}
                        className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/90 transition-colors hover:bg-muted hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                </div>
              </div>
            </>,
            document.body
          )
        : null}
    </header>
  );
}

