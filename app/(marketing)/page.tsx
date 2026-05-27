export default function MarketingPage() {
  return (
    <main className="flex-grow flex flex-col">
      <section className="relative px-4 py-24 sm:py-32 lg:py-40 bg-white flex-grow flex items-center justify-center overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50 via-white to-white"></div>
        
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8">
            Cześć! To moja <span className="text-primary-600">nowa strona</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Odkryj nowoczesne podejście do tworzenia aplikacji webowych. Czysty kod, wyjątkowy design i niesamowita wydajność w jednym miejscu.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="rounded-full bg-primary-600 px-8 py-4 text-white font-semibold shadow-lg hover:bg-indigo-700 hover:shadow-xl transition-all active:scale-95">
              Rozpocznij teraz
            </button>
            <button className="rounded-full bg-white px-8 py-4 text-slate-900 font-semibold shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50 transition-all active:scale-95">
              Dowiedz się więcej
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
