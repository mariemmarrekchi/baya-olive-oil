import React, { useState } from 'react';
import { GALLERY_PHOTOS, GALLERY_VIDEOS } from '../constants';

const Media: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'photo' | 'video'>('all');

  return (
    <div className="pt-24 pb-20 bg-white">
      <header className="py-48 bg-cream text-center relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-olive-50 rounded-full translate-y-1/2 -translate-x-1/2" />
        
        <div className="container mx-auto px-6 relative z-10">
          <span className="text-gold uppercase tracking-[0.5em] font-bold text-xs mb-6 block">Visual Assets</span>
          <h1 className="text-7xl md:text-9xl font-serif text-olive-900 mb-12 leading-none">The World <br /> of BAYA</h1>
          <p className="max-w-2xl mx-auto text-olive-800 text-xl font-light mb-16 leading-relaxed">
            A curated glimpse into our groves, our precision milling process, and the culinary elegance of our Mediterranean heritage.
          </p>
          <div className="flex justify-center space-x-12">
            {['all', 'photo', 'video'].map((type) => (
              <button 
                key={type}
                onClick={() => setFilter(type as any)}
                className={`text-[10px] uppercase tracking-[0.3em] font-black pb-4 border-b-2 transition-all ${filter === type ? 'text-gold border-gold' : 'text-olive-600 border-transparent hover:text-olive-900'}`}
              >
                {type === 'all' ? 'The Collection' : type === 'photo' ? 'Photography' : 'Cinematography'}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {(filter === 'all' || filter === 'video') && GALLERY_VIDEOS.map((video, idx) => (
              <div key={`vid-${idx}`} className="relative group overflow-hidden bg-cream rounded-[3rem] luxury-shadow aspect-video">
                <iframe 
                  src={`${video}?autoplay=1&mute=1&loop=1&background=1`}
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
                  frameBorder="0"
                  allow="autoplay; fullscreen"
                />
                <div className="absolute inset-0 bg-olive-900/10 pointer-events-none group-hover:opacity-0 transition-opacity" />
                <div className="absolute top-8 left-8 bg-olive-900/90 backdrop-blur-md text-gold text-[10px] font-black px-6 py-2 uppercase tracking-widest rounded-full z-10 shadow-sm">
                  Motion Story
                </div>
              </div>
            ))}

            {(filter === 'all' || filter === 'photo') && GALLERY_PHOTOS.map((photo, idx) => (
              <div key={`img-${idx}`} className="group relative overflow-hidden rounded-[3rem] luxury-shadow aspect-[4/5] bg-cream">
                <img 
                  src={photo} 
                  alt={`BAYA Gallery ${idx}`} 
                  className="w-full h-full object-cover transition-all duration-1000 transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-olive-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-12">
                  <span className="text-gold font-serif text-2xl mb-4 italic translate-y-4 group-hover:translate-y-0 transition-transform">Sfaxian Harvest</span>
                  <span className="text-white text-[10px] font-bold uppercase tracking-[0.2em] border border-white/40 backdrop-blur-sm rounded-full px-8 py-3 w-max">BAYA Heritage</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Connection Section: Darkened text for white backgrounds */}
      <section className="py-32 bg-olive-50 border-t border-b border-olive-200">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl font-serif text-olive-900 mb-16 italic">Connect with Our Community</h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-16">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center">
              <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center shadow-lg mb-8 group-hover:bg-gold transition-all duration-500 transform group-hover:-translate-y-2">
                 <svg className="w-12 h-12 text-olive-900 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </div>
              <span className="text-2xl font-serif text-olive-900 group-hover:text-gold transition-colors">Instagram</span>
              <span className="text-[10px] text-olive-700 uppercase tracking-[0.3em] font-black mt-2">@baya_oliveoil</span>
            </a>
            <div className="h-24 w-px bg-olive-200 hidden md:block" />
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center">
              <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center shadow-lg mb-8 group-hover:bg-gold transition-all duration-500 transform group-hover:-translate-y-2">
                <svg className="w-12 h-12 text-olive-900 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </div>
              <span className="text-2xl font-serif text-olive-900 group-hover:text-gold transition-colors">LinkedIn</span>
              <span className="text-[10px] text-olive-700 uppercase tracking-[0.3em] font-black mt-2">Agroliva Global Export</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Media;