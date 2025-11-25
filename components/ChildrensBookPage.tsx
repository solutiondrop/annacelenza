import React from 'react';
import { FadeIn } from './FadeIn';
import { 
  ArrowRight, 
  BookOpen, 
  Star, 
  ShoppingCart, 
  Check, 
  Award, 
  Music, 
  Users, 
  Globe, 
  Quote,
  ExternalLink
} from 'lucide-react';

interface ChildrensBookPageProps {
  onNavigate: (page: string) => void;
}

export const ChildrensBookPage: React.FC<ChildrensBookPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white font-sans text-charcoal">
      
      {/* SECTION 1: HERO - Asymmetric Split */}
      <section className="relative w-full pt-32 md:pt-44 pb-24 md:pb-36 overflow-hidden">
        {/* Background Split: Cream top, White bottom transition */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-[#FFF8F3]">
           <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-pink-50/50 via-[#FFF8F3] to-[#FFF8F3]"></div>
        </div>

        <div className="container mx-auto px-6 md:px-12 lg:px-16 relative">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-12 md:gap-24">
            
            {/* Left Column: Book Cover (40%) */}
            <div className="w-full md:w-5/12 flex justify-center md:justify-end relative z-10 mt-4 md:mt-0 order-first md:order-none">
              <FadeIn direction="right" delay={200} className="relative group">
                <div 
                  className="relative w-[280px] md:w-[420px] aspect-[3/4] bg-white rounded-lg transform transition-all duration-700 rotate-2 hover:rotate-0 shadow-2xl hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.25)] hover:-translate-y-2 border border-gray-100"
                >
                  {/* Spine effect */}
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-white/20 z-20 pointer-events-none rounded-l-lg"></div>
                  <div className="absolute top-0 left-2 w-[1px] h-full bg-black/5 z-20 pointer-events-none"></div>
                  
                  {/* Actual Cover Image */}
                  <img 
                    src="https://picsum.photos/800/1066?random=103" 
                    alt="Duke Ellington's Nutcracker Suite Book Cover"
                    className="w-full h-full object-cover rounded-lg" 
                  />
                </div>
              </FadeIn>
            </div>

            {/* Right Column: Content (60%) */}
            <div className="w-full md:w-7/12 pt-2 md:pt-4 text-center md:text-left relative">
              
              <FadeIn delay={0}>
                {/* Category Eyebrow with Pink Accent */}
                <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
                  <span className="w-10 h-[2px] bg-[#F8B4D9]"></span>
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#F8B4D9]">
                    Children's Books
                  </span>
                </div>
              </FadeIn>
              
              <FadeIn delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-3 leading-tight font-sans">
                  Duke Ellington's<br/>Nutcracker Suite
                </h1>
                <h2 className="text-xl md:text-2xl font-serif italic text-med-grey mb-6">
                  A Jazz Twist on a Holiday Classic
                </h2>
                
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-sm mb-8 text-med-grey">
                  <span className="font-bold text-primary">by Anna Harwell Celenza</span>
                  <span className="hidden md:inline">•</span>
                  <span>Charlesbridge Publishing</span>
                  <span className="hidden md:inline">•</span>
                  <span className="inline-flex items-center bg-gray-100 px-2 py-1 rounded text-xs uppercase tracking-wide font-bold text-charcoal">
                    Ages 4-10
                  </span>
                </div>
              </FadeIn>

              <FadeIn delay={200}>
                <p className="text-lg text-med-grey leading-relaxed mb-8 max-w-prose mx-auto md:mx-0 font-normal">
                  When Duke Ellington and Billy Strayhorn decide to create a jazz version of Tchaikovsky's Nutcracker Suite, they discover that "Swinging the Classics" means making something completely new. This award-winning picture book introduces young readers to Duke Ellington's groundbreaking jazz composition through an engaging story and stunning illustrations.
                </p>
              </FadeIn>

              {/* Awards Badges */}
              <FadeIn delay={300}>
                <div className="mb-10 flex flex-col md:flex-row items-center md:items-start gap-4">
                   <span className="text-[10px] font-bold uppercase tracking-widest text-[#F8B4D9] mt-1.5">Award Winning</span>
                   <div className="flex flex-wrap justify-center md:justify-start gap-3">
                      {["Bank Street Best Book", "CCBC Choices 2012", "Oppenheim Gold Seal"].map((award, i) => (
                        <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#F8B4D9]/30 bg-white shadow-sm text-xs font-semibold text-primary">
                           <Star size={12} className="text-[#F8B4D9] fill-[#F8B4D9]" /> {award}
                        </span>
                      ))}
                   </div>
                </div>
              </FadeIn>

              {/* CTAs */}
              <FadeIn delay={400}>
                <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start mb-8">
                  <button 
                    className="bg-accent text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:bg-orange-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Buy Now <ShoppingCart size={18} />
                  </button>

                  <button 
                    className="bg-transparent border-2 border-primary text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Preview Pages <BookOpen size={18} />
                  </button>
                </div>
                
                <div className="text-xs text-warm-grey uppercase tracking-wide font-medium">
                  Also available at: Amazon | Charlesbridge Direct | Barnes & Noble | Bookshop.org
                </div>
                <div className="text-xs text-warm-grey mt-2">
                  Available in English, Chinese, Japanese, Korean, and Italian
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE STORY */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-4xl text-center md:text-left">
           <FadeIn delay={100}>
             <div className="flex flex-col items-center mb-12">
               <h2 className="text-3xl md:text-4xl font-sans font-bold text-primary mb-4 relative pb-4">
                 The Story
                 <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60px] h-[3px] bg-[#F8B4D9]"></span>
               </h2>
             </div>
             
             <div className="prose prose-lg text-med-grey leading-relaxed max-w-none">
               <p className="mb-6">
                 When Duke Ellington and Billy Strayhorn decide to swing Tchaikovsky's <em>Nutcracker Suite</em>, they face a creative challenge: how do you honor a masterpiece while making it your own?
               </p>
               <p className="mb-8">
                 In this beautifully illustrated story, young readers follow Duke and Billy as they transform the famous ballet music into something entirely new—a jazz composition that became a landmark recording. Through Anna Celenza's engaging narrative and stunning artwork, children discover:
               </p>
               
               <div className="bg-[#FFF8F3] p-8 rounded-lg border-l-4 border-[#F8B4D9] my-10 not-prose">
                 <p className="text-xl md:text-2xl font-serif italic text-primary leading-relaxed text-center">
                   "Billy had a vision: 'We could swing the classics!'"
                 </p>
               </div>

               <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none pl-0 not-prose">
                 {[
                   "How jazz musicians reimagine classical music",
                   "The creative process behind Duke Ellington's 1960 album",
                   "The importance of musical innovation and artistic courage",
                   "The connection between classical and jazz traditions"
                 ].map((item, i) => (
                   <li key={i} className="flex items-start gap-3 text-base">
                     <span className="w-1.5 h-1.5 rounded-full bg-[#F8B4D9] mt-2.5 shrink-0"></span>
                     {item}
                   </li>
                 ))}
               </ul>
             </div>
           </FadeIn>
        </div>
      </section>

      {/* SECTION 3: EDUCATIONAL VALUE */}
      <section className="py-20 bg-[#F9FAFB]">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          <FadeIn delay={0}>
             <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-sans font-bold text-primary mb-4 relative inline-block pb-4">
                 Why Educators & Parents Love This Book
                 <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60px] h-[3px] bg-[#F8B4D9]"></span>
               </h2>
             </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 max-w-6xl mx-auto">
            {/* Learning Outcomes */}
            <FadeIn delay={100}>
               <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-3">
                 <span className="p-2 bg-[#F8B4D9]/20 rounded-full text-primary"><Award size={20} /></span>
                 Learning Outcomes
               </h3>
               <ul className="space-y-4">
                 {[
                   "Introduces children ages 4-10 to Duke Ellington and jazz music",
                   "Teaches musical innovation and creative problem-solving",
                   "Connects classical music traditions to jazz history",
                   "Explores themes of artistic courage and collaboration",
                   "Includes historical context and back matter for deeper learning"
                 ].map((item, i) => (
                   <li key={i} className="flex items-start gap-3 text-lg text-med-grey">
                      <Check size={20} className="text-[#F8B4D9] mt-1 shrink-0" strokeWidth={3} />
                      {item}
                   </li>
                 ))}
               </ul>
            </FadeIn>

            {/* Perfect For */}
            <FadeIn delay={200}>
               <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-3">
                 <span className="p-2 bg-primary/10 rounded-full text-primary"><Users size={20} /></span>
                 Perfect For
               </h3>
               <ul className="space-y-4">
                 {[
                   "Music classrooms and homeschool curricula",
                   "Introducing classical composers to young readers",
                   "Black History Month and jazz education",
                   "Holiday reading with a cultural twist",
                   "Building children's music appreciation skills"
                 ].map((item, i) => (
                   <li key={i} className="flex items-start gap-3 text-lg text-med-grey">
                      <span className="w-2 h-2 rounded-full bg-primary mt-2.5 shrink-0"></span>
                      {item}
                   </li>
                 ))}
               </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SECTION 4: AWARDS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          <FadeIn delay={0}>
             <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-sans font-bold text-primary">Award-Winning Excellence</h2>
             </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
             {[
               { title: "Bank Street College", sub: "Best Children's Books of the Year", desc: "Recognizing exceptional quality in children's literature" },
               { title: "CCBC Choices", sub: "2012 Selection", desc: "Cooperative Children's Book Center recommended title" },
               { title: "Oppenheim Toy Portfolio", sub: "Gold Seal Book Award", desc: "Best picture books for family enjoyment and learning" }
             ].map((award, i) => (
               <FadeIn key={i} delay={i * 100} className="h-full">
                 <div className="h-full border border-gray-100 p-8 rounded-xl text-center shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#F8B4D9] to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
                    <Award className="mx-auto text-[#F8B4D9] mb-4 w-8 h-8" />
                    <h3 className="text-lg font-bold text-primary mb-1">{award.title}</h3>
                    <div className="text-xs font-bold uppercase tracking-widest text-[#F8B4D9] mb-4">{award.sub}</div>
                    <p className="text-med-grey text-sm leading-relaxed">{award.desc}</p>
                 </div>
               </FadeIn>
             ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: SERIES */}
      <section className="py-24 bg-[#FFF8F3]">
        <div className="container mx-auto px-6 md:px-12 lg:px-16 text-center">
          <FadeIn delay={0}>
            <h2 className="text-3xl font-sans font-bold text-primary mb-4">Part of an Award-Winning Series</h2>
            <p className="text-lg text-med-grey max-w-2xl mx-auto mb-12">
              Duke Ellington's Nutcracker Suite is one of eight picture books introducing children to classical music masterpieces.
            </p>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-12 opacity-90">
             {[1, 2, 3, 4, 5].map((item, i) => (
                <div key={i} className="group cursor-pointer">
                   <div className="bg-white p-2 shadow-sm rounded-md mb-3 transform group-hover:-translate-y-2 transition-transform duration-300">
                      <div className="aspect-[3/4] bg-gray-100 rounded-sm overflow-hidden relative">
                         <img src={`https://picsum.photos/300/400?random=${104+i}`} className="w-full h-full object-cover" alt="Book cover" />
                         {/* Hover Overlay */}
                         <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="text-white text-xs font-bold uppercase tracking-widest border border-white px-3 py-1">View</span>
                         </div>
                      </div>
                   </div>
                   <p className="text-xs font-bold text-primary group-hover:text-accent transition-colors">
                      {["Gershwin's Rhapsody", "Vivaldi's Seasons", "Bach's Goldberg", "Beethoven's Heroic", "Haydn's Farewell"][i]}
                   </p>
                </div>
             ))}
          </div>
          
          <button 
             onClick={() => onNavigate('books')}
             className="inline-flex items-center text-accent font-bold uppercase tracking-widest text-sm hover:text-orange-700 group"
          >
             Explore All Children's Books <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* SECTION 6: AUTHOR */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-6xl">
           <div className="flex flex-col md:flex-row gap-12 items-center">
              {/* Photo (30%) */}
              <div className="w-full md:w-[30%]">
                 <FadeIn direction="right">
                    <img src="https://picsum.photos/400/500?random=50" alt="Anna Harwell Celenza" className="w-full rounded-2xl shadow-xl" />
                 </FadeIn>
              </div>

              {/* Bio (70%) */}
              <div className="w-full md:w-[70%]">
                 <FadeIn delay={200}>
                    <h2 className="text-3xl font-sans font-bold text-primary mb-6">About Anna Harwell Celenza</h2>
                    <div className="prose prose-lg text-med-grey mb-8 leading-relaxed">
                       <p>
                          Anna Harwell Celenza is an award-winning children's book author and professor at Johns Hopkins University. Her eight picture books, all published by Charlesbridge, have won numerous awards including Bank Street College Best Children's Books, Parents' Choice Awards, and the Independent Publishers Association Best Picture Book.
                       </p>
                       <p>
                          Anna is also a two-time Fulbright Fellow and Scholar in Residence for the Baltimore Symphony Orchestra, where she delivers 18 public lectures annually on music history and appreciation.
                       </p>
                    </div>

                    {/* Cross Promo Box */}
                    <div className="bg-[#2E5C8A]/5 border border-primary/20 border-l-4 border-l-primary p-6 rounded-r-lg mb-8">
                       <p className="text-base text-primary/80 mb-3">
                          <strong>For Scholars & Enthusiasts:</strong> Anna also edited <em>The Cambridge Companion to Duke Ellington</em> (2022), a scholarly exploration of Ellington's musical legacy.
                       </p>
                       <a href="#" className="text-primary font-bold text-sm hover:underline flex items-center gap-1">
                          View Scholarly Works <ExternalLink size={14} />
                       </a>
                    </div>

                    <button 
                       onClick={() => onNavigate('about')}
                       className="text-accent font-bold uppercase tracking-widest text-sm hover:text-orange-700"
                    >
                       Read Full Biography →
                    </button>
                 </FadeIn>
              </div>
           </div>
        </div>
      </section>

      {/* SECTION 7: PREVIEW */}
      <section className="py-24 bg-[#F9FAFB]">
        <div className="container mx-auto px-6 md:px-12 lg:px-16 text-center">
           <FadeIn delay={0}>
              <h2 className="text-3xl font-sans font-bold text-primary mb-12">Preview Pages from Inside</h2>
              
              <div className="max-w-4xl mx-auto bg-white p-4 shadow-sm border border-gray-200 rounded-lg aspect-video flex items-center justify-center relative overflow-hidden group">
                 {/* Placeholder for real embed */}
                 <div className="text-center">
                    <BookOpen size={48} className="mx-auto text-[#F8B4D9] mb-4 opacity-50" />
                    <h3 className="text-xl font-bold text-primary mb-2">Look Inside Feature</h3>
                    <p className="text-med-grey mb-6">Preview select pages from the book courtesy of Charlesbridge Publishing.</p>
                    <button className="bg-primary text-white px-6 py-2 rounded-lg font-bold hover:bg-[#1e3f63] transition-colors">
                       Open Preview
                    </button>
                 </div>
              </div>
           </FadeIn>
        </div>
      </section>

      {/* SECTION 8: REVIEWS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-5xl">
           <FadeIn delay={0}>
              <div className="text-center mb-16">
                 <h2 className="text-3xl md:text-4xl font-sans font-bold text-primary">What Readers Are Saying</h2>
              </div>
           </FadeIn>

           <div className="space-y-12">
              {[
                 { quote: "A brilliant introduction to Duke Ellington's genius and the art of musical reinvention. Celenza makes jazz history accessible and exciting for young readers.", author: "School Library Journal" },
                 { quote: "My students were captivated by the story and immediately wanted to listen to the music. This book sparked meaningful conversations about creativity and innovation.", author: "Music Teacher, Boston" },
                 { quote: "Stunning illustrations and engaging narrative make this a must-have for any classroom or family library. A perfect blend of education and entertainment.", author: "Kirkus Reviews" }
              ].map((review, i) => (
                 <FadeIn key={i} delay={i * 100}>
                    <div className="relative pl-10 md:pl-16">
                       <Quote className="absolute top-0 left-0 w-8 h-8 md:w-12 md:h-12 text-[#F8B4D9] opacity-40 transform -scale-x-100" />
                       <p className="text-xl md:text-2xl font-serif italic text-med-grey mb-4 leading-relaxed">
                          "{review.quote}"
                       </p>
                       <div className="font-bold text-primary uppercase tracking-wider text-sm">
                          — {review.author}
                       </div>
                    </div>
                 </FadeIn>
              ))}
           </div>
        </div>
      </section>

      {/* SECTION 9: PURCHASE */}
      <section className="py-24 bg-[#2E5C8A] text-white text-center">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
           <FadeIn delay={0}>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Get Your Copy Today</h2>
              <p className="text-xl text-white/80 mb-10 font-light">Available in hardcover, paperback, and digital formats</p>
              
              <button className="bg-accent text-white px-12 py-5 rounded-lg font-bold text-xl shadow-lg hover:bg-orange-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 mb-10">
                 Buy Now
              </button>
              
              <div className="flex flex-wrap justify-center gap-6 text-sm text-white/70 uppercase tracking-wide font-medium items-center">
                 <span>Available at:</span>
                 <span className="hover:text-white transition-colors cursor-pointer flex items-center gap-2"><ShoppingCart size={14} /> Amazon</span>
                 <span className="opacity-30">|</span>
                 <span className="hover:text-white transition-colors cursor-pointer">Charlesbridge Direct</span>
                 <span className="opacity-30">|</span>
                 <span className="hover:text-white transition-colors cursor-pointer">Barnes & Noble</span>
                 <span className="opacity-30">|</span>
                 <span className="hover:text-white transition-colors cursor-pointer">Bookshop.org</span>
              </div>
              
              <div className="mt-8 text-xs text-white/40">
                 Also available in Chinese, Japanese, Korean, and Italian editions
              </div>
           </FadeIn>
        </div>
      </section>

      {/* SECTION 10: RELATED */}
      <section className="py-24 bg-[#FFF8F3]">
         <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-6xl">
            <FadeIn delay={0}>
               <h2 className="text-3xl font-bold text-primary mb-12 border-b border-primary/10 pb-4">Explore More</h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {/* Card 1: Children's */}
               <FadeIn delay={100} className="h-full">
                  <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all h-full flex flex-col">
                     <h3 className="text-xl font-bold text-primary mb-3">More Award-Winning Children's Books</h3>
                     <p className="text-med-grey mb-6 flex-grow">
                        Explore the complete collection of classical music picture books, featuring Bach, Beethoven, Vivaldi, and more.
                     </p>
                     <button 
                        onClick={() => onNavigate('books')}
                        className="text-accent font-bold uppercase tracking-widest text-sm hover:underline text-left"
                     >
                        View All Children's Books →
                     </button>
                  </div>
               </FadeIn>

               {/* Card 2: Scholarly */}
               <FadeIn delay={200} className="h-full">
                  <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all h-full flex flex-col">
                     <h3 className="text-xl font-bold text-primary mb-3">The Cambridge Companion to Duke Ellington</h3>
                     <p className="text-med-grey mb-6 flex-grow">
                        Edited by Anna Harwell Celenza. A comprehensive scholarly exploration of Ellington's musical legacy for adult readers.
                     </p>
                     <button 
                        onClick={() => onNavigate('books')}
                        className="text-primary font-bold uppercase tracking-widest text-sm hover:underline text-left"
                     >
                        View Scholarly Works →
                     </button>
                  </div>
               </FadeIn>
            </div>
         </div>
      </section>

    </div>
  );
};
