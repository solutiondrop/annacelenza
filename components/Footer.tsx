import React from 'react';
import { NAVIGATION_ITEMS } from '../types';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1A2D42] text-white/70 py-24">
      <div className="container mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
          {/* Column 1: Links */}
          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {NAVIGATION_ITEMS.map(item => (
                <li key={item.label}>
                  <a href={item.href} className="text-sm hover:text-accent transition-colors font-medium uppercase tracking-wide">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Connect */}
          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-8">Connect</h4>
            <ul className="space-y-4">
              <li>
                <a href="#" className="hover:text-accent transition-colors flex items-center gap-2 text-sm font-medium">
                  X / Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors flex items-center gap-2 text-sm font-medium">
                  BlueSky
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors flex items-center gap-2 text-sm font-medium">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Affiliations */}
          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-8">Affiliations</h4>
            <ul className="space-y-6 text-sm">
              <li>
                <strong className="block text-white mb-1">Johns Hopkins University</strong>
                <span className="font-light">Professor, Writing Seminars & Peabody Conservatory</span>
              </li>
              <li>
                <strong className="block text-white mb-1">Baltimore Symphony Orchestra</strong>
                <span className="font-light">Scholar in Residence</span>
              </li>
              <li>
                <strong className="block text-white mb-1">Music Policy Forum</strong>
                <span className="font-light">Co-founder</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-wider uppercase opacity-60">
          <p>&copy; 2025 Anna Harwell Celenza. All rights reserved.</p>
          <p>Website by Author & Reader</p>
        </div>
      </div>
    </footer>
  );
};