import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="flex justify-between items-center px-8 md:px-16 py-8 absolute top-0 left-0 w-full z-30 pointer-events-none">
      <Link to="/" className="flex items-center gap-3 relative z-10 pointer-events-auto">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 8H24L20 16H8V8Z" fill="white" />
          <path d="M20 16L16 24H8L12 16H20Z" fill="white" />
        </svg>
        <span className="text-white font-bold uppercase tracking-[-0.04em] text-xl">Jack Sterling</span>
      </Link>
      
      <nav className="hidden md:flex gap-8 text-neutral-300 font-medium text-sm uppercase tracking-wider relative z-10 pointer-events-auto mr-8">
        <a href="/#career" className="hover:text-white transition-colors">Career</a>
        <a href="/#achievements" className="hover:text-white transition-colors">Achievements</a>
        <a href="/#gallery" className="hover:text-white transition-colors">Gallery</a>
        <a href="/#partners" className="hover:text-white transition-colors">Partners</a>
      </nav>

      <Link to="/booking" className="bg-brand-red text-white py-3 px-6 uppercase tracking-wider font-bold text-xs clip-paddock hover:bg-red-600 transition-colors relative z-10 pointer-events-auto flex-shrink-0">
        Book a Paddock Meet
      </Link>
    </header>
  )
}
