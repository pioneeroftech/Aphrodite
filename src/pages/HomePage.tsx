import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { CardNetwork, CardOperatorDossier, CardInfrastructure } from '../components/Cards'

export default function HomePage() {
  const [isMuted, setIsMuted] = useState(false)

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section - Fullscreen Background */}
      <section className="relative min-h-screen flex flex-col items-center justify-center">
        {/* Fullscreen Background Image */}
        <div className="fixed inset-0 z-0">
          <img 
            src="/blackhole-eye.png" 
            alt=""
            className="w-full h-full object-cover object-center border border-white/10"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        {/* Navbar - on top of everything */}
        <Navbar />
        
        {/* Hero Content - on top of overlay */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8 text-center">
          <div className="label text-white/40 mb-8 animate-fade-in">
            APHRODITE
          </div>
          <h1 className="heading-serif text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-[1.1] animate-fade-in-up">
            Where Artificial Intelligence
            <br />
            Meets Market Dominance
          </h1>
          <p className="text-white/50 text-sm md:text-base max-w-xl mx-auto mb-12 leading-relaxed animate-fade-in-up delay-200">
            Elite automation systems and digital marketing infrastructure 
            for operators who compound authority and capture market share.
          </p>
          <div className="animate-fade-in-up delay-300">
            <Link to="/inquiry" className="btn-primary">
              <span className="text-red-600 font-bold">INITIATE PROTOCOL</span>
            </Link>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10">
          <div className="w-px h-16 bg-white/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-white/50 animate-scroll-down" />
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-0 px-0 bg-black relative z-10 flex items-center justify-center">
        <div className="w-full max-w-2xl bg-black relative">
          <video
            src="https://res.cloudinary.com/dk4p1gulb/video/upload/q_60,f_auto,w_960/Untitled_Video_udldc0.mp4"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className="w-full h-auto object-cover border border-white/20"
          />
          {/* Watermark cover */}
          <div className="absolute bottom-2 right-2 w-20 h-8 bg-black" />
          
          {/* Mute Toggle Button */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="absolute bottom-4 left-4 w-10 h-10 flex items-center justify-center bg-black/50 border border-white/20 hover:bg-black/70 transition-colors"
            aria-label={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? (
              <svg className="w-4 h-4 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            ) : (
              <svg className="w-4 h-4 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            )}
          </button>
        </div>
      </section>

      {/* The Network Section */}
      <section className="py-32 px-8 relative z-10 bg-black">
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

      {/* operator Dossiers Section */}
      <section className="py-32 px-8 border-t border-white/5 relative z-10 bg-black">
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

      {/* The Infrastructure Section */}
      <section className="py-32 px-8 border-t border-white/5 relative z-10 bg-black">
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

      <Footer />
    </div>
  )
}
