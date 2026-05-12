import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-8 py-12">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-12">
          <span className="font-serif text-lg tracking-[0.15em] text-white/70">
            APHRODITE
          </span>
          <div className="flex items-center gap-8">
            <Link to="/strategy" className="label text-white/30 hover:text-white/60 transition-colors">
              STRATEGY
            </Link>
            <Link to="/systems" className="label text-white/30 hover:text-white/60 transition-colors">
              SYSTEMS
            </Link>
            <Link to="/intel" className="label text-white/30 hover:text-white/60 transition-colors">
              INTEL
            </Link>
            <Link to="/collective" className="label text-white/30 hover:text-white/60 transition-colors">
              COLLECTIVE
            </Link>
          </div>
        </div>
        <div className="label text-white/20">
          © 2025 APHRODITE. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  )
}
