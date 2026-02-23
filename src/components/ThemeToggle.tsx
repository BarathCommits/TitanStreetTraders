"use client"

import { useTheme } from "@/context/ThemeContext"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  const themes = [
    { id: "teal", label: "Teal" },
    { id: "emerald", label: "Emerald" },
    { id: "lemongrass", label: "Lemongrass" }
  ] as const

  return (
    <div className="theme-toggle">
      {themes.map(({ id, label }) => (
        <button
          key={id}
          className={`${theme === id ? "active" : ""}`}
          onClick={() => setTheme(id)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
