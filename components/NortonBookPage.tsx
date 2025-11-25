import React from 'react';
import { FadeIn } from './FadeIn';
import { ArrowRight, BookOpen, Flag, Users, Globe, Leaf, Map, Mic2, Quote, Calendar } from 'lucide-react';

interface NortonBookPageProps {
  onAuthorClick?: () => void;
}

export const NortonBookPage: React.FC<NortonBookPageProps> = ({ onAuthorClick }) => {
  return (
    <div className="bg-white font-sans text-charcoal">
      
      {/* SECTION 1: HERO - Matched EXACTLY to Homepage Hero Style (Padding + Background + SVG) */}
      <section className="relative w-full pt-32 md:pt-44 pb-24 md:pb-36 overflow-hidden">
        {/* Background Split with Editorial Vibe */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-[#FFFBF6]">
            {/* Enhanced pale orange gradient for visibility */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-100/80 via-[#FFFBF6] to-[#FFFBF6]"></div>
        </div>

        <div className="container mx-auto px-6 md:px-12 lg:px-16 relative">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-12 md:gap-24">

            {/* Left Column: Book Cover (Editorial Treatment) */}
            <div className="w-full md:w-5/12 flex justify-center md:justify-end relative z-10 mt-4 md:mt-0 order-first md:order-none">
                <FadeIn direction="right" delay={200} className="relative group">
                {/* Book Container with rotation and deep shadow */}
                <div
                    className="relative w-[260px] md:w-[400px] aspect-[2/3] bg-white rounded-lg transform transition-all duration-700 rotate-2 hover:rotate-0 shadow-2xl hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.25)] hover:-translate-y-2 border border-gray-100"
                >
                    {/* Spine effect highlight */}
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-white/20 z-20 pointer-events-none rounded-l-lg"></div>
                    <div className="absolute top-0 left-2 w-[1px] h-full bg-black/5 z-20 pointer-events-none"></div>

                    <img
                    src="https://picsum.photos/800/1200?random=10"
                    alt="Cover of On the Record: Music That Changed America"
                    className="w-full h-full object-cover rounded-lg"
                    />
                </div>
                </FadeIn>
            </div>

            {/* Right Column: Content */}
            <div className="w-full md:w-7/12 pt-2 md:pt-8 text-center md:text-left relative">

                <FadeIn delay={0}>
                {/* Eyebrow Text */}
                <div className="flex items-center justify-center md:justify-start gap-4 mb-8">
                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
                    Coming March 2026
                    </span>
                </div>
                </FadeIn>

                <FadeIn delay={100}>
                {/* Headline - Editorial Contrast (No Link) */}
                <h1 className="leading-none mb-8 group/title">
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
                <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start mb-8">
                    <button
                    className="group relative bg-accent text-white px-10 py-4 rounded-lg font-bold text-lg shadow-lg shadow-accent/20 hover:bg-orange-600 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-1 active:scale-95 transition-all duration-300 ease-out flex items-center justify-center gap-2 overflow-hidden"
                    >
                    <span className="flex items-center gap-2">
                        Pre-Order Now
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                    </button>

                    <button
                    className="group relative bg-transparent border-2 border-primary text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary hover:text-white hover:shadow-lg transition-all duration-300 ease-out flex items-center justify-center gap-2"
                    >
                    <span className="flex items-center gap-2">
                        <BookOpen size={20} className="group-hover:scale-110 transition-transform duration-300" />
                        Add to Goodreads
                    </span>
                    </button>
                </div>
                
                <div className="text-xs text-warm-grey uppercase tracking-wide font-medium mb-16">
                  Also available at: Amazon | Barnes & Noble | Bookshop.org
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

        {/* Organic Divider at Bottom - Exact match to Hero.tsx */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none z-20">
           <svg className="relative block w-[calc(100%+1.3px)] h-[80px] md:h-[120px] rotate-180" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
               <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white"></path>
           </svg>
        </div>
      </section>

      {/* SECTION 2: ABOUT THE BOOK - Editorial Layout */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-6xl">
          <FadeIn delay={100}>
            {/* Section Header */}
            <div className="mb-12 text-center md:text-left">
              <span className="block text-accent font-bold uppercase tracking-[0.15em] text-xs mb-3">The Book</span>
              <h3 className="text-3xl md:text-4xl font-sans font-bold text-primary inline-block relative pb-4">
                About the Book
                <span className="absolute bottom-0 left-0 md:left-0 left-1/2 md:-translate-x-0 -translate-x-1/2 w-[60px] h-[3px] bg-primary"></span>
              </h3>
            </div>

            {/* Two-Column Asymmetric Layout */}
            <div className="flex flex-col md:flex-row gap-12 lg:gap-16 items-start">
               {/* Left: Description (65%) */}
               <div className="w-full md:w-[65%] prose prose-lg prose-slate text-med-grey max-w-none leading-relaxed">
                 <p className="mb-6">
                   The surprising story of how iconic works of music sparked debate and action in the halls of Congress.
                 </p>
                 <p className="mb-6">
                   In <em>On the Record: Music That Changed America</em>, Anna Harwell Celenza uncovers the sometimes–surprising influence of music on American politics and culture. From “The Star–Spangled Banner” and Billie Holiday’s “Strange Fruit” to Paul Simon’s <em>Graceland</em> and Lin-Manuel Miranda’s groundbreaking <em>Hamilton</em>, Celenza explores moments where music wound its way through the halls of Congress, influencing decisions and reshaping culture.
                 </p>
                 <p>
                   Each chapter highlights an iconic musical work, tracing its backstory, uncovering its connection to political debates and legislative actions, and in the process revealing it in a new light.
                 </p>
               </div>

               {/* Right: Pull Quote Callout (35%) */}
               <div className="w-full md:w-[35%]">
                  <div className="bg-[rgba(255,127,63,0.05)] border-l-4 border-accent p-8 rounded-r-lg transform hover:scale-[1.02] transition-transform duration-500">
                    <Quote className="text-accent mb-4 w-8 h-8 opacity-50" fill="currentColor" />
                    <p className="text-xl font-serif italic text-primary mb-4 leading-relaxed">
                      "Music wound its way through the halls of Congress, influencing decisions and reshaping culture."
                    </p>
                    <p className="text-sm font-bold text-accent uppercase tracking-wider">
                      — On the Record
                    </p>
                  </div>
               </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 3: REVIEWS - Light Grey Background & Elevated Cards */}
      <section className="py-20 md:py-24 bg-[#F9FAFB]">
        <div className="container mx-auto px-6 md:px-12 text-center max-w-6xl">
          <FadeIn delay={0}>
            {/* Section Header */}
            <div className="mb-16">
               <span className="block text-accent font-bold uppercase tracking-[0.15em] text-xs mb-3">Reviews</span>
               <h3 className="text-3xl font-sans font-bold text-primary inline-block relative pb-4">
                 Praise for On the Record
                 <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60px] h-[3px] bg-primary"></span>
               </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white p-8 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100 relative overflow-hidden hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                   {/* Large Decorative Quote Mark */}
                   <div className="absolute top-4 left-4 text-accent opacity-20 font-serif text-6xl leading-none">
                     “
                   </div>
                   
                   <div className="relative z-10 pt-4">
                     <p className="text-lg font-serif italic text-primary mb-8 leading-relaxed">
                       "A revelatory look at music's political power. Essential reading for anyone interested in American history."
                     </p>
                     <div className="text-xs font-bold text-accent uppercase tracking-widest border-t border-gray-100 pt-4 inline-block w-full">
                       — Advance Praise Forthcoming
                     </div>
                   </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 4: KEY THEMES - Alternating Treatments */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
           <FadeIn delay={0}>
             {/* Section Header */}
             <div className="text-center max-w-3xl mx-auto mb-16">
               <span className="block text-accent font-bold uppercase tracking-[0.15em] text-xs mb-3">Book Themes</span>
               <h2 className="text-3xl md:text-4xl font-sans font-bold text-primary mb-4 relative inline-block pb-4">
                  Explore the Music
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60px] h-[3px] bg-primary"></span>
               </h2>
               <p className="text-lg text-med-grey italic">
                 From "The Star-Spangled Banner" to Hamilton, discover the compositions that influenced Congressional debates.
               </p>
             </div>
           </FadeIn>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {/* Theme Cards with Alternating Styles */}
             {[
               { icon: Flag, title: "National Identity", desc: "The Star-Spangled Banner and debates over the national anthem." },
               { icon: Users, title: "Civil Rights", desc: "Billie Holiday's 'Strange Fruit' and anti-lynching legislation." },
               { icon: Globe, title: "Immigration", desc: "George Gershwin and debates over American cultural identity." },
               { icon: Leaf, title: "Environment", desc: "Aaron Copland's 'Appalachian Spring' and the National Parks." },
               { icon: Map, title: "Foreign Policy", desc: "Paul Simon's 'Graceland' and the fight against apartheid." },
               { icon: Mic2, title: "Modern Democracy", desc: "Lin-Manuel Miranda's 'Hamilton' and contemporary politics." },
             ].map((theme, idx) => {
               const isOdd = idx % 2 === 0;
               return (
                 <FadeIn key={idx} delay={idx * 100} className="h-full">
                   <div className={`
                      h-full p-8 rounded-xl transition-all duration-300 hover:shadow-card group
                      ${isOdd ? 'bg-white border border-[#E5E5E5]' : 'bg-[#F9FAFB] border border-transparent'}
                   `}>
                      {/* Icon or Accent Bar */}
                      <div className={`
                        w-12 h-12 rounded-full flex items-center justify-center mb-6 transition-colors duration-300
                        ${isOdd ? 'bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white' : 'bg-white text-accent shadow-sm group-hover:bg-accent group-hover:text-white'}
                      `}>
                        <theme.icon size={24} />
                      </div>
                      
                      <h4 className="text-xl font-bold text-primary mb-3">{theme.title}</h4>
                      <p className="text-charcoal/80 leading-relaxed">{theme.desc}</p>
                   </div>
                 </FadeIn>
               );
             })}
           </div>
        </div>
      </section>

      {/* SECTION 5: ABOUT ANNA - Warm Background & Asymmetry */}
      <section className="py-20 md:py-28 bg-[#FFF8F3]">
        <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-6xl">
          <div className="flex flex-col md:flex-row gap-12 md:gap-20 items-center">
            
            {/* Left: Photo (35%) - Sophisticated Crop */}
            <div className="w-full md:w-[35%] flex justify-center md:justify-end">
              <FadeIn delay={0}>
                <div className="relative">
                   <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white outline outline-2 outline-primary shadow-[0_12px_24px_rgba(0,0,0,0.1)]">
                     <img src="https://picsum.photos/400/400?random=50" alt="Anna Harwell Celenza" className="w-full h-full object-cover" />
                   </div>
                   {/* Decorative Accent */}
                   <div className="absolute bottom-0 right-0 w-12 h-12 bg-accent rounded-full border-4 border-[#FFF8F3] z-10"></div>
                </div>
              </FadeIn>
            </div>

            {/* Right: Bio (65%) - Editorial Layout */}
            <div className="w-full md:w-[65%] text-center md:text-left">
              <FadeIn delay={200}>
                <span className="block text-accent font-bold uppercase tracking-[0.15em] text-xs mb-4">The Author</span>
                <h3 className="text-3xl font-sans font-bold text-primary mb-6">About Anna Harwell Celenza</h3>
                
                <p className="text-lg text-med-grey leading-relaxed mb-6 max-w-xl">
                  Anna Harwell Celenza is a professor at Johns Hopkins University and Scholar in Residence for the Baltimore Symphony Orchestra. A two-time Fulbright Fellow, she is the author of eight award-winning children's books and numerous scholarly works.
                </p>
                <p className="text-lg text-med-grey leading-relaxed mb-8 max-w-xl">
                  Her work advising local governments on sustainable music ecosystems bridges academic research and practical policy.
                </p>
                
                <button 
                  onClick={onAuthorClick}
                  className="inline-flex items-center text-accent font-bold text-sm uppercase tracking-widest hover:text-orange-600 gap-2 group border-b border-transparent hover:border-orange-600 pb-1 transition-all"
                >
                  Read Full Biography 
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: TIMELY RELEVANCE - Refined Box */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-16 relative z-10">
          <FadeIn delay={0}>
            {/* Sophisticated Container */}
            <div className="max-w-4xl mx-auto text-center border-2 border-[#2E5C8A] bg-[rgba(46,92,138,0.02)] p-10 md:p-16 rounded-xl relative shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
              
              <span className="block text-accent font-bold uppercase tracking-[0.15em] text-xs mb-4">Timely Relevance</span>
              <h2 className="text-3xl md:text-4xl font-sans font-bold text-primary mb-8">A Timely Look at Music and Democracy</h2>
              
              <p className="text-xl text-charcoal leading-relaxed mb-8 font-light max-w-2xl mx-auto">
                As America celebrates its <strong className="text-accent font-bold">250th anniversary in 2026</strong>, <em>On the Record</em> offers a unique lens on our nation's history—revealing how music has influenced the debates and decisions that shaped our democracy.
              </p>
              
              <p className="text-lg text-med-grey leading-relaxed max-w-2xl mx-auto">
                In a time of political polarization, this book reminds us of music's power to activate change, build empathy, and help us listen more attentively to the present world around us.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 7: FINAL CTA - Enhanced */}
      <section className="py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-6 md:px-12">
          <FadeIn delay={0}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Get Your Copy</h2>
            <p className="text-xl text-white/80 mb-10 font-light">Pre-order <em>On the Record: Music That Changed America</em> today</p>
            
            <button className="bg-accent text-white px-12 py-5 rounded-lg font-bold text-xl shadow-lg hover:bg-orange-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 mb-10">
              Pre-Order Now
            </button>
            
            <div className="flex flex-wrap justify-center gap-4 text-sm text-white/60 uppercase tracking-wide font-medium">
              <span className="hover:text-white transition-colors cursor-pointer">Amazon</span>
              <span className="opacity-50">|</span>
              <span className="hover:text-white transition-colors cursor-pointer">Barnes & Noble</span>
              <span className="opacity-50">|</span>
              <span className="hover:text-white transition-colors cursor-pointer">Norton Direct</span>
              <span className="opacity-50">|</span>
              <span className="hover:text-white transition-colors cursor-pointer">Bookshop.org</span>
            </div>
          </FadeIn>
        </div>
      </section>

    </div>
  );
};
