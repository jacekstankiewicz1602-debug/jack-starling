export default function Hero() {
  return (
    <section className="absolute inset-0 flex flex-col justify-start pt-[25vh] px-8 md:px-16 z-10 pointer-events-none">
      <div className="max-w-3xl pointer-events-auto">
        <h1 className="text-[42px] md:text-[64px] font-bold uppercase tracking-[-0.04em] leading-[0.9] text-white mb-6">
          Driven By<br />Precision
        </h1>
        <button className="bg-brand-red text-white py-4 px-10 uppercase tracking-wider font-bold text-sm clip-paddock hover:bg-red-600 transition-colors inline-block mt-4">
          View Season Stats
        </button>
      </div>
    </section>
  )
}
