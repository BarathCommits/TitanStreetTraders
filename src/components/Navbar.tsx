"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Zap, Shield, BarChart3 } from "lucide-react"
import { useState } from "react"
import { Logo } from "@/components/Logo"
import { useContactModal } from "@/context/ContactModalContext"

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/strategies", label: "Strategies" },
]

const stats = [
  { icon: Zap, value: "Dominate volatility.", label: "" },
  { icon: Shield, value: "Protect capital.", label: "" },
  { icon: BarChart3, value: "Compound intelligently.", label: "" },
]

export function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const { openModal } = useContactModal()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-themed bg-primary/95 backdrop-blur-xl">
      {/* Top bar with stats */}
      <div className="hidden border-b border-themed bg-secondary/50 py-2 lg:block">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-center gap-12 px-6">
          {stats.map((stat) => (
            <div key={stat.value} className="flex items-center gap-2">
              <stat.icon size={14} className="text-accent" />
              <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                {stat.value}
              </span>
              <span className="text-xs text-muted">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-screen-2xl px-6 py-4 md:px-8">
        <div className="flex items-center justify-between">
          <Logo />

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

          <div className="hidden lg:flex items-center gap-4">
            <button type="button" onClick={openModal} className="btn-primary">
              Get Started
            </button>
          </div>

          <button
            className="rounded-md border border-themed p-2 text-text-primary lg:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-themed bg-primary lg:hidden">
          <div className="mx-auto max-w-screen-2xl space-y-2 px-6 py-5 md:px-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block py-3 text-sm font-semibold uppercase tracking-[0.12em] ${
                  pathname === item.href ? "text-accent" : "text-text-primary"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => { setMobileOpen(false); openModal(); }}
                className="btn-primary w-full justify-center"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
