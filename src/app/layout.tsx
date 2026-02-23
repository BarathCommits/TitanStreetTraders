import type { Metadata } from "next"
import "./globals.css"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { ThemeProvider } from "@/context/ThemeContext"

export const metadata: Metadata = {
  title: "Titan Street Trading | Quantitative Investment Firm",
  description: "Titan Street Trading delivers consistent alpha through systematic, research-driven strategies for institutional investors.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <ThemeProvider>
          <Navbar />
          <main className="pt-[85px]">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
