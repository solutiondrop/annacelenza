import React from 'react';
import { BookCategory } from '../types';
import { ArrowRight, Star } from 'lucide-react';
import { FadeIn } from './FadeIn';

interface BooksProps {
  onNortonBookClick?: () => void;
}

const categories: BookCategory[] = [
  {
    id: 'childrens',
    title: "Children's Books",
    description: "Eight award-winning picture books that introduce young readers to classical music and jazz through engaging stories. Available in multiple languages.",
    accentColor: 'pink',
    ctaText: "Explore Children's Books",
    coverImage: "https://picsum.photos/300/400?random=1"
  },
  {
    id: 'scholarly',
    title: "Scholarly Works",
    description: "Innovative scholarship connecting musicology to cultural history and political science. Published by Oxford and Cambridge University Press.",
    accentColor: 'blue',
    ctaText: "Explore Scholarly Works",
    coverImage: "https://picsum.photos/300/400?random=2"
  },
  {
    id: 'general',
    title: "Books for Everyone",
    description: "Accessible, engaging books that reveal music's surprising influence on American politics and culture. Essential reading for music lovers.",
    accentColor: 'orange',
    ctaText: "Discover Trade Books",
    coverImage: "https://picsum.photos/300/400?random=3"
  }
];

export const Books: React.FC<BooksProps> = ({ onNortonBookClick }) => {
  return (
    <section id="books" className="py-24 md:py-32 bg-light-grey relative overflow-hidden">
       {/* Background Pattern: Subtle Dots */}
       <div className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.04]" 
            style={{ backgroundImage: 'radial-gradient(#2E5C8A 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }}>
       </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* Top Divider: Three Dots */}
        <FadeIn delay={0}>
          <div className="flex justify-center items-center gap-6 mb-20 opacity-70">
             <div className="w-2 h-2 rounded-full bg-secondary"></div>
             <div className="w-2 h-2 rounded-full bg-primary"></div>
             <div className="w-2 h-2 rounded-full bg-accent"></div>
          </div>
        </FadeIn>
        
        {/* Editorial Section Header */}
        <FadeIn delay={100}>
          <div className="flex flex-col items-center text-center mb-24">
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-10 bg-accent"></span>
              <span className="text-accent font-bold tracking-[0.2em] text-xs uppercase">Bibliography</span>
              <span className="h-px w-10 bg-accent"></span>
            </div>
            <h2 className="text-4xl md:text-5xl font-sans font-bold text-primary mb-6">
              Books by Anna Celenza
            </h2>
            <p className="text-xl text-med-grey max-w-2xl mx-auto font-light italic">
              From award-winning children's stories to groundbreaking scholarship.
            </p>
          </div>
        </FadeIn>

        {/* Asymmetric Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 items-start">
          
          {/* CARD 1: Children's Books */}
          <FadeIn delay={200} className="h-full">
            <div className="group relative bg-white rounded-lg transition-all duration-500 ease-out hover:-translate-y-3 hover:shadow-glow-pink border-2 border-transparent hover:border-pink-100 overflow-hidden flex flex-col h-full shadow-card">
              {/* Geometric Accent: Pink Circle */}
              <div className="absolute -top-8 -left-8 w-16 h-16 rounded-full bg-secondary/20 -z-10 hidden md:block group-hover:scale-125 transition-transform duration-500"></div>
              
              {/* Pink Wash Background for Image Area */}
              <div className="h-72 bg-[#FFF0F5] relative overflow-hidden p-6 flex items-center justify-center">
                {/* Decorative circle */}
                <div className="absolute top-[-50px] right-[-50px] w-40 h-40 bg-secondary/15 rounded-full blur-3xl"></div>
                
                {/* Fanned Image Collage */}
                <div className="relative w-full h-full flex items-center justify-center mt-4">
                   <img src="https://picsum.photos/200/300?random=11" alt="Book Cover" className="absolute w-24 h-36 object-cover rounded shadow-md transform -rotate-12 -translate-x-12 translate-y-2 opacity-90 group-hover:-rotate-[15deg] group-hover:-translate-x-14 transition-transform duration-500" />
                   <img src="https://picsum.photos/200/300?random=12" alt="Book Cover" className="absolute w-24 h-36 object-cover rounded shadow-md transform rotate-12 translate-x-12 translate-y-2 opacity-90 group-hover:rotate-[15deg] group-hover:translate-x-14 transition-transform duration-500" />
                   <img src="https://picsum.photos/200/300?random=1" alt="Main Book Cover" className="absolute w-28 h-40 object-cover rounded shadow-xl z-10 transform group-hover:scale-105 group-hover:-translate-y-2 transition-transform duration-500" />
                </div>
              </div>

              <div className="p-8 pb-10 flex-grow flex flex-col text-center">
                <h3 className="font-serif text-3xl text-secondary font-bold mb-4 tracking-tight group-hover:text-pink-500 transition-colors">
                  Children's Books
                </h3>
                <p className="text-med-grey mb-8 leading-relaxed text-base">
                  Eight award-winning picture books that introduce young readers to classical music and jazz through engaging stories.
                </p>
                <div className="mt-auto">
                   <a href="#" className="inline-flex items-center px-8 py-3 rounded-full bg-pink-50 text-pink-600 font-bold text-sm hover:bg-pink-100 transition-colors hover:shadow-sm">
                      Explore Collection
                   </a>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* CARD 2: Scholarly Works */}
          <FadeIn delay={300} className="h-full md:-mt-12 mb-8 md:mb-0">
            <div className="group relative bg-white rounded-lg shadow-card transition-all duration-500 ease-out transform hover:-translate-y-3 hover:shadow-glow-blue flex flex-col h-full border-t-4 border-primary overflow-hidden">
               {/* Geometric Accent: Blue Triangle */}
               <div className="absolute -top-8 -right-8 w-20 h-20 -z-10 hidden md:block group-hover:rotate-12 transition-transform duration-500 opacity-10">
                  <svg viewBox="0 0 100 100" fill="currentColor" className="text-primary w-full h-full">
                     <polygon points="50,15 90,85 10,85" />
                  </svg>
               </div>

               <div className="p-10 pt-14 flex-grow">
                  {/* Stacked Image Treatment */}
                  <div className="relative h-72 w-full mb-10 flex justify-center items-center">
                     <div className="absolute w-36 h-52 bg-gray-200 rounded-sm border border-gray-300 shadow-sm transform -translate-x-5 translate-y-5 transition-transform duration-500 group-hover:-translate-x-7 group-hover:translate-y-7"></div>
                     <div className="absolute w-36 h-52 bg-[#2E5C8A] rounded-sm shadow-md transform -translate-x-2.5 translate-y-2.5 transition-transform duration-500 group-hover:-translate-x-3.5 group-hover:translate-y-3.5"></div>
                     <img src="https://picsum.photos/300/450?random=2" alt="Scholarly Book" className="absolute w-36 h-52 object-cover rounded-sm shadow-2xl z-10 transform group-hover:-translate-y-2 group-hover:scale-105 transition-transform duration-500" />
                  </div>

                  <h3 className="text-lg font-black uppercase tracking-[0.15em] text-primary mb-6 text-center border-b border-gray-100 pb-4">
                    Scholarly Works
                  </h3>
                  <p className="text-warm-grey text-center font-serif italic leading-relaxed mb-6">
                    "Innovative scholarship connecting musicology to cultural history and political science."
                  </p>
               </div>
               
               {/* Blue Bottom Area */}
               <div className="bg-primary p-6 text-center group-hover:bg-[#1e3f63] transition-colors relative overflow-hidden">
                  <a href="#" className="text-white font-bold tracking-widest uppercase text-xs inline-flex items-center group/link relative z-10">
                     View Publications <ArrowRight size={14} className="ml-2 group-hover/link:translate-x-1 transition-transform duration-300" />
                  </a>
               </div>
            </div>
          </FadeIn>

          {/* CARD 3: Books for Everyone */}
          <FadeIn delay={400} className="h-full md:mt-8">
            <div className="group relative bg-white rounded-lg transition-all duration-500 ease-out hover:-translate-y-3 hover:shadow-glow-orange border-2 border-transparent hover:border-orange-100 overflow-hidden flex flex-col h-full shadow-card">
              {/* Geometric Accent: Orange Square */}
              <div className="absolute -bottom-8 -right-6 w-16 h-16 bg-accent/10 -z-10 hidden md:block rotate-12 group-hover:rotate-45 transition-transform duration-500 rounded-sm"></div>

              <div className="p-8 pt-12 flex-grow">
                 {/* Geometric Image Frame */}
                 <div className="relative h-72 flex items-center justify-center mb-8">
                    {/* Geometric Background Shapes */}
                    <div className="absolute w-44 h-44 bg-accent/5 rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform duration-700"></div>
                    <div className="absolute w-52 h-36 border border-accent/20 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rotate-45 group-hover:rotate-90 transition-transform duration-700"></div>
                    
                    <img src="https://picsum.photos/300/450?random=3" alt="Trade Book" className="relative w-36 h-52 object-cover rounded shadow-2xl transform group-hover:scale-105 group-hover:rotate-2 transition-transform duration-500" />
                 </div>

                 <h3 className="text-2xl font-bold text-charcoal mb-4 text-center group-hover:text-accent transition-colors">
                   Books for Everyone
                 </h3>
                 <p className="text-med-grey mb-8 text-center leading-relaxed text-base">
                   Accessible, engaging books that reveal music's surprising influence on American politics and culture.
                 </p>
              </div>

              <div className="p-6 pt-0 text-center pb-10">
                 <button 
                   onClick={(e) => {
                      e.preventDefault();
                      if (onNortonBookClick) onNortonBookClick();
                   }}
                   className="group/link text-accent font-bold text-sm tracking-wide hover:text-orange-700 transition-colors inline-flex items-center border-b-2 border-accent/20 hover:border-accent pb-1"
                 >
                    Discover Trade Books <ArrowRight size={14} className="ml-1 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-300" />
                 </button>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};