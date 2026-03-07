"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, BarChart3, Globe, Shield, Target, TrendingUp, ChevronRight, Star, CheckCircle } from "lucide-react"
import { useState, useEffect } from "react"
import { useContactModal } from "@/context/ContactModalContext"
import { fetchBulkTickerData, getPlaceholderTickerData, type TickerData } from "@/lib/alphavantage"
import { TICKER_ITEMS, LIVE_MARKET_SYMBOLS, TICKER_REFRESH_INTERVAL_MS } from "@/config/home"

const pillars = [
  {
    icon: BarChart3,
    title: "Quantitative Intelligence",
    description: "Research-first signal architecture designed for dynamic market regimes.",
  },
  {
    icon: Shield,
    title: "Advanced Risk Management",
    description: "Portfolio-level controls that prioritize capital preservation across cycles.",
  },
  {
    icon: Target,
    title: "Strategic Positioning",
    description: "Precision entries and exits across equities, options, and digital assets.",
  },
  {
    icon: Globe,
    title: "Global Market Access",
    description: "Cross-venue execution calibrated for speed, liquidity, and consistency.",
  },
]

const stats = [
  { value: "Dominate volatility.", label: "" },
  { value: "Protect capital.", label: "" },
  { value: "Compound intelligently.", label: "" },
]

const benefits = [
  "Institutional-grade execution",
  "Real-time risk monitoring",
  "Multi-asset coverage",
  "Transparent reporting",
  "Dedicated support team",
]

export default function Home() {
  const { openModal } = useContactModal()
  const [tickerData, setTickerData] = useState<TickerData[]>([])
  const [liveMarketData, setLiveMarketData] = useState<TickerData[]>([])

  useEffect(() => {
    const loadTickerData = async () => {
      const allData = await fetchBulkTickerData(TICKER_ITEMS)
      setTickerData(allData)
      const liveData = allData.filter((t) => LIVE_MARKET_SYMBOLS.includes(t.symbol))
      setLiveMarketData(liveData.length > 0 ? liveData : getPlaceholderTickerData(LIVE_MARKET_SYMBOLS))
    }

    loadTickerData()
    const interval = setInterval(loadTickerData, TICKER_REFRESH_INTERVAL_MS)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen">
      {/* Ticker tape */}
      <div className="border-b border-themed bg-secondary/50 overflow-hidden py-3">
        <div className="ticker-tape flex">
          {tickerData.length > 0 ? (
            [...tickerData, ...tickerData, ...tickerData, ...tickerData].map((ticker, i) => (
              <div key={`${ticker.symbol}-${i}`} className="flex items-center gap-2 mx-6 whitespace-nowrap">
                <span className="text-sm font-bold text-accent">{ticker.symbol}</span>
                <span className={`text-xs ${ticker.positive ? "text-positive" : "text-negative"}`}>
                  {ticker.changePercent}
                </span>
              </div>
            ))
          ) : (
            (() => {
              const placeholders = getPlaceholderTickerData(TICKER_ITEMS)
              const repeated = [...placeholders, ...placeholders, ...placeholders, ...placeholders]
              return repeated.map((ticker, i) => (
                <div key={`loading-${ticker.symbol}-${i}`} className="flex items-center gap-2 mx-6 whitespace-nowrap">
                  <span className="text-sm font-bold text-accent">{ticker.symbol}</span>
                  <span className={`text-xs ${ticker.positive ? "text-positive" : "text-negative"}`}>
                    {ticker.changePercent}
                  </span>
                </div>
              ))
            })()
          )}
        </div>
      </div>

      <section className="relative min-h-screen overflow-hidden pb-20 pt-36">
        <div className="container">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col justify-center"
            >
              <div className="mb-6 inline-flex items-center gap-2 badge badge-success w-fit">
                <TrendingUp size={14} />
                <span>Institutional Trading Firm</span>
              </div>

              <h1 className="text-5xl font-extrabold leading-[0.98] text-text-primary md:text-6xl lg:text-7xl">
                TRADE WITH
                <br />
                <span className="gradient-text">PRECISION</span>
              </h1>

              <p className="mt-6 max-w-2xl text-xl text-text-secondary md:text-2xl">
                Where Data Meets Dominance
              </p>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                Titan Quantum Trading engineers alpha through precision, data, and disciplined execution
                across global markets. Join thousands of investors who trust our systematic approach.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <button type="button" onClick={openModal} className="btn-primary inline-flex items-center gap-2">
                  Start Trading <ArrowRight size={16} />
                </button>
                <Link href="/strategies" className="btn-secondary">
                  View Strategies
                </Link>
              </div>

              {/* Trust points */}
              <div className="mt-12 flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2 text-sm text-muted">
                  <CheckCircle size={16} className="text-accent-positive flex-shrink-0" />
                  <span>Options, technical & fundamental strategies</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <Shield size={16} className="text-accent flex-shrink-0" />
                  <span>Rules-based & risk-aware</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <TrendingUp size={16} className="text-accent flex-shrink-0" />
                  <span>Built for individual traders</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="card p-8 md:p-10"
            >
              <h2 className="text-3xl text-text-primary">Global Market Mandate</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                We deploy quantitative intelligence, advanced risk management, and strategic market positioning to
                capture opportunity in equities, options, and digital assets worldwide.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  { label: "Primary Markets", value: "Equities | Options | Digital Assets" },
                  { label: "Execution Model", value: "Systematic + Discretionary Overlay" },
                  { label: "Risk Framework", value: "Real-Time Multi-Layer Controls" },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl border border-themed bg-bg-tertiary p-4">
                    <p className="text-xs uppercase tracking-[0.15em] text-muted">{item.label}</p>
                    <p className="mt-2 text-sm font-semibold text-text-primary">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-themed pt-6">
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-positive" />
                  <span className="text-sm text-text-secondary">Verified Performance</span>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={14} className="fill-accent text-accent" />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section bg-secondary">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.value}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="stat-card"
              >
                <div className="stat-card-value">{stat.value}</div>
                {stat.label ? <div className="stat-card-label">{stat.label}</div> : null}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl font-bold text-text-primary md:text-5xl">
              Why Choose <span className="gradient-text">Titan Quantum</span>
            </h2>
            <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
              We combine cutting-edge technology with institutional-grade risk management to deliver consistent results.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="feature-card"
              >
                <div className="feature-icon">
                  <item.icon size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-text-primary">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                <div className="mt-6 flex items-center gap-2 text-accent">
                  <span className="text-sm font-semibold">Learn more</span>
                  <ChevronRight size={16} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section bg-secondary">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-4xl font-bold text-text-primary md:text-5xl">
                Institutional-Grade <span className="gradient-text">Trading Infrastructure</span>
              </h2>
              <p className="mt-6 text-lg text-muted">
                Our platform is built for serious traders who demand reliability, speed, and transparency.
              </p>
              <div className="mt-8 grid gap-3">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <CheckCircle size={18} className="text-positive" />
                    <span className="text-text-primary">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <button type="button" onClick={openModal} className="btn-primary inline-flex items-center gap-2">
                  Get Started Today <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="card p-8"
            >
              <h3 className="text-2xl font-bold text-text-primary mb-6">Live Market Data</h3>
              <div className="space-y-4">
                {liveMarketData.length > 0 ? (
                  liveMarketData.map((item) => (
                    <div key={item.symbol} className="flex items-center justify-between p-4 rounded-xl bg-bg-tertiary">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                          <TrendingUp size={18} className="text-accent" />
                        </div>
                        <div>
                          <div className="font-bold text-text-primary">{item.symbol}</div>
                          <div className="text-xs text-muted">US Stock</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-text-primary">${item.price}</div>
                        <div className={`text-xs ${item.positive ? "text-positive" : "text-negative"}`}>{item.changePercent}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  // Fallback while data is loading
                  [
                    { symbol: "SPY", price: "489.23", change: "+1.24%", positive: true },
                    { symbol: "QQQ", price: "412.87", change: "+1.89%", positive: true },
                    { symbol: "NVDA", price: "892.45", change: "+2.34%", positive: true },
                    { symbol: "AAPL", price: "178.45", change: "-0.89%", positive: false },
                  ].map((item) => (
                    <div key={item.symbol} className="flex items-center justify-between p-4 rounded-xl bg-bg-tertiary">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                          <TrendingUp size={18} className="text-accent" />
                        </div>
                        <div>
                          <div className="font-bold text-text-primary">{item.symbol}</div>
                          <div className="text-xs text-muted">US Stock</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-text-primary">${item.price}</div>
                        <div className={`text-xs ${item.positive ? "text-positive" : "text-negative"}`}>{item.change}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl font-bold text-text-primary md:text-5xl">
              Why <span className="gradient-text">Titan Quantum</span>
            </h2>
            <p className="mt-4 text-muted max-w-2xl mx-auto">
              Clear strategies, disciplined execution, and tools that fit how you trade.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Target, title: "Focused strategies", text: "Options, technical, and fundamental approaches—each with defined rules and risk so you can trade with clarity." },
              { icon: Shield, title: "Risk-first", text: "Position sizing and exit rules built in. No institutional jargon; just structure that helps you stay disciplined." },
              { icon: BarChart3, title: "Built for you", text: "Designed for individual traders. Get started with a single email—no minimums or complex onboarding." },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-7"
              >
                <div className="flex items-center justify-center size-12 rounded-xl bg-bg-tertiary border border-themed mb-4">
                  <item.icon size={24} className="text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section pb-24">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="cta-section"
          >
            <h2 className="text-4xl font-bold text-text-primary md:text-5xl relative z-10">
              Ready to <span className="gradient-text">Transform</span> Your Trading?
            </h2>
            <p className="mt-6 text-lg text-muted max-w-2xl mx-auto relative z-10">
              Reach out to get started. We focus on options, technical, and fundamental strategies built for individual traders.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 justify-center relative z-10">
              <button type="button" onClick={openModal} className="btn-primary inline-flex items-center gap-2">
                Get Started Now <ArrowRight size={16} />
              </button>
              <Link href="/strategies" className="btn-secondary">
                View Strategies
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
