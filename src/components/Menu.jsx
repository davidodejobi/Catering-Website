import { Plus, ChefHat } from 'lucide-react';
import { useState } from 'react';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');

  const menuItems = [
    {
      id: 1,
      name: 'Artisan Platters',
      image: 'https://images.unsplash.com/photo-1546241072-48010ad2862c?auto=format&fit=crop&w=800&q=80',
      description: 'A curated selection of fine cheeses, cured meats, fruits, and nuts arranged beautifully.',
      price: '$15/pp',
      category: 'All'
    },
    {
      id: 2,
      name: 'Gourmet Entrées',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
      description: 'Grilled salmon with asparagus, filet mignon, or handcrafted pasta dishes tailored to your event.',
      price: '$25/pp',
      category: 'All'
    },
    {
      id: 3,
      name: 'Decadent Desserts',
      image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80',
      description: 'Miniature tarts, chocolate mousse cups, and custom cakes to end the night sweetly.',
      price: '$8/pp',
      category: 'All'
    },
    {
      id: 4,
      name: 'Craft Beverages',
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
      description: 'Signature cocktails, mocktails, and premium wine selection service.',
      price: '$12/pp',
      category: 'All'
    },
    {
      id: 5,
      name: 'Full Buffet Setup',
      image: 'https://images.unsplash.com/photo-1605493666453-7647240c5f42?auto=format&fit=crop&w=800&q=80',
      description: 'Complete setup with chafing dishes, servers, and a wide variety of cuisines.',
      price: 'Custom Quote',
      category: 'All'
    }
  ];

  const orderItem = (itemName) => {
    const phoneNumber = '09026675391';
    const text = `Hi, I am interested in ordering the *${itemName}* from your menu. Can you please provide more details?`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="menu" className="py-20 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="mb-4 md:mb-0">
            <span className="text-amber-600 font-bold uppercase tracking-wide">Our Menu</span>
            <h2 className="text-4xl font-bold text-stone-900 mt-2">Signature Selections</h2>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button className="px-4 py-2 bg-stone-900 text-white rounded-full text-sm font-bold shadow-md">
              All
            </button>
            <button className="px-4 py-2 bg-white text-stone-600 hover:bg-amber-50 rounded-full text-sm font-bold shadow-sm transition-colors">
              Weddings
            </button>
            <button className="px-4 py-2 bg-white text-stone-600 hover:bg-amber-50 rounded-full text-sm font-bold shadow-sm transition-colors">
              Corporate
            </button>
            <button className="px-4 py-2 bg-white text-stone-600 hover:bg-amber-50 rounded-full text-sm font-bold shadow-sm transition-colors">
              Parties
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <div 
              key={item.id}
              className="menu-card group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg"
            >
              <img 
                src={item.image} 
                alt={item.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-white text-2xl font-serif font-bold mb-1">{item.name}</h3>
                <p className="text-stone-300 text-sm mb-4 line-clamp-2">{item.description}</p>
                <div className="flex justify-between items-center border-t border-white/20 pt-4">
                  <span className="text-amber-400 font-bold text-lg">Starts at {item.price}</span>
                  <button 
                    onClick={() => orderItem(item.name)}
                    className="bg-white/20 hover:bg-white text-white hover:text-black p-2 rounded-full backdrop-blur-sm transition-all"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* CTA Card */}
          <div className="group relative h-80 rounded-2xl overflow-hidden bg-amber-600 flex flex-col items-center justify-center p-8 text-center shadow-lg">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/food.png')]"></div>
            <ChefHat className="w-16 h-16 text-white mb-4" />
            <h3 className="text-white text-2xl font-serif font-bold mb-2">Have a specific idea?</h3>
            <p className="text-amber-100 mb-6">We love creating custom menus for unique themes and dietary requirements.</p>
            <a 
              href="#contact" 
              className="bg-white text-amber-600 px-6 py-3 rounded-full font-bold hover:shadow-lg hover:scale-105 transition-all"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
