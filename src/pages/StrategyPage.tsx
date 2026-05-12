import { Link } from 'react-router-dom'

export default function StrategyPage() {
  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-black/80 backdrop-blur-sm border-b border-white/5">
        <Link to="/" className="font-serif text-xl tracking-[0.15em] text-white hover-glow">
          APHRODITE <span className="text-white/30">STRATEGY</span>
        </Link>
        <Link to="/inquiry" className="btn-primary text-xs">
          INQUIRE
        </Link>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center pt-20">
        <div className="w-full px-8 py-24">
          <div className="max-w-4xl mx-auto">
            <div className="label text-white/30 mb-8">STRATEGY</div>
            <h1 className="heading-serif text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1] mb-8">
              Market Dominance<br />Through Precision.
            </h1>
            <p className="text-white/40 text-sm md:text-base max-w-2xl leading-relaxed">
              We engineer strategic positioning for operators who understand 
              that sustainable competitive advantage requires more than tactics. 
              It requires architectural thinking at the market level.
            </p>
          </div>
        </div>
      </section>

      {/* Strategy Areas */}
      <section className="py-32 px-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="label text-white/30 mb-6">STRATEGIC DOMAINS</div>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-16 max-w-xl">
            Every engagement begins with deep analysis.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-dark p-8">
              <div className="label text-white/30 mb-6">01</div>
              <h3 className="heading-serif text-2xl text-white mb-4">Market Positioning</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                Architectural positioning that creates unassailable market territory. 
                We identify and own category definitions that competitors cannot replicate.
              </p>
            </div>
            <div className="card-dark p-8">
              <div className="label text-white/30 mb-6">02</div>
              <h3 className="heading-serif text-2xl text-white mb-4">Competitive Intelligence</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                Deep analysis of competitive landscapes, weak signals, and 
                timing windows. The difference between winning and losing is 
                often just better information.
              </p>
            </div>
            <div className="card-dark p-8">
              <div className="label text-white/30 mb-6">03</div>
              <h3 className="heading-serif text-2xl text-white mb-4">Growth Architecture</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                Systematic approaches to compounding growth. Not hacks or tricks— 
                but engineered systems that scale predictably without proportional 
                resource increases.
              </p>
            </div>
            <div className="card-dark p-8">
              <div className="label text-white/30 mb-6">04</div>
              <h3 className="heading-serif text-2xl text-white mb-4">Exit Preparation</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                Strategic positioning for maximum valuation at exit. We architect 
                businesses that acquirers cannot ignore, not just businesses that 
                generate revenue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-8 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-white/40 text-sm mb-12 max-w-xl mx-auto">
            Strategy engagements begin with a comprehensive analysis of 
            your market position and competitive landscape.
          </p>
          <Link to="/inquiry" className="btn-primary text-xs">
            <span className="text-red-600 font-bold">INITIATE PROTOCOL</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
