import React, { useState, useEffect } from 'react';
import { FadeIn } from './FadeIn';
import { ArrowRight, BookOpen, Award, Calendar, Star, ExternalLink, Book, Quote } from 'lucide-react';

interface BooksPageProps {
  onNavigate: (page: string) => void;
}

type CategoryId = 'general' | 'children' | 'scholarly';

// --- Data Definitions ---

const childrensBooks = [
  { title: "Saint-Saëns's Danse macabre", year: "2013", image: "https://picsum.photos/400/500?random=101", awards: [] },
  { title: "Vivaldi's Four Seasons", year: "2012", image: "https://picsum.photos/400/500?random=102", awards: [] },
  { title: "Duke Ellington's Nutcracker Suite", year: "2011", image: "https://picsum.photos/400/500?random=103", awards: ["Bank Street Best Book", "CCBC Choices"] },
  { title: "Gershwin's Rhapsody in Blue", year: "2006", image: "https://picsum.photos/400/500?random=104", awards: ["ABC Best Books"] },
  { title: "Bach's Goldberg Variations", year: "2005", image: "https://picsum.photos/400/500?random=105", awards: [] },
  { title: "The Heroic Symphony", year: "2004", image: "https://picsum.photos/400/500?random=106", awards: ["Parents Choice Silver"] },
  { title: "Pictures at an Exhibition", year: "2003", image: "https://picsum.photos/400/500?random=107", awards: [] },
  { title: "The Farewell Symphony", year: "2000", image: "https://picsum.photos/400/500?random=108", awards: ["Best Picture Book IPA"] },
];

const scholarlyBooks = [
  {
    title: "Music and Human Flourishing",
    pub: "Oxford University Press",
    year: "2023",
    type: "Authored/Edited",
    desc: "Explores the connection between music making, listening, and human well-being through interdisciplinary perspectives.",
    featured: true
  },
  {
    title: "The Cambridge Companion to Gershwin",
    pub: "Cambridge University Press",
    year: "2019",
    type: "Edited Volume",
    desc: "A comprehensive guide to Gershwin's life and work, positioning him within the broader context of American music."
  },
  {
    title: "Jazz Italian Style",
    pub: "Cambridge University Press",
    year: "2017",
    type: "Authored",
    awards: "Bridge Book Award 2017",
    desc: "Traces jazz's journey from New Orleans to Fascist Italy, exploring cultural appropriation and Sinatra's legacy."
  },
  {
    title: "Margaret Bonds and Langston Hughes",
    pub: "Georgetown Univ. Library",
    year: "2016",
    type: "Exhibition Catalog",
    desc: "Chronicles the artistic friendship between composer Margaret Bonds and poet Langston Hughes."
  },
  {
    title: "The Cambridge Companion to Duke Ellington",
    pub: "Cambridge University Press",
    year: "2014",
    type: "Edited Volume",
    desc: "New perspectives on Ellington's career, compositions, and influence on jazz history."
  },
  {
    title: "Anna's Music",
    pub: "Penn State Press",
    year: "2014",
    type: "Authored",
    desc: "Uncovers the life and work of Anna Amalia, Duchess of Saxe-Weimar, and her musical salon."
  },
  {
    title: "Hans Christian Andersen and Music",
    pub: "Ashgate/Routledge",
    year: "2005",
    type: "Authored",
    desc: "Examines the role of music in Andersen's life and how it shaped his literary imagination."
  },
  {
    title: "Opera and Ballet in the Age of Giselle",
    pub: "Princeton University Press",
    year: "2000",
    type: "Authored",
    desc: "A cultural history of opera and ballet in 19th-century Paris, focusing on political context."
  }
];

export const BooksPage: React.FC<BooksPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<CategoryId>('general');
  const [isMobile, setIsMobile] = useState(false);

  // Handle resize for responsive layouts
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleTabChange = (tab: CategoryId) => {
    setActiveTab(tab);
  };

  const handleBookClick = (title: string) => {
    if (title.includes("Duke Ellington")) {
      onNavigate('childrens-book');
    } else if (title.includes("Jazz Italian Style")) {
      onNavigate('scholarly-book');
    }
  };

  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-white font-sans text-charcoal">
      
      {/* SECTION 1: PAGE HERO */}
      <section className="relative pt-12 pb-16 md:pb-20 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-16 text-center">
          <FadeIn delay={0}>
            <span className="block text-xs font-bold uppercase tracking-[1.5px] text-accent mb-4">
              Complete Catalog
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Books
            </h1>
            <p className="text-lg md:text-xl text-med-grey leading-relaxed max-w-3xl mx-auto">
              From award-winning children's books to groundbreaking scholarly research, Anna's work explores how music shapes culture, politics, and society.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 2: TAB NAVIGATION (ELEVATED DESIGN) */}
      <section className="sticky top-20 z-30 bg-white/95 backdrop-blur-sm border-b-2 border-gray-100 py-4 md:py-0">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          <FadeIn delay={100}>
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 max-w-4xl mx-auto">
              
              {/* Tab 1: General Readers (Orange) */}
              <button
                onClick={() => handleTabChange('general')}
                className={`w-full md:w-auto px-8 py-4 rounded-t-lg text-base md:text-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 relative group 
                  ${activeTab === 'general'
                    ? 'bg-white text-accent border-b-4 border-accent shadow-[0_-4px_12px_rgba(0,0,0,0.05)] translate-y-[2px]'
                    : 'text-med-grey hover:text-charcoal hover:bg-gray-50 border-b-4 border-transparent'
                  }`}
              >
                <span>General Readers</span>
                <span className="text-[10px] font-bold bg-accent text-white px-2.5 py-1 rounded-full uppercase tracking-wide ml-1 shadow-sm">
                  New
                </span>
              </button>

              {/* Tab 2: Children's Books (Pink) */}
              <button
                onClick={() => handleTabChange('children')}
                className={`w-full md:w-auto px-8 py-4 rounded-t-lg text-base md:text-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 relative group
                  ${activeTab === 'children'
                    ? 'bg-white text-secondary border-b-4 border-secondary shadow-[0_-4px_12px_rgba(0,0,0,0.05)] translate-y-[2px]'
                    : 'text-med-grey hover:text-charcoal hover:bg-gray-50 border-b-4 border-transparent'
                  }`}
              >
                <span>Children's Books</span>
                <span className="text-xs bg-gray-100 text-med-grey px-2 py-0.5 rounded-full font-medium group-hover:bg-white transition-colors">8</span>
              </button>

              {/* Tab 3: Scholarly Works (Blue) */}
              <button
                onClick={() => handleTabChange('scholarly')}
                className={`w-full md:w-auto px-8 py-4 rounded-t-lg text-base md:text-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 relative group
                  ${activeTab === 'scholarly'
                    ? 'bg-white text-primary border-b-4 border-primary shadow-[0_-4px_12px_rgba(0,0,0,0.05)] translate-y-[2px]'
                    : 'text-med-grey hover:text-charcoal hover:bg-gray-50 border-b-4 border-transparent'
                  }`}
              >
                <span>Scholarly Works</span>
                <span className="text-xs bg-gray-100 text-med-grey px-2 py-0.5 rounded-full font-medium group-hover:bg-white transition-colors">8+</span>
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 3: CONTENT AREA */}
      <div id="tab-content-start" className="min-h-[600px] transition-opacity duration-300">
        
        {/* =========================================================================
            CONTENT A: GENERAL READERS (NORTON BOOK) - MAGAZINE FEATURE LAYOUT
           ========================================================================= */}
        {activeTab === 'general' && (
          <section className="py-16 md:py-24 bg-white animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="container mx-auto px-6 md:px-12 lg:px-16">
              <FadeIn>
                <div className="max-w-6xl mx-auto">
                  
                  <div className="mb-12 flex items-center gap-4">
                    <div className="w-1 h-10 bg-accent rounded-full"></div>
                    <h2 className="text-3xl md:text-4xl font-semibold text-primary">For General Readers</h2>
                  </div>

                  {/* Featured Book Card - Elevated Design */}
                  <div className="relative bg-white border-l-[6px] border-accent rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] overflow-hidden border-t border-r border-b border-orange-100/50">
                    {/* Subtle Tint Background */}
                    <div className="absolute inset-0 bg-accent/5 pointer-events-none"></div>

                    <div className="relative z-10 flex flex-col md:flex-row p-8 md:p-12 gap-12 items-center">
                      
                      {/* Left: Cover Image with Rotation & Shadow */}
                      <div className="w-full md:w-[40%] flex justify-center perspective-1000">
                         <div 
                           className="relative w-[240px] md:w-[280px] shadow-[0_8px_24px_rgba(0,0,0,0.15)] rounded-md transform rotate-2 md:rotate-[1.5deg] hover:rotate-0 hover:scale-105 transition-all duration-500 cursor-pointer bg-white"
                           onClick={() => onNavigate('norton-book')}
                         >
                            <img 
                              src="https://picsum.photos/800/1200?random=3" 
                              alt="On the Record Book Cover" 
                              className="w-full h-auto rounded-md"
                            />
                            {/* Spine Shine */}
                            <div className="absolute top-0 left-0 w-[2px] h-full bg-white/30"></div>
                         </div>
                      </div>

                      {/* Right: Content */}
                      <div className="w-full md:w-[60%] flex flex-col justify-center">
                        
                        <div className="flex items-center gap-3 mb-6">
                          <span className="bg-accent text-white text-[10px] font-bold uppercase tracking-[1.5px] px-3 py-1 rounded-full shadow-sm">
                            Coming March 2026
                          </span>
                          <span className="text-sm font-semibold text-accent uppercase tracking-wider">
                            W.W. Norton
                          </span>
                        </div>

                        <h2 
                          className="text-4xl md:text-5xl font-bold text-primary mb-4 leading-tight cursor-pointer hover:text-accent transition-colors"
                          onClick={() => onNavigate('norton-book')}
                        >
                          On the Record
                          <span className="block text-2xl md:text-3xl text-med-grey font-light mt-1">Music That Changed America</span>
                        </h2>
                        
                        <div className="prose prose-lg text-charcoal/80 mb-8 leading-relaxed">
                          <p>
                            The surprising story of how iconic works of music—from "The Star-Spangled Banner" to <em>Hamilton</em>—sparked debate and action in the halls of Congress, influencing decisions and reshaping American democracy.
                          </p>
                        </div>

                        {/* Elevated Pull Quote */}
                        <div className="relative mb-10 pl-12 pr-6 py-6 bg-[#FFF8F3]/50 rounded-lg border border-accent/10">
                          <Quote className="absolute top-4 left-4 text-accent/30 w-12 h-12 -ml-2 -mt-2 transform -scale-x-100" />
                          <p className="relative z-10 text-xl font-serif italic text-primary leading-relaxed mb-2">
                            "A revelatory look at music's political power."
                          </p>
                          <p className="relative z-10 text-xs font-bold text-accent uppercase tracking-widest">
                            — Advance Praise
                          </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                          <button 
                             className="bg-accent text-white px-8 py-3.5 rounded-lg font-bold text-base hover:bg-orange-600 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
                             onClick={() => onNavigate('norton-book')}
                          >
                            Pre-Order Now <ArrowRight size={18} />
                          </button>
                          <button 
                             onClick={() => onNavigate('norton-book')}
                             className="text-accent border-2 border-accent/20 bg-white px-8 py-3.5 rounded-lg font-bold text-base hover:border-accent hover:bg-accent/5 transition-all duration-300 flex items-center justify-center gap-2"
                          >
                            Learn More
                          </button>
                        </div>

                      </div>
                    </div>
                  </div>

                </div>
              </FadeIn>
            </div>
          </section>
        )}

        {/* =========================================================================
            CONTENT B: CHILDREN'S BOOKS - 4-COLUMN GRID LAYOUT
           ========================================================================= */}
        {activeTab === 'children' && (
          <section className="py-16 md:py-24 bg-white animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="container mx-auto px-6 md:px-12 lg:px-16">
              <FadeIn>
                <div className="mb-12 flex items-center gap-4">
                  <div className="w-1 h-10 bg-secondary rounded-full"></div>
                  <div>
                    <h2 className="text-3xl md:text-4xl font-semibold text-primary">Children's Books</h2>
                    <p className="text-lg text-med-grey mt-2">Award-winning stories introducing classical music to young readers.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {childrensBooks.map((book, idx) => {
                    const isLinkable = book.title.includes("Duke Ellington");
                    const hasAwards = book.awards && book.awards.length > 0;
                    
                    return (
                    <FadeIn key={idx} delay={idx * 50} className="h-full">
                      <div 
                        className={`group h-full bg-white border border-gray-100 rounded-xl p-6 transition-all duration-300 flex flex-col 
                          hover:border-secondary hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)] hover:-translate-y-2
                          ${isLinkable ? 'cursor-pointer' : ''}`}
                        onClick={() => isLinkable && handleBookClick(book.title)}
                      >
                        {/* Pink Accent Bar Top */}
                        <div className="w-10 h-[3px] bg-secondary mb-4 group-hover:w-full transition-all duration-500"></div>

                        {/* Cover Image */}
                        <div className="mb-6 rounded-lg overflow-hidden shadow-sm group-hover:shadow-md transition-all duration-300 bg-gray-50 relative aspect-[3/4]">
                           <img src={book.image} alt={book.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        
                        {/* Content */}
                        <h3 className="text-lg font-bold text-primary mb-2 leading-tight group-hover:text-secondary transition-colors">
                          {book.title}
                        </h3>
                        
                        <p className="text-xs text-med-grey mb-4 font-medium uppercase tracking-wide">Charlesbridge, {book.year}</p>
                        
                        {/* Standardized Awards Section */}
                        {hasAwards ? (
                          <div className="mt-auto mb-6 bg-secondary/5 border border-secondary/10 rounded-md p-3">
                            <span className="text-[9px] font-bold uppercase tracking-widest text-secondary block mb-1">Awards</span>
                            <ul className="text-[11px] text-charcoal/80 space-y-1 leading-snug">
                              {book.awards.slice(0, 2).map((award, i) => <li key={i} className="flex items-start gap-1"><span className="text-secondary">•</span>{award}</li>)}
                            </ul>
                          </div>
                        ) : (
                          <div className="mt-auto mb-6"></div> 
                        )}
                        
                        <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                          <span className={`text-sm font-bold ${isLinkable ? 'text-secondary group-hover:underline' : 'text-gray-300'}`}>
                            Learn More
                          </span>
                          <span className="text-xs font-bold text-white bg-secondary px-3 py-1.5 rounded hover:bg-pink-400 transition-colors">
                            Buy
                          </span>
                        </div>
                      </div>
                    </FadeIn>
                  )})}
                </div>
              </FadeIn>
            </div>
          </section>
        )}

        {/* =========================================================================
            CONTENT C: SCHOLARLY WORKS - 4-COLUMN GRID WITH DESCRIPTIONS
           ========================================================================= */}
        {activeTab === 'scholarly' && (
          <section className="py-16 md:py-24 bg-white animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="container mx-auto px-6 md:px-12 lg:px-16">
              <FadeIn>
                <div className="mb-12 flex items-center gap-4">
                  <div className="w-1 h-10 bg-primary rounded-full"></div>
                  <div>
                    <h2 className="text-3xl md:text-4xl font-semibold text-primary">Scholarly Works</h2>
                    <p className="text-lg text-med-grey mt-2">Groundbreaking research connecting musicology to culture and politics.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {scholarlyBooks.map((book, idx) => {
                     const isLinkable = book.title.includes("Jazz Italian Style");
                     const isFeatured = book.featured;
                     
                     return (
                    <FadeIn key={idx} delay={idx * 50} className={`h-full ${isFeatured ? 'md:col-span-2' : ''}`}>
                      <div 
                        className={`group h-full bg-white border rounded-xl p-6 transition-all duration-300 flex flex-col relative
                          ${isFeatured 
                            ? 'border-primary/30 bg-primary/5 shadow-md hover:shadow-xl hover:border-primary hover:-translate-y-1' 
                            : 'border-gray-100 hover:border-primary hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)] hover:-translate-y-2'
                          }
                          ${isLinkable ? 'cursor-pointer' : ''}`}
                        onClick={() => isLinkable && handleBookClick(book.title)}
                      >
                        {/* Featured Badge */}
                        {isFeatured && (
                          <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm shadow-sm">
                            New Release
                          </div>
                        )}

                        {/* Image/Placeholder Area */}
                        <div className={`mb-6 w-full ${isFeatured ? 'aspect-[16/9]' : 'aspect-[2/3]'} bg-white rounded shadow-sm flex items-center justify-center relative overflow-hidden border border-gray-100 group-hover:border-primary/20 transition-colors`}>
                           {/* Placeholder Styling */}
                           <div className="absolute inset-0 bg-[#F0F4F8] flex flex-col items-center justify-center p-6 text-center group-hover:bg-white transition-colors duration-500">
                              <Book className={`w-12 h-12 mb-3 ${isFeatured ? 'text-primary' : 'text-primary/30'}`} strokeWidth={1} />
                              <span className="text-[10px] uppercase tracking-widest text-primary/40 font-bold max-w-[150px] leading-relaxed">{book.pub}</span>
                           </div>
                           
                           {/* Hover Overlay */}
                           {isLinkable && (
                             <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                               <span className="bg-white/95 text-primary text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider shadow-sm">View Details</span>
                             </div>
                           )}
                        </div>

                        {/* Type Label */}
                        <div className="mb-3">
                          <span className={`text-[10px] font-bold uppercase tracking-widest border-b-2 pb-0.5 ${isFeatured ? 'text-primary border-primary' : 'text-med-grey border-gray-200 group-hover:text-primary group-hover:border-primary transition-colors'}`}>
                            {book.type}
                          </span>
                        </div>

                        {/* Title & Metadata */}
                        <h3 className={`font-bold text-primary mb-2 leading-tight group-hover:text-blue-700 transition-colors ${isFeatured ? 'text-2xl' : 'text-lg'}`}>
                          {book.title}
                        </h3>
                        <p className="text-xs text-med-grey mb-4 font-medium">{book.pub}, {book.year}</p>
                        
                        {/* Description (Added per critique) */}
                        <p className={`text-sm text-charcoal/80 leading-relaxed mb-6 flex-grow ${isFeatured ? 'text-base' : ''}`}>
                          {book.desc}
                        </p>

                        {/* Awards Badge */}
                        {book.awards && (
                          <div className="mb-6 flex items-center gap-2 text-xs font-bold text-primary bg-primary/5 p-2 rounded w-fit">
                            <Award size={14} /> {book.awards}
                          </div>
                        )}
                        
                        {/* Actions */}
                        <div className="mt-auto pt-4 border-t border-gray-200/50 flex justify-between items-center">
                          {isLinkable ? (
                             <button className="text-sm font-bold text-primary hover:underline">View Book Page</button>
                          ) : (
                             <span className="text-sm font-bold text-gray-400 cursor-not-allowed">View Details</span>
                          )}
                          <a href="#" className="text-xs font-bold text-med-grey hover:text-primary flex items-center gap-1 group/ext" onClick={(e) => e.stopPropagation()}>
                            Publisher <ExternalLink size={10} className="group-hover/ext:translate-x-0.5 transition-transform" />
                          </a>
                        </div>
                      </div>
                    </FadeIn>
                  )})}
                </div>
              </FadeIn>
            </div>
          </section>
        )}

      </div>
      
    </div>
  );
};