import React from 'react';
import { FadeIn } from './FadeIn';

interface AboutProps {
  onReadMore?: () => void;
}

export const About: React.FC<AboutProps> = ({ onReadMore }) => {
  return (
    <section id="about" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 md:px-12 lg:px-16">
        <div className="max-w-6xl mx-auto">
          {/* Editorial Headline Treatment */}
          <FadeIn>
            <div className="mb-16 text-left">
              <div className="flex items-center gap-4 mb-4">
                <span className="h-px w-12 bg-accent"></span>
                <span className="text-accent font-bold tracking-[0.2em] text-sm uppercase">About</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-sans font-bold text-primary leading-tight">
                Anna Harwell Celenza
              </h2>
            </div>
          </FadeIn>
          
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
            
            {/* Main Text Column */}
            <div className="lg:w-2/3 text-lg md:text-xl text-med-grey leading-relaxed space-y-8 font-light">
              <FadeIn delay={100}>
                <p>
                  <span className="font-bold text-xl md:text-2xl text-primary font-serif">Modern technology has made</span> music ubiquitous—and pushed it to the background. 
                  Anna's work asks: What happens when we put music front and center again? 
                  When we listen deeply, individually and communally, music becomes what it has always been: 
                  a force that shapes culture, influences politics, and builds empathy across divides.
                </p>
              </FadeIn>
              
              <FadeIn delay={200}>
                <p>
                  Anna Harwell Celenza is a professor at <strong>Johns Hopkins University</strong>, where she holds a joint appointment in 
                  The Writing Seminars and the Musicology Department at Peabody Conservatory. She is also Scholar in 
                  Residence for the <strong>Baltimore Symphony Orchestra</strong>, where she delivers 18 public lectures annually, 
                  bringing music history to life for diverse audiences.
                </p>
              </FadeIn>

              <FadeIn delay={300}>
                <p>
                  As an author, Anna bridges worlds: her award-winning children's books introduce young readers to classical music 
                  and jazz through story, while her scholarly works explore music's role in shaping culture and politics.
                </p>
              </FadeIn>
              
              <FadeIn delay={400}>
                <div className="pt-4">
                  <button 
                    onClick={onReadMore}
                    className="inline-block text-accent font-bold text-lg hover:text-orange-700 transition-colors relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-accent after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left cursor-pointer"
                  >
                    Read Full Bio &rarr;
                  </button>
                </div>
              </FadeIn>
            </div>

            {/* Pull Quote Column */}
            <div className="lg:w-1/3 w-full">
              <FadeIn delay={300} direction="left">
                <div className="relative bg-[#F8F9FC] p-10 rounded-lg border-l-4 border-accent mt-4 lg:mt-0 transform transition-transform hover:scale-[1.02] duration-500 shadow-sm">
                  <div className="text-6xl text-accent/15 font-serif absolute top-2 left-4 leading-none">"</div>
                  <blockquote className="relative z-10 pt-4">
                    <p className="text-2xl md:text-3xl font-serif italic text-primary leading-tight mb-6">
                      Everything I do is about highlighting the power of music.
                    </p>
                    <footer className="flex items-center gap-3">
                      <span className="h-px w-8 bg-accent"></span>
                      <span className="text-xs font-bold text-accent uppercase tracking-widest">
                        Anna Celenza
                      </span>
                    </footer>
                  </blockquote>
                </div>
              </FadeIn>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};