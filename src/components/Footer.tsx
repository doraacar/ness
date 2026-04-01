import { Flower2, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-emerald-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Flower2 className="w-8 h-8" strokeWidth={1.5} />
              <span className="text-2xl font-serif font-bold">Ness Çiçek</span>
            </div>
            <p className="text-emerald-100 leading-relaxed">
              Duygularınızı en güzel çiçeklerle ifade edin. İstanbul'un en özel çiçekçisi.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">İletişim</h3>
            <div className="space-y-2 text-emerald-100">
              <p>Florya, İstanbul</p>
              <p>+90 555 123 45 67</p>
              <p>info@nesscicek.com</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Bizi Takip Edin</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-emerald-800 hover:bg-emerald-700 p-3 rounded-full transition-all transform hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-emerald-800 hover:bg-emerald-700 p-3 rounded-full transition-all transform hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-emerald-800 hover:bg-emerald-700 p-3 rounded-full transition-all transform hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-emerald-800 pt-8 text-center text-emerald-100">
          <p>&copy; {new Date().getFullYear()} Ness Çiçek. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}
