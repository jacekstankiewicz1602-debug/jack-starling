export default function Booking() {
  return (
    <div className="relative z-20 min-h-screen pt-40 pb-24 px-8 md:px-16 flex items-center justify-center bg-brand-black/90 backdrop-blur-3xl">
      <div className="max-w-xl w-full glass-panel p-8 md:p-12 relative z-10">
        <h2 className="text-[32px] md:text-[42px] font-bold uppercase tracking-[-0.04em] text-white mb-4">Book a Paddock Meet</h2>
        <div className="w-12 h-1 bg-brand-red mb-8"></div>
        <p className="text-neutral-300 mb-8 leading-relaxed">
          Request an exclusive consultation for partnerships, media appearances, or VIP paddock access for the upcoming F4 season.
        </p>
        
        <form className="flex flex-col gap-6" onSubmit={(e) => { e.preventDefault(); alert("Booking request sent!"); }}>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold uppercase tracking-wider text-neutral-400">Name</label>
            <input type="text" className="bg-white/5 border border-white/10 p-3 text-white focus:outline-none focus:border-brand-red transition-colors" required />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold uppercase tracking-wider text-neutral-400">Email</label>
            <input type="email" className="bg-white/5 border border-white/10 p-3 text-white focus:outline-none focus:border-brand-red transition-colors" required />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold uppercase tracking-wider text-neutral-400">Inquiry Type</label>
            <select className="bg-white/5 border border-white/10 p-3 text-white focus:outline-none focus:border-brand-red transition-colors" required>
              <option value="partnership" className="text-brand-black">Partnership</option>
              <option value="media" className="text-brand-black">Media Appearance</option>
              <option value="vip" className="text-brand-black">VIP Experience</option>
            </select>
          </div>
          <button type="submit" className="bg-brand-red text-white py-4 px-10 uppercase tracking-wider font-bold text-sm clip-paddock hover:bg-red-600 transition-colors mt-4">
            Submit Request
          </button>
        </form>
      </div>
    </div>
  )
}
