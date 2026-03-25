import Hero from '../components/Hero'
import BottomWidget from '../components/BottomWidget'
import StatsAndBio from '../components/StatsAndBio'
import Gallery from '../components/Gallery'
import Partners from '../components/Partners'

export default function Home() {
  return (
    <>
      <div className="relative z-10 h-screen w-full pointer-events-none">
        <Hero />
        <BottomWidget />
      </div>
      
      <div className="relative z-20 bg-brand-black/90 backdrop-blur-3xl border-t border-white/10 pt-16 mt-[-1px]">
        <StatsAndBio />
        <Gallery />
        <Partners />
        
        <footer className="px-8 md:px-16 py-12 border-t border-white/10 mt-16 text-center text-neutral-500 text-sm">
          <p className="uppercase tracking-wider">&copy; 2026 Jack Sterling Racing. All Rights Reserved.</p>
        </footer>
      </div>
    </>
  )
}
