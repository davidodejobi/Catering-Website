import { Quote, Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      text: 'The food was absolutely stunning! Everyone at our wedding kept talking about the hors d\'oeuvres. Faves Cakes & Treats made our day effortless.',
      author: 'Sarah Jenkins',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80',
      rating: 5
    },
    {
      id: 2,
      text: 'Professional, punctual, and delicious. We hired them for our corporate holiday party and they handled the crowd perfectly.',
      author: 'Michael Chen',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80',
      rating: 5
    },
    {
      id: 3,
      text: 'I was worried about dietary restrictions, but they provided amazing gluten-free options that didn\'t taste like "diet food". Highly recommended!',
      author: 'Emma Wilson',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80',
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-600 font-bold uppercase tracking-wide">Testimonials</span>
          <h2 className="text-4xl font-bold text-stone-900 mt-2">Happy Clients</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-stone-50 p-8 rounded-2xl border border-stone-100 relative shadow-sm"
            >
              <div className="absolute -top-4 left-8 bg-amber-600 text-white p-2 rounded-lg">
                <Quote className="w-6 h-6" />
              </div>
              <p className="text-stone-600 italic mb-6 mt-4">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-stone-300 rounded-full overflow-hidden">
                  <img src={testimonial.image} alt={testimonial.author} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900">{testimonial.author}</h4>
                  <div className="flex text-amber-500">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
