import React from 'react';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { FadeIn } from './FadeIn';

export const Events: React.FC = () => {
  return (
    <section id="events" className="py-24 md:py-32 bg-white">
      {/* Curved Line Divider */}
      <div className="w-full flex justify-center -mt-6 mb-20">
        <svg width="400" height="16" viewBox="0 0 400 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-15">
          <path d="M0 8C66.6667 13.3333 333.333 2.66667 400 8" stroke="#2E5C8A" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left: Highlight / Residency */}
          <div className="lg:w-1/3">
            <FadeIn delay={0}>
              {/* Editorial Header */}
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                   <span className="h-px w-8 bg-accent"></span>
                   <span className="text-accent font-bold tracking-[0.2em] text-xs uppercase">Live</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-sans font-bold text-primary">Upcoming Events</h2>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              {/* Redesigned Scholar in Residence Element */}
              <div className="relative">
                {/* Visual Anchor: Horizontal Rule */}
                <div className="w-full h-px bg-[#E5E5E5] mb-8"></div>
                
                <div className="flex items-stretch">
                  {/* Vertical Accent Bar */}
                  <div className="w-2 bg-gradient-to-b from-primary/10 via-primary to-primary/10 rounded-full flex-shrink-0"></div>
                  
                  {/* Content Column */}
                  <div className="pl-8 py-2">
                    <h3 className="text-primary font-medium text-sm uppercase tracking-[0.2em] mb-2">
                      Scholar in Residence
                    </h3>
                    <p className="font-serif italic text-[19px] text-charcoal mb-6 leading-snug">
                      Baltimore Symphony Orchestra
                    </p>
                    <p className="text-med-grey leading-relaxed mb-8 font-light">
                      Anna delivers 18 public lectures annually as Scholar in Residence for the Baltimore Symphony Orchestra, making music history accessible and relevant to diverse audiences.
                    </p>
                    <a href="#" className="group inline-flex items-center text-accent font-bold text-sm uppercase tracking-widest relative">
                      View BSO Schedule 
                      <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                      <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full"></span>
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right: Event List */}
          <div className="lg:w-2/3 pt-8">
            <FadeIn delay={200}>
              <div className="flex justify-between items-end mb-10 border-b border-gray-100 pb-6">
                <h3 className="text-2xl font-bold text-charcoal tracking-tight font-serif">2025-2026 Season</h3>
                <a href="#" className="relative group text-primary font-bold hover:text-accent text-sm uppercase tracking-wider transition-colors">
                  View Full Calendar
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
                </a>
              </div>
            </FadeIn>

            <div className="space-y-8">
              {/* Event Item 1 */}
              <FadeIn delay={300}>
                <div className="group flex flex-col sm:flex-row gap-6 sm:gap-10 p-8 rounded-lg hover:bg-[#F8F9FC] transition-colors border border-transparent hover:border-gray-100 cursor-pointer">
                  <div className="flex sm:flex-col items-center sm:items-start gap-2 sm:gap-1 sm:w-32 shrink-0">
                    <span className="text-accent font-black text-2xl tracking-tight group-hover:scale-110 transition-transform duration-300 origin-left">NOV 15</span>
                    <span className="text-warm-grey font-medium text-sm uppercase tracking-wide">2025</span>
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">The Politics of Jazz</h4>
                    <div className="flex flex-wrap gap-5 text-sm text-med-grey mb-4 font-medium">
                      <span className="flex items-center"><MapPin size={14} className="mr-1.5 opacity-70"/> Meyerhoff Symphony Hall</span>
                      <span className="flex items-center"><Calendar size={14} className="mr-1.5 opacity-70"/> 7:00 PM</span>
                    </div>
                    <p className="text-charcoal/80 text-base leading-relaxed">Pre-concert lecture exploring jazz diplomacy during the Cold War.</p>
                  </div>
                  <div className="mt-6 sm:mt-0 flex items-center">
                    <button className="text-sm font-bold text-primary border-2 border-primary px-6 py-2.5 rounded-lg hover:bg-primary hover:text-white transition-all duration-300 uppercase tracking-wide shadow-none hover:shadow-lg hover:-translate-y-0.5">
                      Register
                    </button>
                  </div>
                </div>
              </FadeIn>

              {/* Event Item 2 */}
              <FadeIn delay={400}>
                <div className="group flex flex-col sm:flex-row gap-6 sm:gap-10 p-8 rounded-lg hover:bg-[#F8F9FC] transition-colors border border-transparent hover:border-gray-100 cursor-pointer">
                  <div className="flex sm:flex-col items-center sm:items-start gap-2 sm:gap-1 sm:w-32 shrink-0">
                    <span className="text-accent font-black text-2xl tracking-tight group-hover:scale-110 transition-transform duration-300 origin-left">JAN 24</span>
                    <span className="text-warm-grey font-medium text-sm uppercase tracking-wide">2026</span>
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">Music & Democracy Forum</h4>
                    <div className="flex flex-wrap gap-5 text-sm text-med-grey mb-4 font-medium">
                      <span className="flex items-center"><MapPin size={14} className="mr-1.5 opacity-70"/> Johns Hopkins University</span>
                      <span className="flex items-center"><Calendar size={14} className="mr-1.5 opacity-70"/> 2:00 PM</span>
                    </div>
                    <p className="text-charcoal/80 text-base leading-relaxed">Panel discussion on the role of protest songs in modern legislation.</p>
                  </div>
                  <div className="mt-6 sm:mt-0 flex items-center">
                    <button className="text-sm font-bold text-primary border-2 border-primary px-6 py-2.5 rounded-lg hover:bg-primary hover:text-white transition-all duration-300 uppercase tracking-wide shadow-none hover:shadow-lg hover:-translate-y-0.5">
                      Details
                    </button>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};