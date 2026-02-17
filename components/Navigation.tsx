"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import Avatar from "@/components/Avatar";
import { ThemeToggle } from "@/components/ThemeToggle";

const desktopNavLinkBase =
  "hover:text-black dark:hover:text-white text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:text-foreground focus-visible:underline";

const mobileNavLinkBase =
  "hover:text-black dark:hover:text-white py-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:text-foreground focus-visible:underline";

const textInactive = "text-neutral-600 dark:text-neutral-300";
const textActive = "text-foreground underline underline-offset-4";

const NAV_ITEMS = [
  { href: "/events", label: "Events" },
  { href: "/talks", label: "Talks" },
  { href: "/hackathons", label: "Hackathons" },
  { href: "/blog", label: "Blog" },
  { href: "/members", label: "Members" },
  { href: "/opportunities", label: "Opportunities" },
  { href: "/showcase", label: "Showcase" },
  { href: "/about", label: "About" },
] as const;

function NavLink({
  href,
  onClick,
  mobile,
  children,
}: {
  href: string;
  onClick?: () => void;
  mobile?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(href + "/");
  const base = mobile ? mobileNavLinkBase : desktopNavLinkBase;

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`${base} ${active ? textActive : textInactive}`}
    >
      {children}
    </Link>
  );
}

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, loading } = useAuth();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo: 44px min touch target (WCAG 2.1) */}
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="flex items-center gap-2 flex-shrink-0 min-h-[44px] min-w-[44px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg"
        >
          <div className="w-8 h-8 bg-neutral-100 dark:bg-black border border-neutral-200 dark:border-neutral-700 rounded-md flex items-center justify-center flex-shrink-0">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              style={{ transform: "rotate(-45deg)" }}
              aria-hidden
            >
              <path
                d="M5 3l14 9-6 2-3 6-5-17z"
                fill="#10b981"
                stroke="#10b981"
                strokeWidth="1"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="text-foreground font-semibold text-lg hidden sm:block">
            Cursor Boston
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden lg:flex items-center space-x-8 ml-12"
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map(({ href, label }) => (
            <NavLink key={href} href={href}>
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Spacer */}
        <div className="hidden lg:block flex-1" />

        {/* Desktop Auth */}
        <div className="hidden lg:flex items-center flex-shrink-0 gap-4">
          <ThemeToggle />
          {loading ? (
            <div className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
          ) : user ? (
            <Link
              href="/profile"
              className="flex items-center hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg"
            >
              <Avatar
                src={user.photoURL}
                name={user.displayName}
                email={user.email}
                size="sm"
              />
              <span className="text-sm text-neutral-600 dark:text-neutral-300 ml-2 whitespace-nowrap">
                {user.displayName || user.email?.split("@")[0]}
              </span>
            </Link>
          ) : (
            <div className="flex items-center">
              <Link
                href="/login"
                className="text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white text-sm font-medium mr-6 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:text-foreground focus-visible:underline"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold px-4 py-2 rounded-lg whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-4 lg:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white p-2 flex-shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-neutral-200 dark:border-neutral-800 bg-background"
        >
          <div className="max-w-6xl mx-auto px-6 py-4">
            <nav
              className="flex flex-col space-y-1"
              aria-label="Main navigation"
            >
              {NAV_ITEMS.map(({ href, label }) => (
                <NavLink
                  key={href}
                  href={href}
                  mobile
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {label}
                </NavLink>
              ))}
            </nav>

            <div className="border-t border-neutral-200 dark:border-neutral-800 mt-4 pt-4">
              {loading ? (
                <div className="h-12 bg-neutral-200 dark:bg-neutral-800 rounded-lg animate-pulse" />
              ) : user ? (
                <Link
                  href="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center p-3 bg-neutral-100 dark:bg-neutral-900 rounded-lg"
                >
                  <Avatar
                    src={user.photoURL}
                    name={user.displayName}
                    email={user.email}
                    size="md"
                  />
                  <div className="ml-3">
                    <p className="text-foreground font-medium">
                      {user.displayName || "User"}
                    </p>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm">
                      {user.email}
                    </p>
                  </div>
                </Link>
              ) : (
                <div className="space-y-3">
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center py-3 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 rounded-lg font-medium transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center py-3 bg-emerald-500 text-white rounded-lg font-semibold transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
