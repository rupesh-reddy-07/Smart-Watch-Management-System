"use client"

import { useState } from "react"
import Link from "next/link"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/features", label: "Features" },
    { href: "/team", label: "Team" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
    { href: "/admin", label: "Dashboard" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-20 items-center justify-between px-4 md:px-8 lg:px-12">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3 flex-shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-500 text-white font-bold text-lg shadow-md">
            ⌚
          </div>
          <span className="hidden font-bold text-lg text-foreground sm:inline tracking-tight">SmartWatch</span>
        </Link>

        {/* Desktop Navigation - All Links Displayed */}
        <div className="flex items-center gap-6 flex-wrap justify-end">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-200 relative whitespace-nowrap ${
                link.label === "Dashboard"
                  ? "text-indigo-600 hover:text-indigo-700 after:bg-indigo-600"
                  : "text-foreground/75 hover:text-foreground after:bg-primary"
              } after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:transition-all after:duration-200 hover:after:w-full`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile Menu - Sidebar with all items */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background/98 backdrop-blur">
          <nav className="container mx-auto px-4 md:px-8 py-6 flex flex-col gap-1">
            {/* Main Navigation Items */}
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-3 text-sm font-medium text-foreground/75 hover:text-foreground hover:bg-muted rounded-lg transition-all duration-200"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
