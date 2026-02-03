import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LOGO_URL, CATEGORIES, SHOP_URL } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMegaMenuOpen(false);
  }, [location]);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white shadow-lg py-3' : 'bg-white/90 backdrop-blur-sm py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex-shrink-0">
          <img src={LOGO_URL} alt="BAYA Logo" className={`transition-all duration-500 ${isScrolled ? 'h-10' : 'h-12'}`} />
        </Link>

        <div className="hidden lg:flex items-center space-x-8">
          <Link to="/" className="text-[10px] font-bold hover:text-olive-600 transition-colors uppercase tracking-widest text-olive-900">Home</Link>
          <Link to="/about" className="text-[10px] font-bold hover:text-olive-600 transition-colors uppercase tracking-widest text-olive-900">Heritage</Link>
          <Link to="/expertise" className="text-[10px] font-bold hover:text-olive-600 transition-colors uppercase tracking-widest text-olive-900">Expertise</Link>
          <Link to="/objectives" className="text-[10px] font-bold hover:text-olive-600 transition-colors uppercase tracking-widest text-olive-900">Objectives</Link>
          
          <div 
            className="relative group"
            onMouseEnter={() => setIsMegaMenuOpen(true)}
            onMouseLeave={() => setIsMegaMenuOpen(false)}
          >
            <button className="text-[10px] font-bold hover:text-olive-600 transition-colors uppercase tracking-widest flex items-center text-olive-900">
              Our Oils
              <svg className={`ml-1 w-3 h-3 transition-transform ${isMegaMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            <div 
              className={`absolute top-full -left-64 mt-2 w-[700px] bg-white shadow-2xl rounded-lg p-10 border border-olive-100 transition-all duration-300 origin-top ${
                isMegaMenuOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
              }`}
            >
              <div className="grid grid-cols-2 gap-10">
                <div>
                  <h3 className="text-olive-500 font-bold text-xs uppercase tracking-[0.2em] mb-6">Collections</h3>
                  <div className="space-y-4">
                    {CATEGORIES.map(cat => (
                      <Link 
                        key={cat.id} 
                        to={`/oils/${cat.slug}`}
                        className="flex items-center group/item"
                      >
                        <div className="w-1.5 h-1.5 bg-gold rounded-full mr-3 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                        <span className="text-base text-olive-900 font-serif group-hover/item:text-gold transition-colors">{cat.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="bg-olive-50 p-6 rounded-lg overflow-hidden flex flex-col items-center">
                  <h3 className="text-olive-800 font-serif text-lg mb-4 text-center">Export Excellence</h3>
                  <div className="relative w-full h-40 mb-4 rounded-md overflow-hidden bg-white flex items-center justify-center">
                    <img 
                      src={CATEGORIES[1].heroImage} 
                      alt="Featured" 
                      className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="bg-gold text-white text-[10px] px-6 py-2 rounded-full font-black uppercase tracking-widest hover:bg-olive-900 transition-colors shadow-lg">Visit Shop</a>
                </div>
              </div>
            </div>
          </div>

          <Link to="/quality" className="text-[10px] font-bold hover:text-olive-600 transition-colors uppercase tracking-widest text-olive-900">Quality</Link>
          <Link to="/media" className="text-[10px] font-bold hover:text-olive-600 transition-colors uppercase tracking-widest text-olive-900">Media</Link>
          <Link to="/contact" className="text-[10px] font-bold hover:text-olive-600 transition-colors uppercase tracking-widest text-olive-900">Inquiry</Link>
          <a 
            href={SHOP_URL} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-olive-900 text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-gold transition-all shadow-md"
          >
            BAYA Market
          </a>
        </div>

        <button 
          className="lg:hidden text-olive-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>
      </div>

      <div className={`lg:hidden fixed inset-0 bg-white z-40 transition-transform duration-500 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8 p-6 pt-24">
          <Link to="/" className="text-2xl font-serif text-olive-900">Home</Link>
          <Link to="/about" className="text-2xl font-serif text-olive-900">Heritage</Link>
          <Link to="/expertise" className="text-2xl font-serif text-olive-900">Expertise</Link>
          <Link to="/objectives" className="text-2xl font-serif text-olive-900">Objectives</Link>
          <Link to="/quality" className="text-2xl font-serif text-olive-900">Quality</Link>
          <Link to="/media" className="text-2xl font-serif text-olive-900">Media</Link>
          <Link to="/contact" className="text-2xl font-serif text-olive-900">Inquiry</Link>
          <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="bg-gold text-white px-10 py-4 rounded-full text-lg font-bold">Market</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;