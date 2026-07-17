export default function StatsSection() {
  const stats = [
    { value: '20+', label: "Membre de l'équipe", icon: '👥' },
    { value: '90+', label: 'Avis des clients', icon: '📦' },
    { value: '100+', label: 'Projet réalisé', icon: '🚚' },
    { value: '96+', label: 'Prix remportés', icon: '📄' },
  ];

  return (
    <section className="relative py-12 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("/images/landing/hero/9.jpeg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed', // Optional: creates parallax effect
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-navy/70" /> {/* Navy overlay with 70% opacity */}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((item) => (
            <div
              key={item.label}
              className="bg-white/90 backdrop-blur-sm border border-white/20 rounded-xl shadow-lg px-8 py-6 flex flex-col items-center justify-center text-center transform hover:scale-105 transition-transform duration-300"
            >
              <div className="text-4xl mb-3">{item.icon}</div>
              <div className="text-3xl font-bold text-navy mb-1">
                {item.value}
              </div>
              <div className="text-sm text-gray-600 font-medium">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}