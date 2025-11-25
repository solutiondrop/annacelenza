import React, { useState } from 'react';
import { ArrowRight, BookOpen, Quote, Loader2 } from 'lucide-react';
import { FadeIn } from './FadeIn';

interface HeroProps {
  onLearnMore?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onLearnMore }) => {
  const [loading, setLoading] = useState<{primary: boolean; secondary: boolean}>({
    primary: false,
    secondary: false
  });

  const handleLoading = (type: 'primary' | 'secondary') => {
    setLoading(prev => ({ ...prev, [type]: true }));
    
    if (type === 'secondary' && onLearnMore) {
      setTimeout(() => {
        setLoading(prev => ({ ...prev, [type]: false }));
        onLearnMore();
      }, 800);
    } else {
      setTimeout(() => {
        setLoading(prev => ({ ...prev, [type]: false }));
      }, 2000);
    }
  };

  return (
    <section className="relative w-full pt-32 md:pt-44 pb-24 md:pb-36 overflow-hidden">
      {/* Background Split with Editorial Vibe */}
      <div className="absolute inset-0 -z-10 h-full w-full">
        {/* Cream top section with subtle radial gradient for depth */}
        <div className="absolute inset-0 bg-[#fffbf6] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#fffcf9] to-[#fffbf6]"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-16 relative">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-12 md:gap-24">
          
          {/* Left Column: Book Cover (Editorial Treatment) */}
          <div className="w-full md:w-5/12 flex justify-center md:justify-end relative z-10 mt-4 md:mt-0 order-first md:order-none">
            <FadeIn direction="right" delay={200} className="relative group">
              {/* Book Container with rotation and deep shadow */}
              <div 
                className="relative w-[260px] md:w-[400px] aspect-[2/3] bg-white rounded-lg transform transition-all duration-700 rotate-2 hover:rotate-0 shadow-2xl hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.25)] hover:-translate-y-2 border border-gray-100 cursor-pointer"
                onClick={onLearnMore}
              >
                 {/* Spine effect highlight */}
                 <div className="absolute top-0 left-0 w-1.5 h-full bg-white/20 z-20 pointer-events-none rounded-l-lg"></div>
                 <div className="absolute top-0 left-2 w-[1px] h-full bg-black/5 z-20 pointer-events-none"></div>
                 
                <img 
                  src="https://picsum.photos/800/1200?random=10" 
                  alt="Cover of On the Record: Music That Changed America"
                  className="w-full h-full object-cover rounded-lg" 
                />
                
                {/* Placeholder visual aid */}
                <div className="absolute inset-0 flex items-center justify-center bg-primary/10 text-primary font-bold text-center p-4 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg backdrop-blur-sm">
                   View Book Details
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Content */}
          <div className="w-full md:w-7/12 pt-2 md:pt-8 text-center md:text-left relative">
            
            <FadeIn delay={0}>
              {/* Eyebrow Text - Small, Caps, Letterspaced without Line */}
              <div className="flex items-center justify-center md:justify-start gap-4 mb-8">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
                  Coming March 2026
                </span>
              </div>
            </FadeIn>
            
            <FadeIn delay={100}>
              {/* Headline - Editorial Contrast */}
              <h1 
                className="leading-none mb-8 cursor-pointer group/title" 
                onClick={onLearnMore}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onLearnMore?.();
                  }
                }}
                aria-label="Navigate to book page"
              >
                {/* Contrasting Light/Italic Style */}
                <span className="block text-6xl md:text-7xl lg:text-8xl font-sans italic text-charcoal tracking-tight mb-4 transition-colors duration-300 group-hover/title:text-primary/90">
                  On the Record
                </span>
                
                {/* Contrasting Bold/Black Style */}
                <span className="block text-3xl md:text-4xl lg:text-5xl font-black text-primary tracking-tight uppercase font-sans transition-colors duration-300 group-hover/title:text-accent">
                  Music That Changed America
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              {/* Subhead */}
              <h2 className="text-xl md:text-2xl font-light text-med-grey mb-10 max-w-2xl mx-auto md:mx-0 leading-relaxed">
                How American Music Shaped Congressional Debates and Changed Politics
              </h2>
            </FadeIn>

            <FadeIn delay={300}>
              {/* Body Text */}
              <p className="text-lg text-med-grey leading-relaxed mb-12 max-w-prose mx-auto md:mx-0 font-normal">
                Hundreds of songs have responded to American politics, but only a few dozen compositions actually changed Congress. <em>On the Record</em> reveals the music that influenced debates over immigration, civil rights, the environment, and the future of American democracy.
              </p>
            </FadeIn>

            {/* Buttons */}
            <FadeIn delay={400}>
              <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start mb-16">
                <button 
                  onClick={() => handleLoading('primary')}
                  className="group relative bg-accent text-white px-10 py-4 rounded-lg font-bold text-lg shadow-lg shadow-accent/20 hover:bg-orange-600 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-1 active:scale-95 transition-all duration-300 ease-out flex items-center justify-center gap-2 overflow-hidden"
                >
                  <span className={`flex items-center gap-2 transition-opacity duration-300 ${loading.primary ? 'opacity-0' : 'opacity-100'}`}>
                    Pre-Order Now
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                  {loading.primary && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Loader2 size={24} className="animate-spin text-white" />
                    </div>
                  )}
                </button>

                <button 
                  onClick={() => handleLoading('secondary')}
                  className="group relative bg-transparent border-2 border-primary text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary hover:text-white hover:shadow-lg transition-all duration-300 ease-out flex items-center justify-center gap-2"
                >
                   <span className={`flex items-center gap-2 transition-opacity duration-300 ${loading.secondary ? 'opacity-0' : 'opacity-100'}`}>
                    Learn More
                    <BookOpen size={20} className="group-hover:scale-110 transition-transform duration-300" />
                   </span>
                   {loading.secondary && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Loader2 size={24} className="animate-spin text-current" />
                    </div>
                  )}
                </button>
              </div>
            </FadeIn>

            {/* Quote - Redesigned Design Feature */}
            <FadeIn delay={500}>
              <div className="relative max-w-[90%] mx-auto md:mx-0">
                <div className="relative bg-white/60 backdrop-blur-sm p-8 md:p-10 rounded-lg shadow-card border border-white/80 md:-ml-6 transform transition-transform hover:scale-[1.02] duration-500">
                  {/* Large Visual Quote Mark */}
                  <Quote 
                    className="absolute top-0 left-0 text-accent/20 w-16 h-16 -mt-6 -ml-4 transform scale-x-[-1]" 
                    fill="currentColor" 
                    stroke="none" 
                  />
                  
                  <div className="relative z-10">
                    <p className="text-2xl md:text-[28px] font-serif italic text-charcoal leading-relaxed">
                      "A revelatory look at music's political power."
                    </p>
                    
                    <div className="mt-5 flex items-center gap-3">
                      <span className="h-px w-8 bg-primary/30"></span>
                      <p className="text-xs font-bold text-primary tracking-[0.15em] uppercase">
                        Alex Ross, The New Yorker
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
            
          </div>
        </div>
      </div>

      {/* New Organic Divider at Bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none z-20">
         <svg className="relative block w-[calc(100%+1.3px)] h-[80px] md:h-[120px] rotate-180" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
             <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white"></path>
         </svg>
      </div>
    </section>
  );
};