import React from 'react';
import { ExternalLink } from 'lucide-react';
import { MediaAppearance } from '../types';
import { FadeIn } from './FadeIn';

// Extended interface for internal use to include the display label
interface DisplayMediaItem extends Omit<MediaAppearance, 'type'> {
  label: string;
  type?: string;
}

const appearances: DisplayMediaItem[] = [
  { 
    id: '1', 
    outlet: 'WNYC', 
    date: 'Feb 2024', 
    title: 'Public Song Project Interview', 
    label: 'RADIO' 
  },
  { 
    id: '2', 
    outlet: 'ABC Radio National', 
    date: '2021', 
    title: 'The Music Show - George Gershwin', 
    label: 'INTERNATIONAL' 
  },
  { 
    id: '3', 
    outlet: 'Setting the Standard', 
    date: '2022', 
    title: 'Defining American Music', 
    label: 'PODCAST' 
  },
];

export const Media: React.FC = () => {
  return (
    <section id="media" className="py-24 md:py-32 bg-[#F8F9FC]">
      <div className="container mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Editorial Header */}
        <FadeIn delay={0}>
          <div className="flex flex-col items-center text-center mb-20">
            <div className="flex items-center gap-4 mb-4">
               <span className="h-px w-10 bg-accent"></span>
               <span className="text-accent font-bold tracking-[0.2em] text-xs uppercase">Media</span>
               <span className="h-px w-10 bg-accent"></span>
            </div>
            <h2 className="text-3xl md:text-5xl font-sans font-bold text-primary mb-6">Featured In</h2>
            <p className="text-lg text-med-grey max-w-2xl mx-auto font-light italic">
              Insights on music, culture, and politics featured on NPR, BBC, C-SPAN, and more.
            </p>
          </div>
        </FadeIn>

        {/* Asymmetric Grid Layout: 40% | 30% | 30% */}
        <div className="grid grid-cols-1 md:grid-cols-10 gap-6 items-stretch">
          {appearances.map((item, index) => {
            const isFeatured = index === 0;
            
            return (
              <FadeIn 
                key={item.id} 
                delay={index * 100} 
                className={`h-full ${isFeatured ? 'md:col-span-4' : 'md:col-span-3'}`}
              >
                <div className={`
                  relative p-8 rounded-lg flex flex-col h-full transition-all duration-500 ease-out group
                  ${isFeatured 
                    ? 'bg-[#2E5C8A]/[0.03] border-2 border-[#2E5C8A]/10 shadow-lg hover:shadow-xl hover:-translate-y-2' 
                    : 'bg-white border border-[#E5E5E5] shadow-sm hover:shadow-md hover:-translate-y-1'}
                `}>
                  {/* Top Row: Badge and Date */}
                  <div className="flex justify-between items-center mb-8">
                    <span className={`
                      text-[11px] font-bold uppercase tracking-[0.2em] px-2 py-1 rounded-sm border
                      ${isFeatured 
                        ? 'text-accent border-accent/20 bg-accent/5' 
                        : 'text-primary border-primary/20 bg-primary/5'}
                    `}>
                      {item.label}
                    </span>
                    <span className="text-xs font-medium text-warm-grey uppercase tracking-wide opacity-80">
                      {item.date}
                    </span>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-grow">
                    <h3 className="text-xs font-bold text-accent uppercase tracking-widest mb-3">
                      {item.outlet}
                    </h3>
                    <h4 className={`
                      font-serif font-bold text-primary mb-6 leading-snug
                      ${isFeatured ? 'text-2xl md:text-[22px]' : 'text-lg'}
                    `}>
                      {item.title}
                    </h4>
                  </div>
                  
                  {/* Footer Link */}
                  <a href="#" className={`
                    inline-flex items-center font-bold text-sm uppercase tracking-wide transition-colors mt-auto group/link w-fit
                    ${isFeatured ? 'text-primary hover:text-accent' : 'text-med-grey hover:text-primary'}
                  `}>
                    Listen / Watch 
                    <ExternalLink size={14} className="ml-2 opacity-60 group-hover/link:translate-x-1 group-hover/link:-translate-y-0.5 transition-transform duration-300" />
                  </a>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={400}>
          <div className="text-center mt-20">
            <a href="#" className="inline-block border-2 border-primary text-primary px-10 py-4 rounded-lg font-bold uppercase tracking-widest text-sm hover:bg-primary hover:text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              View All Media Appearances
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};