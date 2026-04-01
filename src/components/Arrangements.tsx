import { Heart, Gift, Calendar } from 'lucide-react';

export default function Arrangements() {
  const arrangements = [
    {
      icon: Heart,
      title: 'Günlük Taze Çiçekler',
      description: 'Her gün taze kesilen çiçeklerle hazırlanan özel aranjmanlar',
      color: 'bg-rose-50 text-rose-600',
    },
    {
      icon: Gift,
      title: 'Özel Gün Aranjmanları',
      description: 'Doğum günü, evlilik yıldönümü ve özel günleriniz için benzersiz tasarımlar',
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      icon: Calendar,
      title: 'Hızlı Teslimat',
      description: 'İstanbul genelinde aynı gün teslimat hizmeti',
      color: 'bg-amber-50 text-amber-600',
    },
  ];

  return (
    <section id="arrangements" className="py-24 bg-gradient-to-b from-white to-emerald-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-gray-900 mb-4">
            Neden Ness Çiçek?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Çiçek tutkunlarımızın özenle hazırladığı her aranjman, bir sanat eseridir
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {arrangements.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`${item.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
