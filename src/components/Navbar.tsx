import { Link } from 'react-router-dom'

interface NavbarProps {
  logoText?: string
}

export default function Navbar({ logoText = 'APHRODITE' }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6">
      <div className="flex items-center gap-12">
        <Link 
          to="/"
          className="font-serif text-xl tracking-[0.15em] text-white hover-glow"
        >
          {logoText}
        </Link>
        <div className="hidden lg:flex items-center gap-8">
          <Link
            to="/strategy"
            className="label text-white/50 hover:text-white link-underline transition-colors duration-300"
          >
            STRATEGY
          </Link>
          <Link
            to="/systems"
            className="label text-white/50 hover:text-white link-underline transition-colors duration-300"
          >
            SYSTEMS
          </Link>
          <Link
            to="/collective"
            className="label text-white/50 hover:text-white link-underline transition-colors duration-300"
          >
            COLLECTIVE
          </Link>
          <Link
            to="/intel"
            className="label text-white/50 hover:text-white link-underline transition-colors duration-300"
          >
            INTEL
          </Link>
        </div>
      </div>
      <Link to="/inquiry" className="btn-primary text-xs">
        INQUIRE
      </Link>
    </nav>
  )
}
