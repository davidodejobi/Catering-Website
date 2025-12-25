import { useState, useEffect } from 'react';
import { Menu, X, UtensilsCrossed } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const scrollToTop = () => window.scrollTo(0, 0);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'shadow-md bg-white/95' : 'shadow-sm bg-white/95'} backdrop-blur-sm`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            className="flex-shrink-0 flex items-center gap-2 cursor-pointer" 
            onClick={scrollToTop}
          >
            <UtensilsCrossed className="h-8 w-8 text-amber-600" />
            <span className="font-serif text-2xl font-bold text-stone-900">Faves Cakes & Treats</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#about" className="text-stone-600 hover:text-amber-600 font-medium transition-colors">About</a>
            <a href="#menu" className="text-stone-600 hover:text-amber-600 font-medium transition-colors">Menu</a>
            <a href="#testimonials" className="text-stone-600 hover:text-amber-600 font-medium transition-colors">Testimonials</a>
            <a 
              href="#contact" 
              className="bg-amber-600 text-white px-5 py-2.5 rounded-full font-bold hover:bg-amber-700 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <span>Book Now</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={toggleMenu}
              className="text-stone-600 hover:text-amber-600 focus:outline-none"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-stone-100">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a 
              href="#about" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-stone-600 hover:bg-amber-50 hover:text-amber-600 rounded-md text-lg font-medium"
            >
              About
            </a>
            <a 
              href="#menu" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-stone-600 hover:bg-amber-50 hover:text-amber-600 rounded-md text-lg font-medium"
            >
              Menu
            </a>
            <a 
              href="#testimonials" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-stone-600 hover:bg-amber-50 hover:text-amber-600 rounded-md text-lg font-medium"
            >
              Testimonials
            </a>
            <a 
              href="#contact" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-amber-600 font-bold"
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
