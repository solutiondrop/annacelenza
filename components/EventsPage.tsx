import React from 'react';
import { FadeIn } from './FadeIn';
import { ArrowRight, Calendar, MapPin, Music, Mic2, Users, Mail } from 'lucide-react';

interface EventsPageProps {
  onContactClick?: () => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({ onContactClick }) => {
  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-white font-sans text-charcoal">
      
      {/* SECTION 1: PAGE HERO */}
      <section className="pt-12 pb-20 md:pb-24 bg-white text-center">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          <FadeIn delay={0}>
            <span className="block text-xs font-bold uppercase tracking-[1.5px] text-accent mb-4">
              Lectures & Appearances
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Events
            </h1>
            <p className="text-lg md:text-xl text-med-grey leading-relaxed max-w-2xl mx-auto">
              From Baltimore Symphony lectures to festivals and book talks, Anna brings music's cultural and political stories to life for diverse audiences. Join her at an upcoming event or book her for your organization.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 2: SCHOLAR IN RESIDENCE (Editorial Layout - NOT A CARD) */}
      <section className="pb-20 md:pb-32 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          <FadeIn delay={100}>
            {/* Asymmetric Layout Container */}
            <div className="max-w-[1000px] mx-auto flex flex-col md:flex-row gap-6 md:gap-10">
              
              {/* Left Column: 30% - Vertical Accent Bar */}
              <div className="md:w-[30%] flex flex-col items-end">
                 {/* Vertical Bar with Gradient Fade */}
                 <div 
                   className="w-2 md:w-2 h-full min-h-[150px] rounded-full"
                   style={{
                     background: 'linear-gradient(to bottom, #2E5C8A 0%, #2E5C8A 80%, rgba(46, 92, 138, 0) 100%)'
                   }}
                 ></div>
              </div>

              {/* Right Column: 70% - Content */}
              <div className="md:w-[70%] pt-2">
                 <h3 className="text-[10px] font-bold uppercase tracking-[1.5px] text-primary mb-3">
                   Scholar in Residence
                 </h3>
                 <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6 leading-tight">
                   Baltimore Symphony Orchestra
                 </h2>
                 <p className="text-lg text-charcoal/90 leading-relaxed mb-8 max-w-[600px]">
                   Anna serves as Scholar in Residence for the Baltimore Symphony Orchestra, delivering 18 multimedia lectures annually that make music history accessible and engaging for diverse audiences. Her talks explore the cultural, political, and social contexts behind beloved musical works, from classical masterpieces to American music traditions.
                 </p>
                 <a 
                   href="https://www.bsomusic.org" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="inline-flex items-center text-accent font-bold text-base hover:underline group"
                 >
                   View BSO Lecture Schedule
                   <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                 </a>
              </div>

            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 3: UPCOMING APPEARANCES */}
      <section className="py-20 md:py-24 bg-[#F9FAFB]">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          
          <FadeIn delay={0}>
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-semibold text-primary inline-block relative pb-4">
                Upcoming Appearances
                <span className="absolute bottom-0 left-0 w-[60px] h-[3px] bg-primary"></span>
              </h2>
            </div>
          </FadeIn>

          <div className="flex flex-col gap-6 items-center">
            
            {/* Event Card 1 */}
            <EventCard 
              month="MAR" day="24" year="2026"
              type="BOOK LAUNCH"
              title="On the Record Book Launch Event"
              venue="Politics and Prose Bookstore, Washington, DC"
              description="Join Anna for a reading and discussion of On the Record: Music That Changed America, followed by Q&A and book signing."
              delay={100}
            />

            {/* Event Card 2 */}
            <EventCard 
              month="APR" day="12" year="2026"
              type="LECTURE"
              title="Music & Politics: A Conversation"
              venue="Enoch Pratt Free Library, Baltimore, MD"
              description="A public lecture exploring how music has influenced political movements throughout American history, featuring musical examples."
              delay={200}
            />

            {/* Placeholder for Pre-Launch / More Events */}
            <FadeIn delay={300} className="w-full max-w-[900px]">
               <div className="w-full bg-[rgba(255,127,63,0.05)] border-2 border-dashed border-accent/40 rounded-xl p-8 md:p-12 text-center">
                  <h3 className="text-xl md:text-2xl font-semibold text-primary mb-4">
                    More Norton Book Tour Events Coming Soon
                  </h3>
                  <p className="text-med-grey mb-8 max-w-2xl mx-auto">
                    Anna will be touring in support of <em>On the Record: Music That Changed America</em> starting March 2026. Event dates and locations will be announced soon. Sign up for updates to be notified when events are added.
                  </p>
                  <button 
                    onClick={onContactClick}
                    className="inline-flex items-center bg-accent text-white px-8 py-3 rounded-lg font-bold text-base hover:bg-[#E66D30] transition-colors"
                  >
                    Notify Me of Events
                  </button>
               </div>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* SECTION 4: PAST SPEAKING EXPERIENCE */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          <FadeIn delay={0}>
             <h2 className="text-3xl md:text-4xl font-semibold text-primary mb-6">Speaking Experience</h2>
             <p className="text-lg text-charcoal/90 max-w-[700px] mb-12 leading-relaxed">
               Anna has presented at prestigious venues and festivals across the country, bringing scholarly insight and engaging storytelling to diverse audiences. Her talks make music history accessible and relevant, connecting past and present through the power of music.
             </p>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-4 border-t border-gray-100 pt-8">
                {[
                  "Tanglewood Music Festival",
                  "Bard Music Festival",
                  "National Symphony Orchestra",
                  "Regional Orchestras Nationwide",
                  "University Lecture Series",
                  "One Day U Organization",
                  "Smithsonian Institution",
                  "Library of Congress",
                  "Aspen Music Festival"
                ].map((venue, i) => (
                   <div key={i} className="flex items-center gap-3 text-med-grey font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                      {venue}
                   </div>
                ))}
             </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 5: SPEAKING TOPICS */}
      <section className="py-20 md:py-24 bg-[#F9FAFB]">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
           <FadeIn delay={0}>
             <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-semibold text-primary">Speaking Topics</h2>
             </div>
           </FadeIn>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Topic 1 */}
              <TopicCard 
                icon={<Users size={24} />}
                title="Music & American Politics"
                description='How iconic musical works influenced congressional debates and political decisions throughout American history. From "The Star-Spangled Banner" to "Strange Fruit" to Hamilton, explore music&apos;s power to shape policy and culture.'
                delay={100}
              />

              {/* Topic 2 */}
              <TopicCard 
                icon={<Music size={24} />}
                title="American Music Traditions"
                description="The stories behind beloved American composers and musical traditions—from Gershwin and Duke Ellington to jazz, blues, and the Great American Songbook. Accessible musicology that connects music to its cultural context."
                delay={200}
              />

              {/* Topic 3 */}
              <TopicCard 
                icon={<Mic2 size={24} />}
                title="Making Music History Accessible"
                description="Engaging lectures and multimedia presentations that bring music history to life for general audiences. Perfect for symphony series, festivals, libraries, and educational institutions."
                delay={300}
              />
           </div>
        </div>
      </section>

      {/* SECTION 6: BOOK ANNA CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          <FadeIn delay={0}>
            <div className="max-w-[700px] mx-auto bg-[#F9FAFB] border-2 border-primary rounded-xl p-8 md:p-12 text-center">
              <h3 className="text-2xl md:text-[28px] font-semibold text-primary mb-4">
                Book Anna for Your Event
              </h3>
              <p className="text-lg text-charcoal/90 leading-relaxed mb-8">
                Available for keynote addresses, festival talks, symphony lecture series, university events, and book clubs. Engaging presentations that make music history accessible and relevant for all audiences.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button 
                  onClick={onContactClick}
                  className="bg-accent text-white px-8 py-3.5 rounded-lg font-bold text-base hover:bg-[#E66D30] transition-colors flex items-center justify-center gap-2"
                >
                  Inquire About Booking
                </button>
                <button 
                   className="text-primary font-bold text-base hover:text-accent transition-colors flex items-center justify-center gap-2 px-4 py-3.5"
                   onClick={() => {
                     const element = document.getElementById('speaking-topics');
                     if(element) element.scrollIntoView({behavior: 'smooth'});
                   }}
                >
                  View Speaking Topics <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

    </div>
  );
};

// Helper Component: Event Card (Chronological Horizontal Layout)
interface EventCardProps {
  month: string;
  day: string;
  year: string;
  type: string;
  title: string;
  venue: string;
  description: string;
  delay: number;
}

const EventCard: React.FC<EventCardProps> = ({ month, day, year, type, title, venue, description, delay }) => {
  return (
    <FadeIn delay={delay} className="w-full max-w-[900px]">
       <div className="bg-white border border-[#E5E5E5] rounded-xl p-6 md:p-8 hover:border-accent hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-all duration-300 group flex flex-col md:flex-row gap-6 md:gap-0">
          
          {/* Date Block (20%) */}
          <div className="md:w-[20%] flex flex-row md:flex-col items-center md:items-start gap-3 md:gap-0 border-b md:border-b-0 md:border-r border-gray-100 pb-4 md:pb-0 md:pr-6">
             <span className="text-3xl md:text-4xl font-bold text-primary tracking-tight">{month}</span>
             <span className="text-3xl md:text-4xl font-bold text-primary tracking-tight">{day}</span>
             <span className="text-xs font-medium text-warm-grey mt-1">{year}</span>
          </div>

          {/* Details (80%) */}
          <div className="md:w-[80%] md:pl-8 flex flex-col">
             {/* Type Badge */}
             <div className="mb-2">
                <span className="inline-block bg-[rgba(255,127,63,0.1)] text-accent text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
                   {type}
                </span>
             </div>
             
             <h3 className="text-xl md:text-2xl font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
               {title}
             </h3>
             
             <div className="flex items-center gap-2 text-charcoal/80 mb-3 font-medium">
                <MapPin size={16} className="text-med-grey" />
                {venue}
             </div>
             
             <p className="text-med-grey leading-relaxed mb-6">
               {description}
             </p>

             <div className="mt-auto flex flex-wrap gap-4">
                <button className="bg-accent text-white text-sm font-bold px-6 py-2.5 rounded-lg hover:bg-[#E66D30] transition-colors">
                   Register
                </button>
                <button className="text-accent text-sm font-bold flex items-center gap-2 hover:underline">
                   <Calendar size={16} /> Add to Calendar
                </button>
             </div>
          </div>

       </div>
    </FadeIn>
  );
};

// Helper Component: Speaking Topic Card
interface TopicCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

const TopicCard: React.FC<TopicCardProps> = ({ icon, title, description, delay }) => {
  return (
    <FadeIn delay={delay} className="h-full">
       <div className="h-full bg-white rounded-xl p-8 shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300">
          <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6">
             {icon}
          </div>
          <h3 className="text-xl font-semibold text-primary mb-3">
             {title}
          </h3>
          <p className="text-charcoal/80 leading-relaxed text-base">
             {description}
          </p>
       </div>
    </FadeIn>
  );
};