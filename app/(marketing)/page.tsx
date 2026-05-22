export default function HomePage() {
  return (
    <div className="bg-surface">
      {/* Hero Section */}
      <section className="relative pt-0 pb-0 overflow-hidden">
        <div className="w-full relative z-10">
          <img 
            src="/images/hero_home.png" 
            alt="Ela Cwynar-Budzińska - O komunikacji po ludzku" 
            className="w-full h-auto object-cover max-h-[90vh]"
          />
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-heading mb-12 italic">
            Dlaczego to, co działa w korporacji, uratuje Twój dom i odwrotnie?
          </h2>
          <p className="text-lg text-on-surface-variant leading-relaxed">
            Mechanizmy są te same. Nasze życie nie dzieli się na szczelne przedziały. Problemy z domu zabieramy do pracy, a stres z biura przenosimy do sypialni. Ty jesteś mostem między tymi światami.
          </p>
        </div>
      </section>
    </div>
  );
}
