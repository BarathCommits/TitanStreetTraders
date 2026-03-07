"use client"

import { motion } from "framer-motion"
import { TrendingUp, Activity, BarChart3, Zap, Shield, Globe, Clock } from "lucide-react"
import Link from "next/link"

const strategies = [
  {
    id: "options",
    title: "Options Strategies",
    tagline: "Trading volatility and direction with defined-risk options",
    description: "Options strategies built for individual traders: credit spreads, cash-secured puts, covered calls, and volatility plays. We focus on defined-risk structures and clear rules for entry, exit, and position sizing so you can trade options with discipline.",
    detailedFeatures: [
      "Credit spreads and iron condors",
      "Covered calls and cash-secured puts",
      "Volatility selling and premium collection",
      "Earnings and event-driven options plays",
    ],
    metrics: [
      { label: "Style", value: "Defined risk", positive: true },
      { label: "Focus", value: "Premium & vol", positive: true },
      { label: "Expiration", value: "Weekly–monthly", positive: true },
      { label: "Capital", value: "Retail-friendly", positive: true },
    ],
    details: {
      focus: "Options & Volatility",
      instruments: "Equity & Index Options",
      holdingPeriod: "Days to Weeks",
      volatility: "Variable",
    },
    color: "accent",
  },
  {
    id: "technical",
    title: "Technical Strategies",
    tagline: "Price action and chart-based systematic approaches",
    description: "Rule-based strategies using technical analysis: support and resistance, trend following, momentum, and key indicators. We use clear setups and risk rules so you can trade systematically without institutional infrastructure.",
    detailedFeatures: [
      "Trend following and breakout rules",
      "Support, resistance, and key levels",
      "Momentum and mean-reversion setups",
      "Volume and indicator confirmation",
    ],
    metrics: [
      { label: "Style", value: "Rule-based", positive: true },
      { label: "Focus", value: "Charts & levels", positive: true },
      { label: "Timeframe", value: "Intraday–swing", positive: true },
      { label: "Tools", value: "Price & volume", positive: true },
    ],
    details: {
      focus: "Charts & Indicators",
      instruments: "Stocks, ETFs, Futures",
      holdingPeriod: "Intraday to Weeks",
      volatility: "Medium",
    },
    color: "accent",
  },
  {
    id: "fundamental",
    title: "Fundamental Strategies",
    tagline: "Valuation and earnings-driven stock selection",
    description: "Strategies rooted in fundamentals: financial statements, earnings quality, growth, and sector comparison. We focus on finding mispriced names and sensible position sizing for long-term oriented traders.",
    detailedFeatures: [
      "Earnings and revenue analysis",
      "Valuation and growth metrics",
      "Sector and relative strength",
      "Dividend and quality filters",
    ],
    metrics: [
      { label: "Style", value: "Value & growth", positive: true },
      { label: "Focus", value: "Quality names", positive: true },
      { label: "Horizon", value: "Weeks–months", positive: true },
      { label: "Data", value: "Fundamentals", positive: true },
    ],
    details: {
      focus: "Value & Growth",
      instruments: "Stocks, ETFs",
      holdingPeriod: "Weeks to Months",
      volatility: "Medium",
    },
    color: "accent",
  },
]

const process = [
  { step: "01", title: "Research", description: "Identify setups and rules using charts, fundamentals, or options flow—aligned to your style." },
  { step: "02", title: "Plan", description: "Define entry, exit, and position sizing so every trade has a clear risk and target." },
  { step: "03", title: "Test", description: "Backtest and paper trade to validate the approach before risking capital." },
  { step: "04", title: "Trade", description: "Execute with discipline, track results, and refine as you go." },
]

export default function Strategies() {
  return (
    <div className="min-h-screen pt-36 pb-24">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 badge badge-success mb-6">
            <BarChart3 size={14} />
            <span>Our Strategies</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary mb-6">
            Options, Technical & <span className="gradient-text">Fundamental</span> Strategies
          </h1>

          <p className="text-xl text-muted max-w-3xl leading-relaxed mb-16">
            Three distinct approaches for individual traders: options, technical, and fundamental. Each strategy is built with clear rules, defined risk, and execution that fits how you trade—no institutional setup required.
          </p>
        </motion.div>

        {/* Strategy Cards */}
        <div className="space-y-8">
          {strategies.map((strategy, index) => (
            <motion.div
              key={strategy.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="card overflow-hidden"
            >
              <div className="grid lg:grid-cols-3">
                {/* Left: Main Content */}
                <div className="lg:col-span-2 p-8 md:p-10">
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-3xl font-bold text-text-primary">{strategy.title}</h3>
                      <p className="text-accent mt-2 font-medium">{strategy.tagline}</p>
                    </div>
                    <div className="hidden md:flex items-center gap-2 text-sm text-muted">
                      <Zap size={16} />
                      <span>Active</span>
                    </div>
                  </div>

                  <p className="text-muted leading-relaxed mb-8">
                    {strategy.description}
                  </p>

                  {/* Features */}
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">Key Features</h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {strategy.detailedFeatures.map((feature) => (
                        <div key={feature} className="flex items-center gap-3 text-muted">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Strategy Details */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-bg-tertiary rounded-lg p-4">
                      <div className="flex items-center gap-2 text-muted mb-1">
                        <Globe size={14} />
                        <span className="text-xs">Focus</span>
                      </div>
                      <div className="text-text-primary font-semibold text-sm">{strategy.details.focus}</div>
                    </div>
                    <div className="bg-bg-tertiary rounded-lg p-4">
                      <div className="flex items-center gap-2 text-muted mb-1">
                        <Activity size={14} />
                        <span className="text-xs">Instruments</span>
                      </div>
                      <div className="text-text-primary font-semibold text-sm">{strategy.details.instruments}</div>
                    </div>
                    <div className="bg-bg-tertiary rounded-lg p-4">
                      <div className="flex items-center gap-2 text-muted mb-1">
                        <Clock size={14} />
                        <span className="text-xs">Holding Period</span>
                      </div>
                      <div className="text-text-primary font-semibold text-sm">{strategy.details.holdingPeriod}</div>
                    </div>
                    <div className="bg-bg-tertiary rounded-lg p-4">
                      <div className="flex items-center gap-2 text-muted mb-1">
                        <TrendingUp size={14} />
                        <span className="text-xs">Volatility</span>
                      </div>
                      <div className="text-text-primary font-semibold">{strategy.details.volatility}</div>
                    </div>
                  </div>
                </div>

                {/* Right: Metrics */}
                <div className="bg-bg-tertiary p-8 md:p-10 border-t lg:border-t-0 lg:border-l border-themed">
                  <h4 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-6">Overview</h4>
                  
                  <div className="space-y-4">
                    {strategy.metrics.map((metric) => (
                      <div key={metric.label} className="flex items-center justify-between">
                        <span className="text-muted text-sm">{metric.label}</span>
                        <span className={`font-bold text-lg ${metric.positive ? 'text-positive' : 'text-negative'}`}>
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-24"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-12 text-center">
            Our <span className="gradient-text">Process</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="card p-6"
              >
                <div className="text-4xl font-bold gradient-text mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">{item.title}</h3>
                <p className="text-muted text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Risk Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 p-6 bg-bg-tertiary rounded-xl border border-themed"
        >
          <div className="flex items-start gap-4">
            <Shield size={24} className="text-accent flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-lg font-semibold text-text-primary mb-2">Risk Disclosure</h4>
              <p className="text-muted text-sm leading-relaxed">
                Past performance is not indicative of future results. All investments involve risk, including the possible loss of principal. The strategies described above are speculative and may not be suitable for all investors. Please review our Risk Disclosure Statement for complete information.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
