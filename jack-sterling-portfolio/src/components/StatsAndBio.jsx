export default function StatsAndBio() {
  return (
    <section className="px-8 md:px-16 py-24 text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        <div id="career">
          <h2 className="text-[32px] md:text-[42px] font-bold uppercase tracking-[-0.04em] mb-6">Career Bio</h2>
          <div className="w-12 h-1 bg-brand-red mb-8"></div>
          <p className="text-neutral-300 text-lg leading-relaxed mb-6">
            Jack Sterling is a rising British star in the 2026 F4 season, bringing raw speed and clinical precision to the track. Transitioning from a highly successful and dominant Karting career based out of Silverstone, Jack is poised to make a major impact in single-seater racing.
          </p>
          <p className="text-neutral-300 text-lg leading-relaxed">
            His aggressive yet calculated driving style has earned him multiple championships, setting a new benchmark for rookie talent entering the Formula 4 grid.
          </p>
        </div>
        
        <div id="achievements">
          <h2 className="text-[32px] md:text-[42px] font-bold uppercase tracking-[-0.04em] mb-6">Achievements</h2>
          <div className="w-12 h-1 bg-brand-red mb-8"></div>
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-bold text-xl text-brand-red">2025</span>
              <span className="text-lg font-medium flex-grow ml-4 md:ml-8">British Karting Champion</span>
              <span className="text-neutral-400 text-right">1st Overall</span>
            </div>
            
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-bold text-xl text-brand-red">2024</span>
              <span className="text-lg font-medium flex-grow ml-4 md:ml-8">Ginetta Junior Top Rookie</span>
              <span className="text-neutral-400 text-right">3rd Overall</span>
            </div>
            
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-bold text-xl text-brand-red">2023</span>
              <span className="text-lg font-medium flex-grow ml-4 md:ml-8">Rotax Max Euro Trophy</span>
              <span className="text-neutral-400 text-right">2nd Overall</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
