import React, { useState } from 'react';
import { FadeIn } from './FadeIn';
import { 
  ArrowRight, 
  Award, 
  Globe, 
  Book, 
  Library, 
  Quote, 
  ExternalLink, 
  Check, 
  Copy,
  Mic2,
  Landmark,
  Users
} from 'lucide-react';

interface ScholarlyBookPageProps {
  onNavigate: (page: string) => void;
}

export const ScholarlyBookPage: React.FC<ScholarlyBookPageProps> = ({ onNavigate }) => {
  const [copiedCitation, setCopiedCitation] = useState<string | null>(null);

  const handleCopy = (text: string, format: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCitation(format);
    setTimeout(() => setCopiedCitation(null), 2000);
  };

  return (
    <div className="bg-white font-sans text-charcoal">
      
      {/* SECTION 1: HERO - Asymmetric Split */}
      <section className="relative w-full pt-32 md:pt-44 pb-20 md:pb-32 overflow-hidden bg-[#F9FAFB]">
        {/* Background Subtle Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F0F4F8] to-white"></div>

        <div className="container mx-auto px-6 md:px-12 lg:px-16 relative">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-12 lg:gap-24">
            
            {/* Left Column: Book Cover (35%) */}
            <div className="w-full md:w-[35%] flex justify-center md:justify-end relative z-10 mt-4 md:mt-0 order-first md:order-none">
              <FadeIn direction="right" delay={200} className="relative group">
                {/* Book Container with professional shadow */}
                <div 
                  className="relative w-[260px] md:w-[360px] aspect-[2/3] bg-white rounded-sm shadow-2xl border border-gray-200 transform md:rotate-1 hover:rotate-0 transition-transform duration-700"
                >
                  {/* Spine effect */}
                  <div className="absolute top-0 left-0 w-1 h-full bg-white/20 z-20 pointer-events-none"></div>
                  <div className="absolute top-0 left-1 w-[1px] h-full bg-black/10 z-20 pointer-events-none"></div>
                  
                  {/* Cover Image */}
                  <img 
                    src="https://picsum.photos/800/1200?random=202" 
                    alt="Jazz Italian Style Book Cover"
                    className="w-full h-full object-cover rounded-sm" 
                  />
                </div>
              </FadeIn>
            </div>

            {/* Right Column: Content (65%) */}
            <div className="w-full md:w-[65%] pt-2 md:pt-4 text-center md:text-left relative">
              
              <FadeIn delay={0}>
                {/* Category Eyebrow with Blue Accent */}
                <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
                  <span className="w-10 h-[2px] bg-[#2E5C8A]"></span>
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#2E5C8A]">
                    Scholarly Works
                  </span>
                </div>
              </FadeIn>
              
              <FadeIn delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal mb-4 leading-tight font-sans tracking-tight">
                  Jazz Italian Style
                </h1>
                <h2 className="text-xl md:text-2xl font-normal text-[#2E5C8A] mb-6 leading-relaxed">
                  From its Origins in New Orleans to Fascist Italy and Sinatra
                </h2>
                
                <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-6 mb-8">
                   <h4 className="text-lg font-bold text-charcoal">by Anna Harwell Celenza</h4>
                   <span className="hidden md:block text-gray-300">|</span>
                   <p className="text-med-grey font-medium">Cambridge University Press • 2017</p>
                </div>

                {/* Award Badge */}
                <div className="inline-flex items-center gap-3 bg-white border border-[#2E5C8A]/20 px-4 py-2 rounded-lg shadow-sm mb-8">
                   <Award className="text-[#2E5C8A]" size={20} />
                   <div className="text-left">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-[#2E5C8A]">Award Winning</div>
                      <div className="text-sm font-bold text-charcoal">Bridge Book Award 2017</div>
                   </div>
                </div>

                <div className="text-sm text-med-grey italic mb-8 flex items-center justify-center md:justify-start gap-2">
                   <Globe size={14} /> Also published in Italian translation
                </div>
              </FadeIn>

              <FadeIn delay={200}>
                <p className="text-lg text-med-grey leading-relaxed mb-10 max-w-prose mx-auto md:mx-0 font-normal">
                  How did jazz travel from New Orleans to Italy, and what happened when Mussolini's fascist regime tried to control it? This award-winning book traces jazz's transatlantic journey, revealing how Italian musicians, critics, and politicians transformed American jazz into something distinctly Italian—culminating in Frank Sinatra's career and legacy.
                </p>
              </FadeIn>

              {/* CTAs */}
              <FadeIn delay={300}>
                <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start mb-6">
                  <button 
                    className="bg-accent text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:bg-orange-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Purchase Book
                  </button>

                  <button 
                    className="bg-transparent border-2 border-[#2E5C8A] text-[#2E5C8A] px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#2E5C8A] hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    View on Cambridge <ExternalLink size={18} />
                  </button>
                </div>
                
                <div className="text-xs text-warm-grey font-medium">
                  Also available at: Amazon | Barnes & Noble | Bookshop.org | Cambridge University Press
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: BOOK DESCRIPTION */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          <FadeIn delay={0}>
             <div className="max-w-4xl mx-auto">
               <div className="mb-10">
                 <h2 className="text-3xl font-sans font-bold text-[#2E5C8A] inline-block relative pb-4">
                   About the Book
                   <span className="absolute bottom-0 left-0 w-[60px] h-[3px] bg-[#2E5C8A]"></span>
                 </h2>
               </div>

               <div className="prose prose-lg prose-slate text-med-grey max-w-none leading-relaxed">
                 <p className="mb-6">
                   <em>Jazz Italian Style</em> explores a complex era in music history, when politics and popular culture collided with national identity and technology. When jazz arrived in Italy at the conclusion of World War I, it quickly became part of the local music culture. In Italy, thanks to the gramophone and radio, many Italian listeners paid little attention to a performer's national and ethnic identity. Nick LaRocca (Italian-American), Gorni Kramer (Italian), the Trio Lescano (Jewish-Dutch), and Louis Armstrong (African-American), to name a few, all found equal footing in the Italian soundscape. The book reveals how Italians made jazz their own, and how, by the mid-1930s, a genre of jazz distinguishable from American varieties and supported by Mussolini began to flourish in northern Italy and in its turn influenced Italian-American musicians. Most importantly, the book recovers a lost repertoire and an array of musicians whose stories and performances are compelling and well worth remembering.
                 </p>

                 <ul className="mb-8 list-disc pl-6 space-y-2 text-med-grey marker:text-[#2E5C8A]">
                    <li>Offers the first Anglo-American study of Italian jazz, introducing readers to a repertoire of the history of jazz that has largely been unknown outside Italy</li>
                    <li>Discusses jazz in a transnational context, allowing readers to see the influence of technology, economics, culture and immigration practices</li>
                    <li>Provides the first in-depth examination of Italian influences on the development of American popular music, appealing to a wider range of readers with an interest in popular music</li>
                 </ul>
                 
                 <div className="bg-[#F0F4F8] p-6 rounded-lg border-l-4 border-[#2E5C8A]">
                    <p className="text-[#2E5C8A] font-bold">
                       Scholars and general readers interested in jazz history, Italian cultural studies, fascism, or the global circulation of American popular culture will find this book essential reading.
                    </p>
                 </div>
               </div>
             </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 3: TABLE OF CONTENTS */}
      <section className="py-20 bg-[#F9FAFB]">
        <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-3xl">
          <FadeIn delay={0}>
             <div className="mb-12 text-center">
               <h2 className="text-3xl font-sans font-bold text-[#2E5C8A] inline-block relative pb-4">
                 Contents
                 <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60px] h-[3px] bg-[#2E5C8A]"></span>
               </h2>
             </div>

             <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-gray-200/50">
                <ul className="space-y-6">
                   {[
                      "Italians and the origins of jazz",
                      "Jazz crosses the Atlantic",
                      "Jazz and fascism",
                      "Jazz Italian style",
                      "A nation divided"
                   ].map((chapter, i) => (
                      <li key={i} className="flex gap-6 items-center border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                         <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#2E5C8A]/10 text-[#2E5C8A] font-bold flex items-center justify-center text-sm">
                           {i+1}
                         </span>
                         <span className="text-lg font-medium text-charcoal">{chapter}</span>
                      </li>
                   ))}
                </ul>
                
                <div className="mt-8 pt-8 border-t border-gray-100 text-sm text-warm-grey text-center italic">
                   <p>Includes Acknowledgments, Bibliography, Index, and 45 archival illustrations.</p>
                </div>
             </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 4: RESEARCH CONTRIBUTIONS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
           <FadeIn delay={0}>
             <div className="text-center max-w-3xl mx-auto mb-16">
               <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#2E5C8A] mb-4">
                  Research Contributions
               </h2>
               <p className="text-lg text-med-grey">
                  Original scholarship at the intersection of musicology, cultural history, and political science.
               </p>
             </div>
           </FadeIn>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { 
                 icon: Globe, 
                 title: "Transnational Jazz History", 
                 desc: "Traces jazz's transatlantic journey from New Orleans to Italy, revealing how music crosses borders and transforms in new cultural contexts." 
               },
               { 
                 icon: Landmark, 
                 title: "Fascism & Cultural Politics", 
                 desc: "Examines how Mussolini's regime negotiated American jazz, revealing the complex relationship between fascist cultural policies and modernist art forms." 
               },
               { 
                 icon: Users, 
                 title: "Italian-American Identity", 
                 desc: "Explores how Frank Sinatra's vocal style and career emerged from Italian-American cultural history and jazz's Italian transformation." 
               },
             ].map((theme, idx) => (
               <FadeIn key={idx} delay={idx * 100} className="h-full">
                 <div className="h-full bg-white p-8 rounded-sm border border-gray-100 shadow-sm hover:shadow-md hover:border-[#2E5C8A]/30 transition-all duration-300 group">
                    <div className="w-12 h-12 rounded-full bg-[#2E5C8A]/5 text-[#2E5C8A] flex items-center justify-center mb-6 group-hover:bg-[#2E5C8A] group-hover:text-white transition-colors duration-300">
                      <theme.icon size={24} />
                    </div>
                    
                    <h4 className="text-xl font-bold text-[#2E5C8A] mb-3">{theme.title}</h4>
                    <p className="text-charcoal/80 leading-relaxed">{theme.desc}</p>
                 </div>
               </FadeIn>
             ))}
           </div>
        </div>
      </section>

      {/* SECTION 5: AWARD CALLOUT */}
      <section className="py-20 bg-[#FFF8F3] border-y border-orange-100/50">
         <div className="container mx-auto px-6 md:px-12 lg:px-16">
            <FadeIn delay={0}>
               <div className="max-w-4xl mx-auto bg-white border-l-8 border-[#2E5C8A] rounded-r-lg shadow-sm p-8 md:p-12 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#2E5C8A]/5 rounded-full -mr-10 -mt-10 blur-2xl"></div>
                  
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-6 relative z-10">
                     <div className="bg-[#2E5C8A] text-white p-4 rounded-full shadow-lg shrink-0">
                        <Award size={32} />
                     </div>
                     <div>
                        <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#2E5C8A] mb-2">Award Winning Scholarship</div>
                        <h3 className="text-2xl md:text-3xl font-bold text-charcoal mb-4">Bridge Book Award 2017</h3>
                        <p className="text-med-grey italic mb-6 text-lg">
                           "The Bridge Book Award is proposed as a 'bridge' that unites Italian and American cultures with the aim of strengthening mutual understanding through Literature."
                        </p>
                        <div className="bg-[#F9FAFB] p-4 rounded text-sm text-charcoal/80 leading-relaxed border border-gray-100">
                           <span className="font-bold text-[#2E5C8A] block mb-1">Italian Edition:</span>
                           Thanks to the Prize the book has been translated in Italian and published in Italy by Carocci Editore with the title <em>Jazz all’italiana. Da New Orleans all'Italia fascista e a Sinatra.</em>
                        </div>
                     </div>
                  </div>
               </div>
            </FadeIn>
         </div>
      </section>

      {/* SECTION 6: REVIEWS */}
      <section className="py-24 bg-white">
         <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-4xl">
            <FadeIn delay={0}>
               <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#2E5C8A]">Reviews & Academic Reception</h2>
               </div>
            </FadeIn>

            <div className="space-y-16">
               {[
                  { 
                     quote: "… wide-ranging, full of intriguing information, and refreshingly straightforward … the glory of Celenza’s book is the information it offers - subtle illumination of areas of the subject that I was ignorant of, and I am sure my ignorance is not my sole property. And the fruits of her investigation are the substance of this appreciation of her book … I salute this book for adding information to my mental hoard …", 
                     source: "Jazz Lives" 
                  },
                  { 
                     quote: "Celenza’s extensive research on Italian original sources, clear narration, and exhaustive bibliography will be extremely useful and should stimulate further work.", 
                     source: "Francesco Martinelli, Italian American Review" 
                  }
               ].map((review, i) => (
                  <FadeIn key={i} delay={i * 100}>
                     <div className="relative pl-8 md:pl-16 border-l-2 border-[#2E5C8A]/10">
                        <Quote className="absolute top-0 left-0 md:left-4 w-6 h-6 text-[#2E5C8A] opacity-30 transform -scale-x-100" />
                        <p className="text-lg md:text-xl font-serif italic text-med-grey mb-4 leading-relaxed">
                           "{review.quote}"
                        </p>
                        <div className="font-bold text-[#2E5C8A] text-base">
                           — {review.source}
                        </div>
                     </div>
                  </FadeIn>
               ))}
            </div>
         </div>
      </section>

      {/* SECTION 8: ABOUT AUTHOR (Previously Section 7/8 was methodology, now removed) */}
      <section className="py-24 bg-[#F9FAFB] border-t border-gray-100">
         <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-6xl">
            <div className="flex flex-col md:flex-row gap-12 items-start">
               {/* Photo (25%) */}
               <div className="w-full md:w-[25%]">
                  <FadeIn direction="right">
                     <div className="relative">
                        <div className="absolute inset-0 bg-[#2E5C8A]/10 rounded-2xl transform translate-x-2 translate-y-2"></div>
                        <img src="https://picsum.photos/400/500?random=50" alt="Anna Harwell Celenza" className="w-full rounded-2xl shadow-lg relative z-10" />
                     </div>
                  </FadeIn>
               </div>

               {/* Bio (75%) */}
               <div className="w-full md:w-[75%]">
                  <FadeIn delay={200}>
                     <h2 className="text-3xl font-sans font-bold text-[#2E5C8A] mb-6">About Anna Harwell Celenza</h2>
                     
                     <div className="prose prose-lg text-med-grey mb-8 leading-relaxed max-w-none">
                        <p>
                           Anna Harwell Celenza is a professor at Johns Hopkins University, where she holds a joint appointment in The Writing Seminars (Krieger School of Arts & Sciences) and the Musicology Department (Peabody Conservatory).
                        </p>
                        <p>
                           A two-time Fulbright Fellow (Copenhagen 1993-1995; Ghent, Belgium 1989-1990), Anna has published extensively on European and American music history. Her scholarly works include <em>Music and Human Flourishing</em> (Oxford University Press, 2023) and <em>The Cambridge Companion to Gershwin</em> (2019).
                        </p>
                     </div>

                     {/* Credentials Box */}
                     <div className="bg-white border-l-4 border-[#2E5C8A] p-6 mb-8 rounded-r-lg shadow-sm">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-[#2E5C8A] mb-4">Academic Credentials</h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-8 text-sm text-charcoal">
                           <li className="flex items-center gap-2"><Check size={14} className="text-[#2E5C8A]"/> PhD in Musicology, Duke University</li>
                           <li className="flex items-center gap-2"><Check size={14} className="text-[#2E5C8A]"/> MA in Musicology, Duke University</li>
                           <li className="flex items-center gap-2"><Check size={14} className="text-[#2E5C8A]"/> Fulbright Fellow, Denmark</li>
                           <li className="flex items-center gap-2"><Check size={14} className="text-[#2E5C8A]"/> Fulbright Fellow, Belgium</li>
                        </ul>
                     </div>

                     <button 
                        onClick={() => onNavigate('about')}
                        className="text-accent font-bold uppercase tracking-widest text-sm hover:underline"
                     >
                        Read Full Academic Biography →
                     </button>
                  </FadeIn>
               </div>
            </div>
         </div>
      </section>

      {/* SECTION 9: RELATED WORKS */}
      <section className="py-20 bg-white">
         <div className="container mx-auto px-6 md:px-12 lg:px-16">
            <FadeIn delay={0}>
               <div className="text-center mb-12">
                  <h2 className="text-3xl font-sans font-bold text-[#2E5C8A]">Related Scholarly Works</h2>
               </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                  { title: "The Cambridge Companion to Gershwin", role: "Editor", year: "2019", cover: "203" },
                  { title: "Music and Human Flourishing", role: "Author", year: "2023", cover: "204" },
                  { title: "The Cambridge Companion to Duke Ellington", role: "Contributor", year: "2014", cover: "205" },
               ].map((book, i) => (
                  <FadeIn key={i} delay={i * 100} className="h-full">
                     <div className="bg-[#F9FAFB] p-6 rounded-lg shadow-sm hover:shadow-md transition-all border border-gray-100 h-full flex flex-col items-center text-center group">
                        <div className="w-24 h-36 bg-white mb-4 shadow-sm relative overflow-hidden group-hover:scale-105 transition-transform">
                           <img src={`https://picsum.photos/200/300?random=${book.cover}`} className="w-full h-full object-cover opacity-90" alt={book.title} />
                        </div>
                        <h3 className="font-bold text-[#2E5C8A] mb-1 line-clamp-2">{book.title}</h3>
                        <p className="text-xs text-warm-grey uppercase tracking-wide mb-4">{book.role} • {book.year}</p>
                        <button 
                           onClick={() => onNavigate('books')}
                           className="text-sm font-bold text-accent hover:underline mt-auto"
                        >
                           Learn More
                        </button>
                     </div>
                  </FadeIn>
               ))}
            </div>
         </div>
      </section>

      {/* SECTION 10: MEDIA FEATURE */}
      <section className="py-20 bg-[#F9FAFB]">
         <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-4xl">
            <FadeIn delay={0}>
               <div className="flex items-center gap-4 mb-8">
                  <span className="h-px w-10 bg-[#2E5C8A]"></span>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#2E5C8A]">Discussing This Book</span>
               </div>
               
               <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center hover:border-[#2E5C8A] transition-colors group cursor-pointer shadow-sm" onClick={() => onNavigate('media')}>
                  <div className="shrink-0 bg-[#F0F4F8] w-16 h-16 rounded-full flex items-center justify-center text-[#2E5C8A]">
                     <Mic2 size={32} />
                  </div>
                  <div className="flex-grow">
                     <div className="flex flex-wrap gap-3 mb-2">
                        <span className="bg-[#2E5C8A] text-white text-[10px] font-bold uppercase px-2 py-1 rounded">Podcast</span>
                        <span className="text-accent font-bold text-sm">New Books Network</span>
                     </div>
                     <h3 className="text-xl font-bold text-charcoal mb-2 group-hover:text-[#2E5C8A] transition-colors">Jazz Italian Style: Interview with Anna Celenza</h3>
                     <p className="text-med-grey text-sm mb-0">In-depth discussion of the book's research, themes, and contributions.</p>
                  </div>
                  <div className="shrink-0">
                     <button className="text-accent font-bold text-sm uppercase tracking-wide flex items-center gap-2">
                        Listen <ArrowRight size={16} />
                     </button>
                  </div>
               </div>
            </FadeIn>
         </div>
      </section>

      {/* SECTION 11: PURCHASE & AVAILABILITY */}
      <section className="py-24 bg-[#2E5C8A] text-white text-center">
         <div className="container mx-auto px-6 md:px-12 lg:px-16">
            <FadeIn delay={0}>
               <h2 className="text-3xl md:text-4xl font-bold mb-4">Get Your Copy</h2>
               <p className="text-xl text-white/80 mb-10 font-light">Available in hardcover, paperback, and digital formats</p>
               
               <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
                  <button className="bg-accent text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:bg-orange-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                     Purchase from Cambridge UP
                  </button>
                  <button className="bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition-all duration-300">
                     View on Amazon
                  </button>
               </div>
               
               <div className="flex flex-wrap justify-center gap-6 text-sm text-white/70 uppercase tracking-wide font-medium items-center mb-8">
                  <span>Also available at:</span>
                  <span className="hover:text-white transition-colors cursor-pointer">Barnes & Noble</span>
                  <span className="opacity-30">|</span>
                  <span className="hover:text-white transition-colors cursor-pointer">Bookshop.org</span>
                  <span className="opacity-30">|</span>
                  <span className="hover:text-white transition-colors cursor-pointer">Academic Libraries</span>
               </div>
               
               <div className="inline-block bg-white/10 px-6 py-3 rounded-full">
                  <p className="text-sm font-medium flex items-center gap-2">
                     <Library size={16} /> Recommend this title to your institutional library
                  </p>
               </div>
            </FadeIn>
         </div>
      </section>

      {/* SECTION 12: CITATION INFO */}
      <section className="py-20 bg-[#F9FAFB] border-t border-[#2E5C8A]/20">
         <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-4xl">
            <FadeIn delay={0}>
               <div className="text-center mb-10">
                  <h2 className="text-2xl font-sans font-bold text-[#2E5C8A]">Cite This Book</h2>
               </div>
               
               <div className="space-y-6">
                  {[
                     { 
                        label: "MLA", 
                        text: "Celenza, Anna Harwell. Jazz Italian Style: From its Origins in New Orleans to Fascist Italy and Sinatra. Cambridge University Press, 2017." 
                     },
                     { 
                        label: "Chicago", 
                        text: "Celenza, Anna Harwell. Jazz Italian Style: From its Origins in New Orleans to Fascist Italy and Sinatra. Cambridge: Cambridge University Press, 2017." 
                     },
                     { 
                        label: "APA", 
                        text: "Celenza, A. H. (2017). Jazz Italian Style: From its Origins in New Orleans to Fascist Italy and Sinatra. Cambridge University Press." 
                     }
                  ].map((cite, i) => (
                     <div key={i} className="bg-white border border-gray-200 rounded-lg p-4 relative group hover:border-[#2E5C8A]/30 transition-colors">
                        <div className="text-[10px] font-bold text-warm-grey uppercase tracking-wider mb-2">{cite.label}</div>
                        <p className="font-mono text-sm text-charcoal/80 leading-relaxed pr-8">{cite.text}</p>
                        <button 
                           onClick={() => handleCopy(cite.text, cite.label)}
                           className="absolute top-4 right-4 text-gray-400 hover:text-[#2E5C8A] transition-colors"
                           title="Copy Citation"
                        >
                           {copiedCitation === cite.label ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                        </button>
                     </div>
                  ))}
               </div>

               <div className="mt-8 text-center text-sm text-warm-grey font-mono">
                  ISBN: 9781107162457 • 286 Pages • Cambridge University Press
               </div>
            </FadeIn>
         </div>
      </section>

    </div>
  );
};