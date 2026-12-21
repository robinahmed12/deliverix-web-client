"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Logo } from "@/components/shared/logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/track-order", label: "Track Order" },
  { href: "/contact", label: "Contact Us" },
];

const focusStyle =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#26CFBB]";
const signInStyle =
  "h-10 items-center justify-center rounded bg-[#26CFBB] px-3.5 text-sm font-semibold whitespace-nowrap text-[#0F393B] transition-colors hover:bg-[#B4C7CA] sm:px-5";

export function MarketingNavbar() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}

function Navigation({ pathname }: { pathname: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="sticky top-0 z-40 bg-(--marketing-dark-teal) text-white"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen && menuButton.current?.offsetParent) {
          event.stopPropagation();
          setMenuOpen(false);
          menuButton.current.focus();
        }
      }}
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto_auto] items-center gap-x-2.5 px-5 sm:px-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-6 xl:px-16">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className={cn("col-start-1 row-start-1 flex min-h-(--marketing-header-height) w-fit items-center rounded", focusStyle)}
        >
          <Logo background="dark" />
        </Link>

        <Link href="/login" className={cn("col-start-2 row-start-1 inline-flex lg:hidden", signInStyle, focusStyle)}>
          Sign In
        </Link>

        <button
          ref={menuButton}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="marketing-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className={cn("col-start-3 row-start-1 grid size-11 cursor-pointer place-items-center rounded text-white transition-colors hover:text-[#26CFBB] lg:hidden", focusStyle)}
        >
          {menuOpen ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
        </button>

        <nav
          id="marketing-navigation"
          aria-label="Main navigation"
          className={cn(
            "col-span-3 row-start-2 max-h-[calc(100dvh-var(--marketing-header-height))] overflow-y-auto overscroll-contain border-t border-white/15 pb-4 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:block lg:max-h-none lg:overflow-visible lg:border-0 lg:pb-0",
            menuOpen ? "block" : "hidden",
          )}
        >
          <ul className="flex flex-col pt-2 lg:flex-row lg:items-center lg:gap-7 lg:pt-0 xl:gap-9">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={() => {
                    setMenuOpen(false);
                    if (menuOpen && pathname === href) menuButton.current?.focus();
                  }}
                  className={cn(
                    "relative flex min-h-11 items-center rounded text-[15px] font-medium whitespace-nowrap text-white transition-colors hover:text-[#26CFBB] aria-[current=page]:text-[#26CFBB] lg:min-h-12 lg:after:absolute lg:after:inset-x-0 lg:after:bottom-1 lg:after:h-px lg:after:content-[''] lg:aria-[current=page]:after:bg-[#26CFBB]",
                    focusStyle,
                    "focus-visible:-outline-offset-2 lg:focus-visible:outline-offset-4",
                  )}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link href="/login" className={cn("col-start-3 row-start-1 hidden justify-self-end lg:inline-flex", signInStyle, focusStyle)}>
          Sign In
        </Link>
      </div>
    </header>
  );
}
