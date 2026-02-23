"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, TrendingUp, Shield, Zap, Globe, ChevronDown } from "lucide-react"
import { TradingChart } from "@/components/TradingChart"

const stats = [
  { value: "$2.4B", label: "Assets Under Management" },
  { value: "847%", label: "Total Return Since Inception" },
  { value: "24.3%", label: "Annualized Return" },
  { value: "2.4", label: "Risk-Adjusted Sharpe Ratio" },
]

const features = [
  {
    icon: TrendingUp,
    title: "Proven Performance",
    description: "Consistent alpha generation across multiple market cycles with rigorous risk management.",
  },
  {
    icon: Shield,
    title: "Institutional Grade",
    description: "SOC 2 Type II certified, SEC registered, and fully audited operations.",
  },
  {
    icon: Zap,
    title: "Systematic Execution",
    description: "Data-driven strategies powered by proprietary technology and research.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Trading across 40+ markets with access to diverse asset classes.",
  },
]

const whyChooseUs = [
  { title: "Transparency", value: "100%" },
  { title: "Audit Coverage", value: "Full" },
  { title: "Investor Satisfaction", value: "98%" },
  { title: "Years of Operation", value: "8+" },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen pt-32 pb-20 overflow-hidden">
        <div className="container">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
            {/* Left: Hero Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col justify-center"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 badge badge-success mb-8 w-fit"
              >
                <TrendingUp size={14} />
                <span>Institutional Grade Investing</span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-text-primary leading-[1.1]">
                <span className="gradient-text">TITAN</span>
                <br />
                <span className="text-text-primary">STREET</span>
              </h1>

              <p className="mt-6 text-xl md:text-2xl text-text-secondary font-light">
                Quantitative alpha for institutional investors
              </p>

              <p className="mt-6 text-lg text-muted max-w-lg leading-relaxed">
                We deploy systematic strategies across global markets, delivering consistent risk-adjusted returns through rigorous research and disciplined execution.
              </p>

              {/* CTA Buttons */}
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/about" className="btn-primary">
                  Explore Strategies <ArrowRight size={18} />
                </Link>
                <Link href="/performance" className="btn-secondary">
                  View Performance
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="mt-12 flex flex-wrap gap-6">
                <div className="flex items-center gap-2 text-sm text-muted">
                  <Shield size={16} className="text-accent" />
                  <span>SOC 2 Certified</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <Zap size={16} className="text-accent" />
                  <span>SEC Registered</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <Globe size={16} className="text-accent" />
                  <span>Global Markets</span>
                </div>
              </div>
            </motion.div>

            {/* Right: Chart & Stats */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col gap-6"
            >
              {/* Interactive Chart */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-sm font-medium uppercase tracking-wider text-text-secondary">
                      Portfolio Performance
                    </h3>
                    <p className="text-3xl font-bold text-accent mt-1">+847%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted">Since Inception</p>
                    <p className="text-sm text-positive">+2.4% this month</p>
                  </div>
                </div>
                <TradingChart />
              </div>

              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.slice(0, 4).map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="metric-card"
                  >
                    <div className="text-2xl font-bold text-accent">{stat.value}</div>
                    <div className="text-xs text-muted mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <Link href="#features" className="flex flex-col items-center gap-2 text-muted hover:text-accent transition-colors">
            <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
            <ChevronDown size={20} className="animate-bounce" />
          </Link>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="section bg-secondary">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
              Why Investors Choose <span className="gradient-text">Titan Street</span>
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              We combine cutting-edge technology with institutional-grade processes to deliver consistent results.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-8"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                  <feature.icon size={24} className="text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">{feature.title}</h3>
                <p className="text-muted leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats / Why Choose Us */}
      <section className="section">
        <div className="container">
          <div className="card p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
                  Built on Trust, <span className="gradient-text">Driven by Results</span>
                </h2>
                <p className="text-muted text-lg leading-relaxed mb-8">
                  Our commitment to transparency, compliance, and consistent performance has made us a trusted partner for institutional investors worldwide.
                </p>
                <Link href="/about" className="btn-primary">
                  Learn Our Story <ArrowRight size={18} />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-6">
                {whyChooseUs.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center p-6 bg-bg-tertiary rounded-xl"
                  >
                    <div className="text-4xl font-bold gradient-text">{item.value}</div>
                    <div className="text-sm text-muted mt-2">{item.title}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-secondary">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
              Ready to <span className="gradient-text">Partner</span> With Us?
            </h2>
            <p className="text-xl text-muted max-w-2xl mx-auto mb-10">
              Join institutional investors who trust Titan Street Trading to deliver consistent, risk-adjusted returns.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/about" className="btn-primary">
                Get Started <ArrowRight size={18} />
              </Link>
              <Link href="/strategies" className="btn-secondary">
                Explore Strategies
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
