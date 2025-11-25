import React from 'react';
import { FadeIn } from './FadeIn';
import { ExternalLink, ArrowRight, Mail, PlayCircle, Mic } from 'lucide-react';

interface MediaPageProps {
  onContactClick?: () => void;
}

export const MediaPage: React.FC<MediaPageProps> = ({ onContactClick }) => {
  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-white font-sans text-charcoal">
      
      {/* SECTION 1: PAGE HERO */}
      <section className="pt-12 pb-20 md:pb-24 bg-white text-center">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          <FadeIn delay={0}>
            <span className="block text-xs font-bold uppercase tracking-[1.5px] text-accent mb-4">
              Press & Appearances
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Media
            </h1>
            <p className="text-lg md:text-xl text-med-grey leading-relaxed max-w-2xl mx-auto mb-8">
              Anna has appeared on NPR, BBC, podcasts, and television to discuss music's cultural and political power. From Gershwin to Sinatra, Margaret Bonds to public music initiatives, she brings scholarly insight and accessible storytelling to diverse audiences.
            </p>
            
            {/* Media Inquiry CTA */}
            <button 
              onClick={onContactClick}
              className="bg-transparent border-2 border-primary text-primary px-8 py-3 rounded-lg font-bold text-base hover:bg-primary hover:text-white transition-all duration-300 flex items-center justify-center gap-2 mx-auto"
            >
              <Mail size={18} />
              Media Inquiries
            </button>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 2: FEATURED APPEARANCE */}
      <section className="py-20 bg-[#F9FAFB]">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          <FadeIn delay={100}>
            {/* Featured Card Container - Elevated Design */}
            <div className="max-w-[1000px] mx-auto bg-[rgba(46,92,138,0.03)] border border-[rgba(46,92,138,0.1)] rounded-2xl overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all duration-300 relative group">
              
              <div className="flex flex-col md:flex-row items-stretch">
                {/* Left Column: Metadata (40%) */}
                <div className="w-full md:w-[40%] p-8 md:p-10 flex flex-col relative">
                  
                  {/* Featured Label */}
                  <div className="mb-6 md:mb-8">
                    <span className="inline-block bg-[rgba(255,127,63,0.1)] text-accent text-[10px] font-bold uppercase tracking-[1.5px] px-3 py-1.5 rounded">
                      Featured
                    </span>
                  </div>

                  {/* Media Type Badge */}
                  <div className="mb-4">
                    <span className="inline-block bg-primary text-white text-[12px] font-bold uppercase px-4 py-2 rounded-md">
                      Radio / Podcast
                    </span>
                  </div>

                  {/* Outlet Info - Increased Prominence */}
                  <h3 className="text-lg font-semibold text-accent mb-1">WNYC</h3>
                  <p className="text-med-grey text-sm font-medium mb-3">All of It - "Public Song Project"</p>
                  <p className="text-warm-grey text-sm">February 2024</p>
                </div>

                {/* Vertical Divider (Desktop Only) - Editorial Sophistication */}
                <div className="hidden md:block w-[2px] bg-[rgba(46,92,138,0.15)] my-0"></div>

                {/* Right Column: Content (60%) */}
                <div className="w-full md:w-[60%] p-8 md:p-10 flex flex-col justify-center">
                  <h2 className="text-2xl md:text-3xl font-semibold text-primary mb-4 leading-tight group-hover:text-[#1e3f63] transition-colors">
                    Introducing the 2024 Public Song Project
                  </h2>
                  
                  <p className="text-lg text-charcoal/90 leading-relaxed mb-8">
                    Anna joined WNYC's <em>All of It</em> to discuss the 2024 Public Song Project, a multi-part initiative exploring music's role in building community and fostering civic engagement. The series featured conversations with artists, composers, and cultural leaders.
                  </p>

                  <a 
                    href="https://www.wnyc.org/story/introducing-2024-public-song-project-arturo-ofarrill/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-accent text-white px-8 py-3.5 rounded-lg font-bold text-base hover:bg-[#E66D30] transition-colors w-full md:w-auto group/btn shadow-sm hover:shadow-md"
                  >
                    Listen on WNYC
                    <ExternalLink size={18} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 3: RECENT APPEARANCES */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          
          {/* Section Header with Eyebrow */}
          <FadeIn delay={0}>
            <div className="mb-12">
              <span className="block text-xs font-bold uppercase tracking-[1.5px] text-accent mb-3">
                Media
              </span>
              <h2 className="text-3xl md:text-4xl font-semibold text-primary inline-block relative pb-4">
                Recent Appearances
                <span className="absolute bottom-0 left-0 w-[60px] h-[3px] bg-primary"></span>
              </h2>
            </div>
          </FadeIn>

          {/* 2-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-x-8 md:gap-y-10">
            
            {/* Card 1: Setting the Standard */}
            <AppearanceCard 
              type="Podcast"
              outlet="Setting the Standard Podcast"
              show="Stories from the Great American Songbook"
              date="2022"
              title="George Gershwin and the Great American Songbook"
              description="Anna explores George Gershwin's contributions to American music and the cultural significance of his compositions in shaping the Great American Songbook tradition."
              link="https://art19.com/shows/setting-the-standard/episodes/46bf5784-7e40-4709-b7d6-397355aa1810"
              cta="Listen"
              delay={100}
            />

            {/* Card 2: ABC Radio National */}
            <AppearanceCard 
              type="Radio"
              outlet="ABC Radio National"
              show="The Music Show"
              date="2021"
              title="George Gershwin and Artist Valerie June"
              description="Anna discussed her work editing The Cambridge Companion to Gershwin and the influence of Gershwin's music on contemporary artists like Valerie June."
              link="https://www.abc.net.au/listen/programs/musicshow/george-gershwin,-anna-celenza,-valerie-june/13277078"
              cta="Listen"
              delay={200}
            />

            {/* Card 3: Sonosphere */}
            <AppearanceCard 
              type="Podcast"
              outlet="Sonosphere Podcast"
              show="Birth of Modern Music Series 8"
              date="2021"
              title="Margaret Bonds and Langston Hughes: A Musical Friendship"
              description="Anna discusses her award-winning exhibition catalogue exploring the collaboration between composer Margaret Bonds and poet Langston Hughes."
              link="https://sonospherepodcast.com/2023/01/16/birth-of-modern-music-series-8-margaret-bonds/"
              cta="Listen"
              delay={300}
            />

            {/* Card 4: New Books Network */}
            <AppearanceCard 
              type="Podcast"
              outlet="New Books Network"
              show="New Books in Popular Culture"
              date="2017"
              title="Jazz Italian Style: From New Orleans to Fascist Italy"
              description="Anna discusses her award-winning book exploring the fascinating journey of jazz from its New Orleans roots to Italy, including its complex relationship with Fascist Italy and figures like Frank Sinatra."
              link="https://www.imdb.com/title/tt14178568/?ref_=ttep_ep_28"
              cta="Listen"
              delay={400}
            />

             {/* Card 5: Straight, No Chaser */}
             <AppearanceCard 
              type="Podcast"
              outlet="Straight, No Chaser"
              show="Podcast 491"
              date="2015"
              title="What Makes Frank Sinatra Great"
              description="A lengthy interview exploring Frank Sinatra's unique vocal technique, interpretive artistry, and lasting impact on American popular music."
              link="https://straightnochaserjazz.libsyn.com/podcast-491-what-makes-frank-sinatra-great-with-anna-celenza"
              cta="Listen"
              delay={500}
            />

          </div>
        </div>
      </section>

      {/* SECTION 4: CONTACT CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          <FadeIn delay={0}>
            {/* CTA Container - Enhanced Styling */}
            <div className="max-w-[700px] mx-auto bg-[rgba(46,92,138,0.02)] border-2 border-primary rounded-xl p-8 md:p-12 text-center">
              <h3 className="text-2xl md:text-[28px] font-semibold text-primary mb-4">
                Interested in Booking Anna?
              </h3>
              <p className="text-lg text-charcoal/90 leading-relaxed mb-8">
                Anna is available for interviews, speaking engagements, and media appearances. She brings scholarly expertise and engaging storytelling to discussions of music, culture, and politics.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button 
                  onClick={onContactClick}
                  className="bg-accent text-white px-8 py-3.5 rounded-lg font-bold text-base hover:bg-[#E66D30] transition-colors flex items-center justify-center gap-2 shadow-sm hover:shadow-md hover:-translate-y-0.5 duration-300"
                >
                  <Mail size={18} />
                  Contact for Media Inquiries
                </button>
                <button 
                   className="bg-transparent border-2 border-gray-200 text-gray-400 px-8 py-3.5 rounded-lg font-bold text-base flex items-center justify-center gap-2 cursor-not-allowed"
                   disabled
                >
                  Download Press Kit (Coming Soon)
                </button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

    </div>
  );
};

// Helper Component for Appearance Cards
interface AppearanceCardProps {
  type: string;
  outlet: string;
  show?: string;
  date: string;
  title: string;
  description: string;
  link: string;
  cta: string;
  delay: number;
}

const AppearanceCard: React.FC<AppearanceCardProps> = ({ type, outlet, show, date, title, description, link, cta, delay }) => {
  return (
    <FadeIn delay={delay} className="h-full">
      <div className="h-full bg-white border border-[#E5E5E5] rounded-xl p-6 md:p-8 transition-all duration-300 hover:border-primary hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)] flex flex-col group cursor-pointer" onClick={() => window.open(link, '_blank')}>
        
        {/* Type Badge - Refined */}
        <div className="mb-4">
          <span className="inline-block bg-primary text-white text-[10px] font-bold uppercase px-3 py-1.5 rounded-md tracking-wide">
            {type}
          </span>
        </div>

        {/* Metadata */}
        <div className="flex items-baseline gap-2 mb-1.5">
           <h4 className="text-sm font-semibold text-accent">{outlet}</h4>
        </div>
        
        <div className="flex flex-wrap items-center gap-x-2 text-sm mb-4">
           {show && <span className="text-med-grey">{show}</span>}
           <span className="text-gray-300">•</span>
           <span className="text-xs text-warm-grey">{date}</span>
        </div>

        {/* Title & Desc */}
        <h3 className="text-xl font-semibold text-primary mb-3 group-hover:text-[#1e3f63] transition-colors leading-snug">
          {title}
        </h3>
        <p className="text-base text-charcoal/80 leading-relaxed mb-6 line-clamp-2 flex-grow">
          {description}
        </p>

        {/* CTA Link */}
        <span 
          className="text-accent font-semibold text-base inline-flex items-center group/link mt-auto"
        >
          {cta}
          {type === 'Video' || type === 'TV' ? <PlayCircle size={16} className="ml-2" /> : <ExternalLink size={16} className="ml-2 opacity-60 group-hover/link:translate-x-1 group-hover/link:-translate-y-0.5 transition-transform" />}
        </span>
      </div>
    </FadeIn>
  );
};