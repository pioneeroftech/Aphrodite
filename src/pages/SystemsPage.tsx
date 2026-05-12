import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { CardService } from '../components/Cards'

export default function SystemsPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      {/* Hero Section */}
      <section className="min-h-[70vh] flex flex-col items-center justify-center px-8 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="label text-white/30 mb-8">
            SYSTEMS
          </div>
          <h1 className="heading-serif text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-[1.1]">
            Engineered for Scale.
          </h1>
          <p className="text-white/40 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            We deploy high-leverage systems designed to compound authority 
            and dominate market share. Every component is engineered for 
            maximum compounding returns.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CardService
              number="01"
              title="AI Agent Development & Automation"
              description="Custom AI agents that handle complex workflows, customer interactions, and decision-making processes at scale. Built for operations that require 24/7 execution without human bottlenecks."
              specs={[
                'TARGET PERSONA: Operations leaders, CTOs, Founders',
                'PLATFORM SCOPE: Web, Mobile, API, Internal tools',
                'DELIVERY: Custom agent architecture + integration',
                'TIMELINE: 4-12 weeks depending on complexity',
              ]}
            />
            <CardService
              number="02"
              title="Performance Advertising & Lead Gen"
              description="Data-driven customer acquisition systems that scale profitably. We engineer funnels that turn ad spend into predictable revenue streams with measurable ROI at every touchpoint."
              specs={[
                'TARGET PERSONA: Growth-stage startups, PE portfolio companies',
                'PLATFORM SCOPE: Meta, Google, LinkedIn, TikTok',
                'DELIVERY: Full-funnel strategy + creative + optimization',
                'MINIMUM AD SPEND: $50K/month recommended',
              ]}
            />
            <CardService
              number="03"
              title="High-Level Client Acquisition Systems"
              description="Premium positioning and outbound systems for companies selling to decision-makers. We architect the path from cold outreach to closed deal with precision timing."
              specs={[
                'TARGET PERSONA: Enterprise SaaS, Professional services',
                'PLATFORM SCOPE: LinkedIn, Email, Cold outreach',
                'DELIVERY: Full ICP strategy + sequence + creative',
                'AVG DEAL SIZE: $50K+ for ideal fit',
              ]}
            />
            <CardService
              number="04"
              title="Business Process Automation"
              description="End-to-end automation of operational workflows. We map, optimize, and systematize every process that doesn't require human judgment, freeing your team for strategic work."
              specs={[
                'TARGET PERSONA: Ops-heavy businesses, Agencies, Studios',
                'PLATFORM SCOPE: Internal systems + integrations',
                'DELIVERY: Process audit + automation build + handoff',
                'TYPICAL SAVINGS: 20-40 hours/week recovered',
              ]}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-8 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-white/40 text-sm mb-12 max-w-xl mx-auto">
            Every system is custom-engineered for your specific context. 
            No templates. No shortcuts. Only precision.
          </p>
          <Link to="/inquiry" className="btn-primary">
            <span className="text-red-600 font-bold">INITIATE PROTOCOL</span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
