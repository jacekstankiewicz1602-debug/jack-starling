import { Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function BottomWidget() {
  return (
    <div className="absolute bottom-8 md:bottom-16 left-8 md:left-16 z-10 glass-panel p-6 w-[320px] sm:w-[380px] pointer-events-auto">
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none rounded-sm" />
      <h3 className="text-white font-bold uppercase tracking-wide text-lg mb-2 relative z-10">Book a Paddock Meet</h3>
      <p className="text-neutral-300 text-sm mb-6 relative z-10 leading-relaxed">
        Schedule an exclusive consultation regarding partnerships or media appearances for the 2026 season.
      </p>
      
      <Link to="/booking" className="bg-white text-brand-black w-full py-4 px-6 uppercase tracking-wider font-bold text-sm clip-paddock hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 relative z-10">
        <Phone size={16} fill="black" />
        Book a Call
      </Link>
    </div>
  )
}
