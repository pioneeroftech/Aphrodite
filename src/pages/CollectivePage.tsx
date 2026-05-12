import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { CardNetwork, CardOperatorDossier, CardInfrastructure } from '../components/Cards'

export default function CollectivePage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      {/* Hero Section */}
      <section className="min-h-[70vh] flex flex-col items-center justify-center px-8 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="label text-white/30 mb-8">
            THE COLLECTIVE
          </div>
          <h1 className="heading-serif text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-[1.1]">
            The Collective.
          </h1>
          <p className="text-white/40 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            An elite ecosystem of sovereign operators and high-leverage systems. 
            We don't work with everyone. We work with operators who understand 
            that compounding returns require precision.
          </p>
          <div className="mt-12">
            <Link to="/inquiry" className="btn-primary">
              <span className="text-red-600 font-bold">INITIATE PROTOCOL</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Network Section */}
      <section className="py-32 px-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="label text-white/30 mb-6">THE NETWORK</div>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-16 max-w-xl">
            Tier-1 operators and institutional-grade systems.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CardNetwork
              number="01"
              title="Tier 1 Private Equity"
              description="Institutional capital structures and deal flow optimization for PE firms managing $500M+ AUM."
            />
            <CardNetwork
              number="02"
              title="Global SaaS Leaders"
              description="Enterprise-grade growth systems for B2B SaaS companies with $10M+ ARR seeking market dominance."
            />
            <CardNetwork
              number="03"
              title="Ultra-High-Net-Worth"
              description="Sovereign wealth management and personal branding systems for individuals with $50M+ net worth."
            />
            <CardNetwork
              number="04"
              title="Advanced R&D"
              description="Cutting-edge AI and automation research partnerships for organizations pushing technological boundaries."
            />
          </div>
        </div>
      </section>

      {/* Operator Dossiers Section */}
      <section className="py-32 px-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="label text-white/30 mb-6">OPERATOR DOSSIERS</div>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-16 max-w-xl">
            Confidential operations. Verified outcomes.
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <CardOperatorDossier operatorId="01" />
            <CardOperatorDossier operatorId="02" />
            <CardOperatorDossier operatorId="03" />
          </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="py-32 px-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="label text-white/30 mb-6">THE INFRASTRUCTURE</div>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-16 max-w-xl">
            Operatives and architects of scale.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CardInfrastructure
              title="Performance Operators"
              description="Elite marketers and copywriters who understand demand generation at institutional levels."
              tags={['DIRECT RESPONSE', 'BRAND STRATEGY', 'CONVERSION OPTIMIZATION']}
            />
            <CardInfrastructure
              title="Core Developers"
              description="Systems architects and AI engineers building proprietary automation infrastructure."
              tags={['AI AGENTS', 'SYSTEM INTEGRATION', 'SCALABLE INFRA']}
            />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-32 px-8 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-serif text-3xl md:text-4xl text-red-600 font-bold mb-6">
            Initiate Protocol
          </h2>
          <p className="text-white/40 text-sm mb-12 max-w-lg mx-auto">
            Access is strictly curated. We evaluate every inquiry personally 
            to ensure alignment between operators.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/inquiry" className="btn-primary">
              SUBMIT CREDENTIALS
            </Link>
            <button className="btn-primary text-xs">
              INQUIRE FOR ENTRY
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
