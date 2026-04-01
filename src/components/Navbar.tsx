import { useState } from 'react';
import { Menu, X, Flower2 } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <Flower2 className="w-8 h-8 text-emerald-700" strokeWidth={1.5} />
            <span className="text-2xl font-serif font-bold text-emerald-800">Ness Çiçek</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('hero')} className="text-gray-700 hover:text-emerald-700 transition-colors font-medium">
              Anasayfa
            </button>
            <button onClick={() => scrollToSection('arrangements')} className="text-gray-700 hover:text-emerald-700 transition-colors font-medium">
              Aranjmanlar
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-emerald-700 transition-colors font-medium">
              Hakkımızda
            </button>
            <button onClick={() => scrollToSection('gallery')} className="text-gray-700 hover:text-emerald-700 transition-colors font-medium">
              Galeri
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-emerald-700 transition-colors font-medium">
              İletişim
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6 text-gray-700" /> : <Menu className="w-6 h-6 text-gray-700" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 animate-fadeIn">
            <div className="flex flex-col space-y-3">
              <button onClick={() => scrollToSection('hero')} className="text-left px-4 py-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg transition-all font-medium">
                Anasayfa
              </button>
              <button onClick={() => scrollToSection('arrangements')} className="text-left px-4 py-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg transition-all font-medium">
                Aranjmanlar
              </button>
              <button onClick={() => scrollToSection('about')} className="text-left px-4 py-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg transition-all font-medium">
                Hakkımızda
              </button>
              <button onClick={() => scrollToSection('gallery')} className="text-left px-4 py-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg transition-all font-medium">
                Galeri
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-left px-4 py-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg transition-all font-medium">
                İletişim
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
