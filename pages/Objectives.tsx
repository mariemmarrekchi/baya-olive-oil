import React from 'react';
import { SHOP_URL, CERTIFICATIONS, LEGACY_IMAGE } from '../constants';
import { Link } from 'react-router-dom';

const Objectives: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-white">
      {/* Immersive Video Header */}
      <header className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
        <iframe 
          className="absolute inset-0 w-full h-full object-cover pointer-events-none scale-125 opacity-70"
          src="https://streamable.com/e/padql2?autoplay=1&mute=1&loop=1&background=1" 
          frameBorder="0" 
          allow="autoplay; fullscreen" 
          title="BAYA Purity Narrative"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-olive-900/60 via-transparent to-white" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <span className="text-gold uppercase tracking-[0.5em] font-bold text-xs mb-6 block drop-shadow-lg">Our Commitment</span>
          <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-none text-white drop-shadow-2xl">Purity by Design</h1>
          <p className="max-w-2xl mx-auto text-white text-xl font-light drop-shadow-md">
            Defining the future of healthy living through absolute biological integrity.
          </p>
        </div>
      </header>

      {/* Bio-Excellence & 0 Pesticide: Updated Promise image to keep natural format */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2">
              <span className="text-gold font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">0% Chemical Philosophy</span>
              <h2 className="text-5xl font-serif text-olive-900 mb-10">The Biological Promise</h2>
              <p className="text-olive-700 text-lg leading-relaxed mb-8 font-light">
                Agroliva’s primary objective is the production of **100% Pesticide-Free** olive oil. We work directly with farmers in the Sfax region who adhere to Ecocert and USDA Organic standards.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="p-8 bg-cream rounded-3xl border border-gold/10">
                  <h4 className="text-3xl font-serif text-gold mb-2">0%</h4>
                  <p className="text-xs uppercase font-bold text-olive-400 tracking-widest">Synthetic Pesticides</p>
                </div>
                <div className="p-8 bg-cream rounded-3xl border border-gold/10">
                  <h4 className="text-3xl font-serif text-gold mb-2">100%</h4>
                  <p className="text-xs uppercase font-bold text-olive-400 tracking-widest">Biological Integrity</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gold/5 rounded-[4rem] group-hover:scale-105 transition-transform"></div>
                <img src="https://i.postimg.cc/MG2dwFSf/image.png" alt="BAYA Biological Promise" className="relative z-10 w-full h-auto max-h-[600px] object-contain drop-shadow-2xl animate-float" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Health & Antioxidants */}
      <section className="py-32 bg-cream">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24 max-w-4xl mx-auto">
            <h2 className="text-5xl font-serif text-olive-900 mb-8 italic">The Mediterranean Fountain of Youth</h2>
            <p className="text-olive-700 text-lg font-light leading-relaxed">
              Olive oil is the foundation of long-term health. Our milling process is optimized to keep the level of **Polyphenols** and **Vitamin E** at their peak.
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-12">
             <div className="text-center space-y-6">
               <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm text-gold">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
               </div>
               <h4 className="text-xl font-serif text-olive-900">Heart Health</h4>
               <p className="text-sm text-olive-600">Rich in monounsaturated fats (Oleic Acid) that regulate cholesterol and support arterial elasticity.</p>
             </div>
             <div className="text-center space-y-6">
               <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm text-gold">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
               </div>
               <h4 className="text-xl font-serif text-olive-900">Cellular Vitality</h4>
               <p className="text-sm text-olive-600">High concentrations of antioxidants that neutralize free radicals and combat cellular aging.</p>
             </div>
             <div className="text-center space-y-6">
               <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm text-gold">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
               </div>
               <h4 className="text-xl font-serif text-olive-900">Digestive Harmony</h4>
               <p className="text-sm text-olive-600">Pure Extra Virgin oil supports the absorption of vitamins and promotes a healthy metabolic balance.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Sustainable Goals */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-olive-900 rounded-[4rem] p-16 lg:p-32 text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-[100px]"></div>
             <div className="max-w-3xl relative z-10">
               <h2 className="text-4xl md:text-6xl font-serif mb-10 leading-tight">Our 2030 Purity <br /><span className="text-gold">Sustainable Vision</span></h2>
               <div className="space-y-12">
                  <div className="flex gap-10">
                    <span className="text-gold text-2xl font-serif">01</span>
                    <div>
                      <h4 className="text-xl font-bold uppercase tracking-widest mb-2">Solar Centric Milling</h4>
                      <p className="text-gray-400">Transitioning our Sfax facility to 80% renewable energy by 2027.</p>
                    </div>
                  </div>
                  <div className="flex gap-10">
                    <span className="text-gold text-2xl font-serif">02</span>
                    <div>
                      <h4 className="text-xl font-bold uppercase tracking-widest mb-2">Water Circularity</h4>
                      <p className="text-gray-400">Advanced filtration to reuse mill wastewater for sustainable irrigation of local groves.</p>
                    </div>
                  </div>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Dual Shop & Inquiry CTA Section */}
      <section className="py-24 bg-gold border-t border-olive-900/10">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif text-olive-900 mb-8">Invest in Your Health</h2>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
            <Link 
              to="/contact" 
              className="w-full sm:w-auto px-16 py-6 bg-olive-900 text-white px-20 rounded-full font-black uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-olive-900 transition-all shadow-2xl"
            >
              Request Bulk Quote
            </Link>
            <a 
              href={SHOP_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full sm:w-auto px-16 py-6 bg-white text-gold rounded-full font-black uppercase tracking-[0.2em] text-xs border border-olive-900/10 hover:bg-olive-900 hover:text-white transition-all shadow-lg"
            >
              Shop BAYA Market
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Objectives;