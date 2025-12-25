import { ChefHat, Leaf, Clock } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: ChefHat,
      title: 'Expert Chefs',
      description: 'Our culinary team brings decades of experience, crafting dishes that look as good as they taste using modern techniques.'
    },
    {
      icon: Leaf,
      title: 'Fresh Ingredients',
      description: 'We source locally and organically whenever possible, ensuring every bite bursts with natural, vibrant flavors.'
    },
    {
      icon: Clock,
      title: 'Timely Service',
      description: 'Punctuality is our promise. We ensure your food arrives hot, fresh, and ready to serve exactly when you need it.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Why Choose Us?</h2>
          <div className="w-20 h-1 bg-amber-600 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div 
                key={idx}
                className="text-center p-6 rounded-xl hover:shadow-xl transition-shadow duration-300 group"
              >
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-600 transition-colors duration-300">
                  <Icon className="h-8 w-8 text-amber-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-stone-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
