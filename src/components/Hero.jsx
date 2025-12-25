import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero-bg h-screen flex items-center justify-center text-center px-4 relative pt-20">
      <div className="max-w-4xl mx-auto text-white animate-fade-in-up">
        <p className="text-amber-400 font-bold tracking-widest uppercase mb-4 text-sm md:text-base">
          Premium Catering Services
        </p>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight drop-shadow-lg">
          Faves Cakes & Treats for <br /> <span className="italic text-amber-100">Memorable Moments</span>
        </h1>
        <p className="text-lg md:text-2xl mb-10 text-stone-200 max-w-2xl mx-auto font-light">
          From intimate gatherings to grand celebrations, we bring culinary excellence straight to your table.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#menu" 
            className="px-8 py-4 bg-white text-stone-900 font-bold rounded-full hover:bg-stone-100 transition-colors shadow-lg text-lg"
          >
            View Our Menu
          </a>
          <a 
            href="https://wa.me/09026675391" 
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-green-600 text-white font-bold rounded-full hover:bg-green-700 transition-colors shadow-lg flex items-center justify-center gap-2 text-lg"
          >
            <span>💬</span> Chat on WhatsApp
          </a>
        </div>
      </div>
      
      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/70">
        <ChevronDown className="h-10 w-10" />
      </div>
    </section>
  );
}
