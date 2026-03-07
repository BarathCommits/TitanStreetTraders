"use client"

import Link from "next/link"

/**
 * Stylized "T" lettermark (Tesla-style): bold, geometric, works at any size.
 * Used in Navbar and Footer for a single consistent brand mark.
 */
function LogoIcon({ className, size = 20 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      {/* Bold T: thick crossbar + vertical stem (Tesla-style lettermark) */}
      <path
        d="M2 4h20v4H2V4zm7 4v16h6V8H9z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  )
}

export function Logo({ showWordmark = true, iconSize = 20 }) {
  return (
    <Link href="/" className="inline-flex items-center gap-3 group">
      <div className="flex size-11 items-center justify-center rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary text-white shadow-lg">
        <LogoIcon size={iconSize} className="text-white" />
      </div>
      {showWordmark && (
        <div>
          <span className="block text-sm font-bold tracking-[0.12em] text-text-primary leading-tight">
            TITAN
          </span>
          <span className="block text-sm font-bold tracking-[0.12em] text-text-primary leading-tight">
            QUANTUM
          </span>
          <span className="block text-sm font-bold tracking-[0.12em] text-text-primary leading-tight">
            TRADING
          </span>
        </div>
      )}
    </Link>
  )
}

export function LogoIconOnly({ size = 20 }: { size?: number }) {
  return (
    <Link href="/" className="flex size-11 items-center justify-center rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary text-white shadow-lg">
      <LogoIcon size={size} className="text-white" />
    </Link>
  )
}
