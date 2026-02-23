"use client"

import Link from "next/link"
import { TrendingUp, Shield, Globe, Mail, MapPin, Phone } from "lucide-react"

const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Strategies", href: "/strategies" },
    { label: "Performance", href: "/performance" },
  ],
  legal: [
    { label: "Terms of Service" },
    { label: "Privacy Policy" },
    { label: "Risk Disclosure" },
    { label: "Compliance" },
  ],
  resources: [
    { label: "Investor Portal" },
    { label: "Market Insights" },
    { label: "Research" },
    { label: "Contact" },
  ],
}

const certifications = [
  { name: "SOC 2 Type II", description: "Security Certified" },
  { name: "SEC Registered", description: "Regulated" },
  { name: "100% Audit", description: "Verified Returns" },
]

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-themed">
      {/* Stats bar */}
      <div className="border-b border-themed">
        <div className="mx-auto max-w-screen-2xl px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">$2.4B+</div>
              <div className="text-sm text-muted mt-1">Assets Under Management</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">847%</div>
              <div className="text-sm text-muted mt-1">Total Return Since Inception</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">24.3%</div>
              <div className="text-sm text-muted mt-1">Annualized Return</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">2.4</div>
              <div className="text-sm text-muted mt-1">Sharpe Ratio</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="mx-auto max-w-screen-2xl px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-gold text-lg font-bold text-btn-text">
                T
              </div>
              <div>
                <span className="text-xl tracking-tight text-text-primary font-semibold">TITAN</span>
                <span className="block -mt-1 text-[9px] tracking-[0.3em] text-accent font-medium">STREET</span>
              </div>
            </Link>
            
            <p className="mt-6 text-muted text-sm leading-relaxed max-w-sm">
              Quantitative alpha for institutional investors. We deploy systematic strategies across global markets, delivering consistent risk-adjusted returns through rigorous research and disciplined execution.
            </p>

            {/* Contact info */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted">
                <Globe size={16} className="text-accent" />
                <span>Dublin, Ireland • New York • London</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted">
                <Mail size={16} className="text-accent" />
                <span>investors@titanstreet.com</span>
              </div>
            </div>
          </div>

          {/* Links columns */}
          <div>
            <h4 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <span className="footer-link cursor-pointer">
                    {link.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">
              Resources
            </h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <span className="footer-link cursor-pointer">
                    {link.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-16 pt-8 border-t border-themed">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap gap-8">
              {certifications.map((cert) => (
                <div key={cert.name} className="flex items-center gap-2">
                  <Shield size={16} className="text-accent" />
                  <div>
                    <div className="text-sm font-medium text-text-primary">{cert.name}</div>
                    <div className="text-xs text-muted">{cert.description}</div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex items-center gap-2 text-sm text-muted">
              <TrendingUp size={16} className="text-accent" />
              <span>Past performance does not guarantee future results</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-themed bg-primary/50">
        <div className="mx-auto max-w-screen-2xl px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-muted">
              © 2026 Titan Street Trading. All rights reserved.
            </div>
            <div className="text-sm text-accent font-medium">
              Founded by Barath Natarajan
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
