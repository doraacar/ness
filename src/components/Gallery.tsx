export default function Gallery() {
  const images = [
    {
      url: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=2070&auto=format&fit=crop',
      title: 'Gül Aranjmanı',
    },
    {
      url: 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?q=80&w=2070&auto=format&fit=crop',
      title: 'Zambak Buketi',
    },
    {
      url: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?q=80&w=2070&auto=format&fit=crop',
      title: 'Orkide Tasarımı',
    },
    {
      url: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?q=80&w=2070&auto=format&fit=crop',
      title: 'Papatya Aranjmanı',
    },
    {
      url: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?q=80&w=2070&auto=format&fit=crop',
      title: 'Özel Tasarım',
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-emerald-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-gray-900 mb-4">
            Tasarımlarımız
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Her biri özenle hazırlanmış, benzersiz çiçek aranjmanlarımızdan örnekler
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 aspect-square"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-xl font-serif font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {image.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
