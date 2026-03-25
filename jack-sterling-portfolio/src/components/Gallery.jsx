export default function Gallery() {
  const images = [
    "/gallery-1.png",
    "/gallery-2.png",
    "/gallery-3.png"
  ];

  return (
    <section id="gallery" className="px-8 md:px-16 py-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[32px] md:text-[42px] font-bold uppercase tracking-[-0.04em] mb-6 text-white text-center">Season Gallery</h2>
        <div className="w-12 h-1 bg-brand-red mb-16 mx-auto"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {images.map((src, i) => (
            <div key={i} className="group relative overflow-hidden aspect-[4/5] bg-neutral-900 clip-paddock">
              <img src={src} alt="Gallery Motorsport" className="object-cover w-full h-full opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-0 border border-white/10 m-4 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
