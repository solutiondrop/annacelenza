import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Books } from './components/Books';
import { Events } from './components/Events';
import { Media } from './components/Media';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AboutPage } from './components/AboutPage';
import { NortonBookPage } from './components/NortonBookPage';
import { BooksPage } from './components/BooksPage';
import { MediaPage } from './components/MediaPage';
import { EventsPage } from './components/EventsPage';
import { ChildrensBookPage } from './components/ChildrensBookPage';
import { ScholarlyBookPage } from './components/ScholarlyBookPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else if (currentPage !== 'home') {
      document.body.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  };

  return (
    <div className="font-sans antialiased selection:bg-accent selection:text-white">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main>
        {currentPage === 'home' ? (
          <>
            <Hero onLearnMore={() => { setCurrentPage('norton-book'); window.scrollTo(0,0); }} />
            <About onReadMore={() => { setCurrentPage('about'); window.scrollTo(0,0); }} />
            <Books onNortonBookClick={() => { setCurrentPage('norton-book'); window.scrollTo(0,0); }} />
            <Events />
            <Media />
            <div id="contact-section">
              <Contact />
            </div>
          </>
        ) : currentPage === 'about' ? (
          <AboutPage onContactClick={scrollToContact} />
        ) : currentPage === 'books' ? (
          <BooksPage onNavigate={(page) => { setCurrentPage(page); window.scrollTo(0,0); }} />
        ) : currentPage === 'media' ? (
          <MediaPage onContactClick={scrollToContact} />
        ) : currentPage === 'events' ? (
          <EventsPage onContactClick={scrollToContact} />
        ) : currentPage === 'childrens-book' ? (
          <ChildrensBookPage onNavigate={setCurrentPage} />
        ) : currentPage === 'scholarly-book' ? (
          <ScholarlyBookPage onNavigate={setCurrentPage} />
        ) : (
          <NortonBookPage onAuthorClick={() => { setCurrentPage('about'); window.scrollTo(0,0); }} />
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default App;