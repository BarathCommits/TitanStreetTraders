"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, TrendingUp, Shield, Users } from "lucide-react"
import { useState } from "react"
import { ThemeToggle } from "./ThemeToggle"

const navItems = [
  { href: "/about", label: "About" },
  { href: "/strategies", label: "Strategies" },
  { href: "/performance", label: "Performance" },
]

const trustIndicators = [
  { icon: Shield, label: "Regulated" },
  { icon: TrendingUp, label: "$2.4B AUM" },
  { icon: Users, label: "50+ Investors" },
]

export function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Top info bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-secondary/90 backdrop-blur-md border-b border-themed">
        <div className="mx-auto max-w-screen-2xl px-8">
          <div className="flex items-center justify-between py-2">
            <div className="hidden md:flex items-center gap-6">
              {trustIndicators.map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-xs text-muted">
                  <item.icon size={14} className="text-accent" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4 ml-auto">
              <span className="text-xs text-muted hidden sm:block">Theme</span>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="fixed top-[42px] left-0 right-0 z-40 bg-primary/95 backdrop-blur-lg border-b border-themed">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-8 py-5">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="flex size-11 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-gold text-xl font-bold text-btn-text">
                T
              </div>
              <div className="absolute -inset-1 rounded-lg bg-accent/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div>
              <span className="text-2xl tracking-tight text-text-primary font-semibold">TITAN</span>
              <span className="block -mt-1 text-[10px] tracking-[0.3em] text-accent font-medium">STREET</span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${pathname === item.href ? "active" : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              href="/about"
              className="btn-primary"
            >
              Partner With Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <button 
            className="lg:hidden p-2 rounded-lg hover:bg-bg-tertiary transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile navigation */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-themed bg-primary">
            <div className="mx-auto max-w-screen-2xl px-8 py-6 space-y-4">
              {navItems.map((item) => (
                <Link 
                  key={item.href} 
                  href={item.href} 
                  onClick={() => setMobileOpen(false)}
                  className={`block py-3 text-lg font-medium ${
                    pathname === item.href 
                      ? "text-accent" 
                      : "text-text-secondary"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-themed">
                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full justify-center"
                >
                  Partner With Us
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
