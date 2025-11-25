import React from 'react';
import { FadeIn } from './FadeIn';
import { BookOpen, Award, Music, Mic2, GraduationCap, ArrowRight, Quote, Mail } from 'lucide-react';

export const AboutPage: React.FC<{ onContactClick: () => void }> = ({ onContactClick }) => {
  return (
    <div className="pt-24 md:pt-32 pb-24 bg-white font-sans text-charcoal">
      
      {/* SECTION 1: HERO - Redesigned for Asymmetry & Depth */}
      <section className="container mx-auto px-6 md:px-12 lg:px-16 mb-24 md:mb-32">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center lg:items-start">
          
          {/* Left: Art-Directed Photo with Frame Treatment */}
          <div className="w-full lg:w-5/12 relative">
            <FadeIn direction="right" delay={0}>
              <div className="relative pl-4 pb-4">
                {/* Blue Accent Frame */}
                <div className="absolute top-0 left-0 w-full h-full border-l-2 border-t-2 border-primary/20 rounded-[2rem] -z-10 transform -translate-x-4 -translate-y-4"></div>
                
                {/* Photo Container */}
                <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl border border-white/20">
                  <img 
                    src="https://picsum.photos/800/1000?random=50" 
                    alt="Anna Harwell Celenza" 
                    className="w-full h-auto object-cover aspect-[4/5]"
                  />
                  {/* Internal subtle border */}
                  <div className="absolute inset-0 border border-white/10 rounded-[2rem] pointer-events-none"></div>
                </div>
                
                {/* Offset Decorative Blob */}
                <div className="absolute -bottom-8 -right-8 w-2/3 h-2/3 bg-accent/5 rounded-full blur-3xl -z-20"></div>
              </div>
            </FadeIn>
          </div>

          {/* Right: Editorial Content with Asymmetric Bar */}
          <div className="w-full lg:w-7/12 pt-8 lg:pt-12">
            <FadeIn delay={200}>
              <div className="flex items-start gap-6">
                {/* Vertical Orange Accent Bar */}
                <div className="hidden md:block w-1 h-32 bg-accent mt-2 rounded-full"></div>
                
                <div>
                  <span className="block text-xs font-bold uppercase tracking-[0.25em] text-accent mb-6">
                    About
                  </span>
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-sans font-bold text-primary mb-6 leading-tight">
                    Anna Harwell<br/>Celenza
                  </h1>
                  <h3 className="text-2xl md:text-3xl text-med-grey font-light mb-8">
                    Professor, Author, Music Advocate
                  </h3>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={300}>
              <p className="text-lg text-med-grey leading-relaxed max-w-xl ml-0 md:ml-7">
                Exploring the intersection of music, culture, and politics through scholarship, storytelling, and public engagement.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE "WHY" - Sophisticated Pull Quote */}
      <section className="container mx-auto px-6 md:px-12 lg:px-16 mb-32">
        <FadeIn delay={0} direction="up">
          <div className="relative max-w-5xl mx-auto">
            {/* Vertical Blue Accent Bar */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary hidden md:block"></div>
            
            <div className="md:pl-16 relative">
              {/* Large Orange Quote Mark */}
              <Quote className="w-16 h-16 text-accent absolute -top-8 -left-4 md:left-8 opacity-100 fill-accent/10 stroke-accent" strokeWidth={1.5} />
              
              <blockquote className="relative z-10 pt-6">
                <p className="text-2xl md:text-4xl font-serif leading-relaxed mb-6">
                  <span className="font-bold text-accent">Modern technology has made music ubiquitous</span>
                  <span className="text-primary italic"> —and pushed it to the background. My work asks: What happens when we put music front and center again?</span>
                </p>
                <p className="text-xl md:text-2xl font-serif italic text-primary/70 leading-relaxed">
                  When we listen deeply, music becomes a force that shapes culture and builds empathy across divides.
                </p>
              </blockquote>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* SECTION 3: PROFESSOR & SCHOLAR - Editorial Two-Column Layout */}
      <section className="container mx-auto px-6 md:px-12 lg:px-16 max-w-5xl mb-32">
        <FadeIn delay={100}>
          <div className="mb-12">
            <h3 className="text-3xl font-sans font-bold text-primary mb-4">Professor & Scholar in Residence</h3>
            <div className="w-16 h-1 bg-primary rounded-full"></div>
          </div>

          <div className="space-y-12">
            {/* Credential 1 */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start border-b border-gray-100 pb-10">
              <div className="md:w-[30%]">
                <h4 className="text-xl font-bold text-primary leading-tight">Johns Hopkins University</h4>
                <span className="text-sm text-accent font-bold uppercase tracking-wider mt-2 block">Current</span>
              </div>
              <div className="md:w-[70%] text-lg text-med-grey leading-relaxed">
                <p>
                  Anna holds a joint appointment in <strong>The Writing Seminars</strong> (Krieger School of Arts & Sciences) and the <strong>Musicology Department</strong> (Peabody Conservatory). Her courses challenge students to think critically about how music functions in society.
                </p>
              </div>
            </div>

            {/* Credential 2 */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
              <div className="md:w-[30%]">
                <h4 className="text-xl font-bold text-primary leading-tight">Baltimore Symphony Orchestra</h4>
                <span className="text-sm text-accent font-bold uppercase tracking-wider mt-2 block">Scholar in Residence</span>
              </div>
              <div className="md:w-[70%] text-lg text-med-grey leading-relaxed">
                <p>
                  Delivering 18 public lectures annually, Anna brings music history to life for diverse audiences. Her multimedia presentations make complex musical ideas accessible, connecting classical repertoire to contemporary culture.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* SECTION 4: BOOKS & PUBLICATIONS - Hierarchy with Featured Card */}
      <section className="bg-[#F9FAFB] py-24 mb-24">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          <FadeIn delay={200}>
            <div className="flex items-center gap-3 mb-12 justify-center md:justify-start">
              <span className="h-px w-8 bg-accent"></span>
              <h3 className="text-2xl md:text-3xl font-sans font-bold text-primary">Books & Publications</h3>
            </div>
            
            {/* Asymmetric Flex Layout */}
            <div className="flex flex-col lg:flex-row gap-8 items-stretch">
              
              {/* FEATURED: Norton Book (40%) */}
              <div className="w-full lg:w-[40%]">
                <div className="bg-white/50 bg-gradient-to-b from-white to-[#FFF8F3] border-t-8 border-accent p-8 md:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:shadow-xl transition-all duration-300 h-full flex flex-col relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-700"></div>
                  
                  <span className="inline-block bg-accent text-white text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-sm mb-6 w-fit">
                    Featured Release
                  </span>
                  
                  <h4 className="text-3xl font-bold text-primary mb-2">On the Record</h4>
                  <p className="text-base text-warm-grey mb-6 font-medium">W.W. Norton • March 2026</p>
                  
                  <p className="text-charcoal text-lg leading-relaxed mb-8 flex-grow">
                    The surprising story of how iconic works of music sparked debate and action in the halls of Congress. A major trade release exploring music's influence on American democracy.
                  </p>
                  
                  <a href="#" className="bg-accent text-white px-8 py-3 rounded-lg font-bold text-sm hover:bg-orange-600 inline-flex items-center mt-auto w-fit shadow-md hover:-translate-y-1 transition-all">
                    Discover the Book <ArrowRight size={16} className="ml-2" />
                  </a>
                </div>
              </div>

              {/* Supporting Card 1: Children (30%) */}
              <div className="w-full lg:w-[30%]">
                <div className="bg-white border-t-4 border-secondary p-8 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
                  <span className="text-xs font-bold text-secondary uppercase tracking-widest mb-4">For Young Readers</span>
                  <h4 className="text-xl font-bold text-primary mb-2">Children's Series</h4>
                  <p className="text-sm text-warm-grey mb-4">Charlesbridge • 8 Titles</p>
                  <p className="text-med-grey text-sm leading-relaxed mb-6 flex-grow">
                    Award-winning picture books introducing classical music and jazz through story. Published internationally.
                  </p>
                  <a href="#" className="text-secondary font-bold text-sm hover:text-pink-500 inline-flex items-center mt-auto">
                    View Collection <ArrowRight size={14} className="ml-1" />
                  </a>
                </div>
              </div>

              {/* Supporting Card 2: Scholarly (30%) */}
              <div className="w-full lg:w-[30%]">
                <div className="bg-white border-t-4 border-primary p-8 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest mb-4">Academic Scholarship</span>
                  <h4 className="text-xl font-bold text-primary mb-2">Scholarly Works</h4>
                  <p className="text-sm text-warm-grey mb-4">Oxford & Cambridge UP</p>
                  <p className="text-med-grey text-sm leading-relaxed mb-6 flex-grow">
                     Explores how music intersects with culture, politics, and identity. Winner of the Bridge Book Award.
                  </p>
                  <a href="#" className="text-primary font-bold text-sm hover:text-blue-900 inline-flex items-center mt-auto">
                    View Publications <ArrowRight size={14} className="ml-1" />
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 5: IMPACT - Differentiated Treatments */}
      <section className="container mx-auto px-6 md:px-12 lg:px-16 max-w-6xl mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">
           
           {/* Music Ecosystems - Icon Treatment */}
           <FadeIn delay={200}>
             <div className="flex gap-6">
               <div className="shrink-0">
                 <div className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center shadow-lg">
                    <Music size={24} />
                 </div>
               </div>
               <div>
                 <h3 className="text-xl font-sans font-bold text-primary mb-4 pt-2">
                    Building Music Ecosystems
                 </h3>
                 <p className="text-med-grey leading-relaxed text-lg">
                   In 2016, Anna co-founded <strong>Music Policy Forum</strong>, advising local governments on sustainable music ecosystems. She served on the Board of the Baltimore Jazz Alliance and co-developed both the Washington DC and Baltimore Music Censuses.
                 </p>
               </div>
             </div>
           </FadeIn>

           {/* Media - Vertical Bar Treatment */}
           <FadeIn delay={300}>
             <div className="relative pl-8 border-l-4 border-primary">
               <h3 className="text-xl font-sans font-bold text-primary mb-4">
                  Media & Recognition
               </h3>
               <p className="text-med-grey leading-relaxed text-lg mb-6">
                 Featured on NPR's "Fresh Air," BBC's "Music Matters," and C-SPAN. She is a two-time Fulbright Fellow and recipient of the Bridge Book Award.
               </p>
               <a href="#" className="inline-block bg-accent text-white px-6 py-2.5 rounded-md font-bold text-sm hover:bg-orange-600 transition-colors shadow-sm">
                  View Media Appearances
               </a>
             </div>
           </FadeIn>
        </div>
      </section>

      {/* SECTION 6: EDUCATION - Editorial List Layout */}
      <section className="bg-white mb-24">
        <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-4xl">
          <FadeIn delay={100}>
            <div className="mb-12 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-sans font-bold text-primary inline-block pb-4 border-b-4 border-primary/20">
                Education
              </h3>
            </div>
            
            <div className="space-y-6">
              {/* Item 1 */}
              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 border-b border-gray-50 pb-4">
                <div className="md:w-[35%] font-bold text-primary text-lg">PhD in Musicology</div>
                <div className="md:w-[65%] text-med-grey text-lg">Duke University</div>
              </div>
              
              {/* Item 2 */}
              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 border-b border-gray-50 pb-4">
                <div className="md:w-[35%] font-bold text-primary text-lg">MA in Musicology</div>
                <div className="md:w-[65%] text-med-grey text-lg">Duke University</div>
              </div>
              
              {/* Item 3 */}
              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 border-b border-gray-50 pb-4">
                <div className="md:w-[35%] font-bold text-primary text-lg">Fulbright Fellow</div>
                <div className="md:w-[65%] text-med-grey text-lg">Copenhagen, Denmark <span className="text-sm text-warm-grey">(1993-1995)</span></div>
              </div>

              {/* Item 4 */}
              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 border-b border-gray-50 pb-4">
                <div className="md:w-[35%] font-bold text-primary text-lg">Fulbright Fellow</div>
                <div className="md:w-[65%] text-med-grey text-lg">Ghent, Belgium <span className="text-sm text-warm-grey">(1989-1990)</span></div>
              </div>

              {/* Item 5 */}
              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8">
                <div className="md:w-[35%] font-bold text-primary text-lg">BA in Art History & Music</div>
                <div className="md:w-[65%] text-med-grey text-lg">UNC Greensboro</div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 7: CONTACT - Enhanced Button */}
      <section className="container mx-auto px-6 md:px-12 lg:px-16 text-center max-w-2xl mb-24">
         <FadeIn delay={200}>
           <h3 className="text-2xl font-sans font-bold text-primary mb-6">Get in Touch</h3>
           <p className="text-lg text-med-grey mb-10">
             For speaking engagements, media inquiries, or event bookings, please contact Anna.
           </p>
           <button 
             onClick={onContactClick}
             className="bg-accent text-white px-10 py-5 rounded-lg font-bold text-lg hover:bg-orange-600 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3 mx-auto group"
           >
             <Mail size={20} className="group-hover:scale-110 transition-transform" />
             Contact Anna
           </button>
         </FadeIn>
      </section>

    </div>
  );
};