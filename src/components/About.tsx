export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-96 md:h-full min-h-[400px] rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1487070183336-b863922373d4?q=80&w=2070&auto=format&fit=crop"
              alt="Çiçek aranjmanı"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-transparent"></div>
          </div>

          <div>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-gray-900 mb-6">
              Hakkımızda
            </h2>
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p className="text-lg">
                Ness Çiçek olarak, doğanın en güzel armağanlarını sizlerle buluşturmanın gururunu yaşıyoruz.
                İstanbul'un kalbinde, çiçek tutkumuzla her gün yeni hikayeler yazıyoruz.
              </p>
              <p className="text-lg">
                Deneyimli çiçek tasarımcılarımız, her aranjmanı özenle hazırlayarak duygularınızı en güzel
                şekilde ifade etmenize yardımcı oluyor. Taze çiçeklerimiz, her sabah özenle seçiliyor ve
                özel tasarımlarımızla hayat buluyor.
              </p>
              <p className="text-lg">
                Doğum günlerinden evlilik yıldönümlerine, açılış törenlerinden özel kutlamalara kadar
                her anınızda yanınızdayız. Çünkü biliyoruz ki, en güzel anılar çiçeklerle taçlanır.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-serif font-bold text-emerald-700">15+</div>
                <div className="text-sm text-gray-600 mt-1">Yıllık Deneyim</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-serif font-bold text-emerald-700">5000+</div>
                <div className="text-sm text-gray-600 mt-1">Mutlu Müşteri</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-serif font-bold text-emerald-700">%100</div>
                <div className="text-sm text-gray-600 mt-1">Taze Çiçek</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
