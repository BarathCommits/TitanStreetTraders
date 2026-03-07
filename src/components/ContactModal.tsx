"use client"

import { useEffect, useState, useCallback } from "react"
import { X, Mail, Copy, Check } from "lucide-react"
import { useContactModal } from "@/context/ContactModalContext"

const CONTACT_EMAIL = "mail2me.barath@gmail.com"

async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // fall through to fallback
    }
  }
  // Fallback for older browsers or when clipboard API is restricted (e.g. non-HTTPS)
  try {
    const textarea = document.createElement("textarea")
    textarea.value = text
    textarea.style.position = "fixed"
    textarea.style.left = "-9999px"
    textarea.style.top = "0"
    document.body.appendChild(textarea)
    textarea.focus()
    textarea.select()
    const ok = document.execCommand("copy")
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

export function ContactModal() {
  const { isOpen, closeModal } = useContactModal()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
      setCopied(false)
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  const handleCopy = useCallback(async () => {
    const ok = await copyToClipboard(CONTACT_EMAIL)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }, [])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={closeModal}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        aria-label="Close contact popup"
      />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-xl border border-themed bg-primary p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 id="contact-modal-title" className="text-lg font-bold text-text-primary">
            Contact
          </h2>
          <button
            type="button"
            onClick={closeModal}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-bg-tertiary hover:text-text-primary"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-sm text-muted mb-4">
          Reach out to get started. We&apos;ll respond as soon as we can.
        </p>

        <div className="flex items-center gap-3 rounded-lg border border-themed bg-bg-tertiary px-4 py-3">
          <Mail size={20} className="text-accent flex-shrink-0" />
          <span className="text-text-primary font-medium break-all">{CONTACT_EMAIL}</span>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-lg border border-themed bg-bg-tertiary px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
          >
            {copied ? <Check size={16} className="text-accent-positive" /> : <Copy size={16} />}
            {copied ? "Copied!" : "Copy email"}
          </button>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            onClick={closeModal}
            className="btn-primary inline-flex items-center gap-2"
          >
            <Mail size={16} />
            Open in email
          </a>
        </div>
      </div>
    </div>
  )
}
