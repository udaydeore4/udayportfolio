export default function DesignedByCard() {
  return (
    <div className="group relative w-56 h-56 bg-sky-500 shadow-[inset_0_0_20px_rgba(255,255,255,0.35)] flex justify-center items-center rounded-3xl before:absolute before:bg-sky-500 before:w-3 before:h-12 before:top-24 before:-right-2 before:-z-10 before:rounded-2xl before:shadow-[inset_0_0_10px_rgba(255,255,255,0.5)] overflow-visible">
      <div className="w-52 h-52 bg-neutral-900 shadow-[inset_0_0_16px_rgba(255,255,255,0.15)] flex justify-center items-center rounded-3xl">
        <div className="relative flex flex-col items-center justify-center rounded-2xl bg-neutral-900 shadow-[inset_0_0_12px_rgba(255,255,255,0.12)] w-48 h-48 overflow-hidden">
          {/* Hover glow panel */}
          <div className="absolute inset-x-3 top-8 bottom-20 rounded-xl bg-neutral-900 flex flex-col items-center justify-center text-gray-50 transition-all duration-300 opacity-0 group-hover:opacity-100 before:absolute before:w-12 before:h-12 before:bg-orange-800 before:rounded-full before:blur-xl before:top-2">
            <span className="relative z-10 text-[10px] uppercase tracking-widest text-white/70">Crafted with</span>
            <span className="relative z-10 mt-1 text-sm font-semibold text-amber-500">Passion & Code</span>
          </div>

          {/* Default content */}
          <div className="group-hover:opacity-0 transition-opacity duration-300 flex flex-col items-center justify-center">
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">Designed &</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">Developed by :)</span>
            <span className="mt-2 text-2xl font-bold tracking-tight text-white">UDAY</span>
            <span className="text-lg font-bold tracking-tight text-white">DEORE</span>
          </div>

          
        </div>
      </div>
    </div>
  );
}
