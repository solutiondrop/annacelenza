import React, { useState } from 'react';
import { Mail, Loader2 } from 'lucide-react';
import { FadeIn } from './FadeIn';

export const Contact: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <section className="py-32 bg-primary text-white text-center relative overflow-hidden">
      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` 
        }}
      ></div>
      
      {/* Subtle Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary to-[#1e3f63] opacity-90"></div>

      <div className="container mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <FadeIn delay={0}>
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-sans font-bold mb-8">Get in Touch</h2>
            <p className="text-lg md:text-xl text-white/80 mb-12 leading-relaxed font-light">
              For speaking engagements, media inquiries, or event bookings, please contact Anna directly.
            </p>
            <button 
              onClick={handleClick}
              className="group relative inline-flex items-center bg-accent text-white px-10 py-4 rounded-lg font-bold text-lg shadow-lg hover:bg-orange-600 hover:shadow-glow-orange transition-all transform hover:-translate-y-1 active:scale-95 duration-300"
              disabled={loading}
            >
              <span className={`flex items-center transition-opacity duration-300 ${loading ? 'opacity-0' : 'opacity-100'}`}>
                <Mail size={20} className="mr-3 group-hover:scale-110 transition-transform" />
                Contact Anna
              </span>
              {loading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 size={24} className="animate-spin" />
                </div>
              )}
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};