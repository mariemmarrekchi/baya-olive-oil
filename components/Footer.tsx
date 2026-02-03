
import React from 'react';
import { Link } from 'react-router-dom';
import { LOGO_URL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-olive-950 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <img src={LOGO_URL} alt="BAYA Logo" className="h-16 brightness-0 invert" />
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Crafting premium olive oil from the heart of Tunisia since 1994. Quality, purity, and Mediterranean heritage in every drop.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'instagram', 'linkedin', 'twitter'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-olive-900 flex items-center justify-center hover:bg-gold transition-colors">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-white opacity-20 rounded-full" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif mb-6 text-gold">The Collection</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/oils/organic-extra-virgin" className="hover:text-white transition-colors">Organic Extra Virgin</Link></li>
              <li><Link to="/oils/extra-virgin" className="hover:text-white transition-colors">Extra Virgin</Link></li>
              <li><Link to="/oils/virgin" className="hover:text-white transition-colors">Virgin Olive Oil</Link></li>
              <li><Link to="/oils/spray-extra-virgin" className="hover:text-white transition-colors">Spray Collection</Link></li>
              <li><Link to="/oils/pomace" className="hover:text-white transition-colors">Pomace Oil</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif mb-6 text-gold">Company</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-white transition-colors">Our Legacy</Link></li>
              <li><Link to="/quality" className="hover:text-white transition-colors">Certifications</Link></li>
              <li><Link to="/media" className="hover:text-white transition-colors">Media Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Export Inquiry</Link></li>
              <li><a href="https://bayashop.com" className="hover:text-white transition-colors">BAYA Shop</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif mb-6 text-gold">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">Subscribe to receive exclusive recipes and health tips.</p>
            <form className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-olive-900 border-none rounded-sm px-4 py-3 text-sm focus:ring-2 focus:ring-gold"
              />
              <button className="bg-gold text-olive-950 font-bold py-3 px-6 rounded-sm hover:bg-gold-light transition-all">
                JOIN THE CLUB
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-olive-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 uppercase tracking-widest">
          <p>&copy; 2025 BAYA Olive Oil. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Export Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
