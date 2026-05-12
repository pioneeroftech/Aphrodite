import { Link } from 'react-router-dom'

export default function IntelPage() {
  return (
    <div className="min-h-screen bg-black">
      {/* Fullscreen Background Hero */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Fullscreen Background Image */}
        <div className="fixed inset-0 z-0">
          <img 
            src="/blackhole-eye.png" 
            alt=""
            className="w-full h-full object-cover object-center"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        {/* Header - on top of overlay */}
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6">
          <Link to="/" className="font-serif text-xl tracking-[0.2em] text-white hover-glow">
            APHRODITE
          </Link>
          <nav className="hidden lg:flex items-center gap-8">
            <Link to="/strategy" className="label text-white/40 hover:text-white transition-colors">
              STRATEGY
            </Link>
            <Link to="/systems" className="label text-white/40 hover:text-white transition-colors">
              SYSTEMS
            </Link>
            <Link to="/collective" className="label text-white/40 hover:text-white transition-colors">
              COLLECTIVE
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <button className="label text-white/40 hover:text-white transition-colors">
              SUBSCRIBE
            </button>
            <div className="w-8 h-8 border border-white/20 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>
        </header>

        {/* Hero Content - centered */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8 text-center">
          <div className="label text-white/40 mb-6">INTEL</div>
          <h1 className="heading-serif text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1] mb-8">
            Private Strategic<br />Intelligence
          </h1>
          <p className="text-white/50 text-sm md:text-base max-w-lg leading-relaxed mb-6">
            Precision insights over noise. Our intelligence division 
            curates high-signal market intelligence exclusively for 
            elite operators who require edge over competition.
          </p>
          <p className="text-white/40 text-sm leading-relaxed max-w-md">
            Curated signals. Institutional-grade analysis. 
            Actionable intelligence delivered at the speed of markets.
          </p>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-32 px-8 border-t border-white/5 relative z-10 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <div className="label text-white/30 mb-6">ACCESS RESTRICTED</div>
          <h2 className="heading-serif text-3xl md:text-4xl text-white/60 mb-8">
            Intelligence reports are reserved<br />for verified operators.
          </h2>
          <p className="text-white/30 text-sm max-w-lg mx-auto mb-12">
            Submit your credentials to request access to the Aphrodite Intelligence Division.
          </p>
          <Link to="/inquiry" className="btn-primary text-xs">
            REQUEST ACCESS
          </Link>
        </div>
      </section>
    </div>
  )
}
