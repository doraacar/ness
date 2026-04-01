import { ArrowRight, Check } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="order-1 lg:order-1 flex flex-col justify-center text-center lg:text-left">
            <div className="lg:bg-transparent">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-gray-900 mb-6 leading-tight animate-fadeInUp">
                Duygularınızı Çiçeklerle Anlatın
              </h1>
              <p className="text-lg sm:text-xl text-gray-700 mb-8 lg:max-w-lg leading-relaxed animate-fadeInUp font-light mx-auto lg:mx-0" style={{ animationDelay: '0.2s' }}>
                Ness Çiçek ile en taze ve en özel tasarımlar kapınızda
              </p>

              <button
                onClick={scrollToContact}
                className="group bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-all transform hover:scale-105 shadow-lg hover:shadow-2xl animate-fadeInUp inline-flex items-center space-x-2 w-full sm:w-auto justify-center mx-auto lg:mx-0"
                style={{ animationDelay: '0.4s' }}
              >
                <span>Hemen Sipariş Ver</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                <div className="flex items-center space-x-3 justify-center lg:justify-start">
                  <div className="bg-emerald-100 rounded-full p-2">
                    <Check className="w-5 h-5 text-emerald-700" />
                  </div>
                  <span className="text-sm sm:text-base text-gray-700 font-medium">Günlük Taze Çiçekler</span>
                </div>
                <div className="flex items-center space-x-3 justify-center lg:justify-start">
                  <div className="bg-emerald-100 rounded-full p-2">
                    <Check className="w-5 h-5 text-emerald-700" />
                  </div>
                  <span className="text-sm sm:text-base text-gray-700 font-medium">Hızlı Teslimat</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="order-2 lg:order-2 flex justify-center lg:justify-end mt-12 lg:mt-0">
            <div className="relative w-full max-w-md lg:max-w-none">
              {/* Main Image Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:shadow-3xl animate-fadeIn"
                   style={{ animationDelay: '0.3s' }}>
                <div className="aspect-square overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=2070&auto=format&fit=crop"
                    alt="Çiçek aranjmanı"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* Soft Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-emerald-900/10 pointer-events-none"></div>
              </div>

              {/* Floating Badge */}
              <div className="absolute bottom-0 sm:-bottom-4 right-0 sm:-right-4 bg-white rounded-full shadow-2xl p-5 sm:p-5 border-4 border-emerald-600 transform hover:scale-110 transition-transform duration-300 animate-bounce-subtle"
                   style={{ animationDelay: '0.2s', zIndex: 10 }}>
                <div className="text-center">
                  <div className="text-emerald-700 font-bold text-sm">24/7</div>
                  <div className="text-gray-900 font-serif font-bold text-sm whitespace-nowrap">Taze Teslimat</div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-8 -left-8 w-24 h-24 bg-emerald-100 rounded-full opacity-40 blur-2xl"></div>
              <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-rose-100 rounded-full opacity-30 blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
    </section>
  );
}
