export default function Partners() {
  return (
    <section id="partners" className="px-8 md:px-16 py-24 bg-neutral-950/50 border-t border-white/10">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-[20px] md:text-[24px] font-bold uppercase tracking-wider text-neutral-400 mb-12">Official Partners</h2>
        <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="text-2xl font-black uppercase tracking-widest text-white transition-opacity hover:opacity-100 cursor-pointer">Pirelli</div>
          <div className="text-2xl font-black uppercase tracking-widest text-white transition-opacity hover:opacity-100 cursor-pointer">Castrol</div>
          <div className="text-2xl font-black uppercase tracking-widest text-white transition-opacity hover:opacity-100 cursor-pointer">Sparco</div>
          <div className="text-2xl font-black uppercase tracking-widest text-white transition-opacity hover:opacity-100 cursor-pointer">Arai</div>
        </div>
      </div>
    </section>
  )
}
