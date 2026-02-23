"use client"

import { motion } from "framer-motion"
import { TrendingUp, Shield, Users, Globe, ArrowRight } from "lucide-react"
import Link from "next/link"

const timeline = [
  { year: "2018", title: "Founded", description: "Titan Street Trading founded in Dublin with initial capital from visionary investors." },
  { year: "2019", title: "First Fund Launch", description: "Launched our flagship quantitative strategy with $50M in AUM." },
  { year: "2021", title: "Global Expansion", description: "Opened offices in New York and London, expanded team to 25+ professionals." },
  { year: "2023", title: "Milestone Achievement", description: "Reached $1B AUM and achieved 500% total returns since inception." },
  { year: "2025", title: "Industry Recognition", description: "Named Best Quantitative Fund by Institutional Investor Awards." },
]

const values = [
  {
    icon: TrendingUp,
    title: "Excellence",
    description: "We pursue exceptional results through rigorous research, cutting-edge technology, and disciplined execution.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "Transparency and ethical conduct are foundational to everything we do. We treat our investors' capital as if it were our own.",
  },
  {
    icon: Users,
    title: "Partnership",
    description: "We view our investors as true partners. Aligned interests and open communication drive long-term success.",
  },
  {
    icon: Globe,
    title: "Innovation",
    description: "Continuous innovation in our strategies and technology keeps us ahead in an ever-evolving market landscape.",
  },
]

const team = [
  { name: "Barath Natarajan", role: "Founder & Chief Investment Officer", bio: "Former quantitative researcher at top-tier hedge fund with 15+ years of experience in algorithmic trading." },
  { name: "Sarah Chen", role: "Head of Research", bio: "PhD in Financial Mathematics from MIT. Previously led quant teams at two major investment banks." },
  { name: "Michael Torres", role: "Chief Technology Officer", bio: "Former VP at Goldman Sachs with expertise in low-latency trading systems and infrastructure." },
  { name: "Emma Williams", role: "Head of Risk", bio: "Former risk manager at a global macro fund. Expert in portfolio construction and risk analytics." },
]

export default function About() {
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
            <TrendingUp size={14} />
            <span>About Titan Street</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary mb-6">
            Built on <span className="gradient-text">Excellence</span>
          </h1>

          <p className="text-xl text-muted max-w-3xl leading-relaxed">
            Titan Street Trading is a quantitative investment firm focused on delivering consistent alpha through systematic, research-driven strategies. We combine cutting-edge technology with deep market expertise to generate superior risk-adjusted returns for our institutional investors.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-8 mt-16"
        >
          <div className="card p-8">
            <h3 className="text-2xl font-semibold text-text-primary mb-4">Our Mission</h3>
            <p className="text-muted leading-relaxed">
              To deliver consistent, risk-adjusted returns through systematic, research-driven investment strategies. We strive to be the partner of choice for institutional investors seeking exposure to quantitative alpha with institutional-grade infrastructure and transparency.
            </p>
          </div>
          <div className="card p-8">
            <h3 className="text-2xl font-semibold text-text-primary mb-4">Our Vision</h3>
            <p className="text-muted leading-relaxed">
              To redefine quantitative investing by combining the best of technology, research, and ethics. We envision a future where sophisticated investment strategies are accessible, transparent, and aligned with the long-term interests of our investors.
            </p>
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-24"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-12 text-center">
            Our <span className="gradient-text">Core Values</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="card p-8 text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon size={28} className="text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">{value.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Founder Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-24"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-12 text-center">
            Founded by <span className="gradient-text">Barath Natarajan</span>
          </h2>
          <div className="card p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-muted leading-relaxed mb-6">
                  Barath Natarajan founded Titan Street Trading with a vision of bridging the gap between academic finance and real-world trading. With a background in financial engineering and mathematics from leading institutions, he brings a unique perspective to quantitative investing.
                </p>
                <p className="text-muted leading-relaxed mb-6">
                  Having witnessed the power of systematic investing during his tenure at top-tier quantitative firms, Barath was determined to create a firm that combines rigorous research with practical trading expertise. His leadership has guided Titan Street from a startup to a $2.4B AUM institutional fund.
                </p>
                <p className="text-muted leading-relaxed">
                  Barath leads the firm's research and strategic direction, ensuring that every strategy meets his exacting standards for risk-adjusted returns. He is a frequent speaker at quantitative finance conferences and has published research in leading academic journals.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="metric-card text-center">
                  <div className="text-3xl font-bold gradient-text">15+</div>
                  <div className="text-sm text-muted mt-2">Years Experience</div>
                </div>
                <div className="metric-card text-center">
                  <div className="text-3xl font-bold gradient-text">$2.4B</div>
                  <div className="text-sm text-muted mt-2">AUM Managed</div>
                </div>
                <div className="metric-card text-center">
                  <div className="text-3xl font-bold gradient-text">847%</div>
                  <div className="text-sm text-muted mt-2">Total Returns</div>
                </div>
                <div className="metric-card text-center">
                  <div className="text-3xl font-bold gradient-text">50+</div>
                  <div className="text-sm text-muted mt-2">Team Members</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-24"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-12 text-center">
            Our <span className="gradient-text">Journey</span>
          </h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent/50 to-transparent" />
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-accent -translate-x-1/2 z-10" />
                  <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'}`}>
                    <div className="card p-6">
                      <div className="text-accent font-bold text-lg mb-2">{item.year}</div>
                      <h3 className="text-xl font-semibold text-text-primary mb-2">{item.title}</h3>
                      <p className="text-muted text-sm">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-24 card p-8 md:p-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
            Ready to <span className="gradient-text">Partner</span> With Us?
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto mb-8">
            Join institutional investors who trust Titan Street Trading to deliver consistent, risk-adjusted returns.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/strategies" className="btn-primary">
              Explore Our Strategies <ArrowRight size={18} />
            </Link>
            <Link href="/performance" className="btn-secondary">
              View Performance
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
