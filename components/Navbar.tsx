import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../types';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      if (currentPage !== 'home') return;

      // Simple active section detection only on Home page
      const scrollPosition = window.scrollY + 120; // Offset for header
      
      if (scrollPosition < 300) {
        setActiveSection('');
        return;
      }

      const sections = NAVIGATION_ITEMS.filter(item => item.href.startsWith('#') && item.href.length > 1);
      
      for (const section of sections) {
        if (section.label === 'About' || section.label === 'Books' || section.label === 'Media' || section.label === 'Events') continue; // Skip independent pages scroll spy

        const element = document.getElementById(section.href.substring(1));
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section.href.substring(1));
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const handleNavClick = (itemLabel: string, href: string) => {
    setIsOpen(false);

    // Handle standalone pages
    if (itemLabel === 'About') {
      onNavigate('about');
      window.scrollTo(0, 0);
      return;
    }

    if (itemLabel === 'Books') {
      onNavigate('books');
      window.scrollTo(0, 0);
      return;
    }

    if (itemLabel === 'Media') {
      onNavigate('media');
      window.scrollTo(0, 0);
      return;
    }

    if (itemLabel === 'Events') {
      onNavigate('events');
      window.scrollTo(0, 0);
      return;
    }

    if (itemLabel === 'Home') {
      onNavigate('home');
      window.scrollTo(0, 0);
      return;
    }

    // For other anchor links (Contact)
    if (currentPage !== 'home') {
      onNavigate('home');
      // Wait for render then scroll
      setTimeout(() => {
        const element = document.getElementById(href.substring(1));
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(href.substring(1));
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out ${
        scrolled || isOpen ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6 md:py-8'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-16 flex justify-between items-center">
        {/* Logo */}
        <button 
          onClick={() => handleNavClick('Home', '#')} 
          className={`text-lg md:text-xl lg:text-2xl transition-colors duration-300 hover:opacity-80 z-50 relative group flex items-baseline gap-1.5 md:gap-2 font-sans ${
            isOpen ? 'text-primary' : 'text-primary'
          }`}
        >
           <span className="font-normal tracking-wider group-hover:text-accent transition-colors">Anna</span>
           <span className="font-normal tracking-wide">Harwell</span>
           <span className="font-normal tracking-wider group-hover:text-accent transition-colors">Celenza</span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 lg:space-x-12 items-center">
          {NAVIGATION_ITEMS.map((item) => {
            // Determine active state
            const isActive = 
              (currentPage === 'about' && item.label === 'About') ||
              (currentPage === 'books' && item.label === 'Books') ||
              (currentPage === 'media' && item.label === 'Media') ||
              (currentPage === 'events' && item.label === 'Events') ||
              (currentPage === 'home' && activeSection === item.href.substring(1));
            
            return (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.label, item.href)}
                className={`text-xs lg:text-sm font-bold tracking-[0.15em] uppercase transition-colors duration-300 relative group py-2 ${
                   isActive ? 'text-primary' : 'text-med-grey hover:text-primary'
                }`}
              >
                {item.label}
                {/* Slide-in Underline Animation */}
                <span className={`absolute bottom-0 left-0 h-[2px] bg-accent transition-all duration-300 ease-out ${
                  isActive ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </button>
            );
          })}
        </div>

        {/* Mobile Hamburger */}
        <button 
          className={`md:hidden transition-colors z-50 relative focus:outline-none ${
            isOpen ? 'text-primary hover:text-accent' : 'text-primary hover:text-accent'
          }`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} strokeWidth={2} /> : <Menu size={28} strokeWidth={2} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-cream z-40 transition-all duration-500 ease-in-out flex flex-col justify-center px-8 md:px-16 ${
        isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-8 invisible'
      }`}>
        <div className="flex flex-col space-y-6 max-w-xl">
          {NAVIGATION_ITEMS.map((item, index) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.label, item.href)}
              className={`text-left text-3xl md:text-5xl font-serif text-primary group relative block transition-all duration-700 ease-out ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
              }`}
              style={{ transitionDelay: `${100 + index * 100}ms` }}
            >
              <span className="block py-3 group-hover:text-accent transition-colors duration-300">
                  {item.label}
              </span>
              <div 
                className={`h-[1px] bg-accent/70 transition-all duration-1000 ease-out ${
                  isOpen ? 'w-full opacity-100' : 'w-0 opacity-0'
                }`} 
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              ></div>
            </button>
          ))}
        </div>
        
        <div className={`mt-12 pl-1 text-primary/40 text-xs uppercase tracking-[0.25em] transition-all duration-700 delay-700 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}>
           Anna Harwell Celenza © 2025
        </div>
      </div>
    </nav>
  );
};