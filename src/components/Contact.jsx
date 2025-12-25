import { MessageCircle, Instagram, Mail, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventDate: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:hello@savorandgather.com?subject=New Inquiry from Website&body=Name: ${formData.name}%0DPhone: ${formData.phone}%0DEvent Date: ${formData.eventDate}%0DMessage: ${formData.message}`;
  };

  return (
    <section id="contact" className="py-20 bg-stone-900 text-white relative overflow-hidden">
      {/* Decorative bg circle */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600 rounded-full filter blur-[100px] opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <span className="text-amber-500 font-bold uppercase tracking-wide">Get in Touch</span>
              <h2 className="text-4xl font-serif font-bold mt-2 mb-6">Ready to Plan Your Menu?</h2>
              <p className="text-stone-400 text-lg leading-relaxed">
                Reach out to us directly to discuss your event. We are most responsive via WhatsApp for quick quotes and menu consultations.
              </p>
            </div>

            <div className="space-y-6">
              <a 
                href="https://wa.me/09026675391" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors group cursor-pointer border border-white/10"
              >
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">WhatsApp Us</h4>
                  <p className="text-stone-400">Instant replies & Easy ordering</p>
                </div>
                <ArrowRight className="w-5 h-5 ml-auto text-stone-500 group-hover:text-white transition-colors" />
              </a>

              <a 
                href="https://instagram.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors group cursor-pointer border border-white/10"
              >
                <div className="w-12 h-12 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Instagram className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">DM on Instagram</h4>
                  <p className="text-stone-400">See our latest events</p>
                </div>
                <ArrowRight className="w-5 h-5 ml-auto text-stone-500 group-hover:text-white transition-colors" />
              </a>

              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="w-12 h-12 bg-stone-700 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Email Us</h4>
                  <p className="text-stone-400">hello@savorandgather.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl text-stone-900 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-stone-600 mb-1">Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-stone-100 border-none rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-600 mb-1">Phone</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-stone-100 border-none rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none"
                    placeholder="+1 234..."
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-600 mb-1">Event Date</label>
                <input 
                  type="date" 
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  className="w-full bg-stone-100 border-none rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-600 mb-1">Message</label>
                <textarea 
                  rows="4" 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-stone-100 border-none rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none"
                  placeholder="Tell us about your event..."
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-stone-900 text-white font-bold py-4 rounded-lg hover:bg-stone-800 transition-colors shadow-lg"
              >
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
