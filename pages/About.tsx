import React from 'react';
import { Link } from 'react-router-dom';
import { LEGACY_IMAGE, LOGO_URL, SHOP_URL } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-white">
      {/* Luminous Intro: Updated with requested video and fixed layout visibility */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center bg-olive-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover brightness-75 scale-105"
          >
            <source src="https://www.shutterstock.com/shutterstock/videos/3858880443/preview/stock-footage-elderly-man-with-beige-hat-and-checkered-shirt-handpicks-dark-olives-from-leafy-branch-in-olive.webm" type="video/webm" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-olive-900/60 via-transparent to-olive-900/80" />
        </div>
        <div className="container mx-auto px-6 text-center max-w-5xl relative z-10">
          <img src={LOGO_URL} alt="BAYA" className="h-24 mx-auto mb-12 brightness-0 invert drop-shadow-2xl" />
          <span className="text-gold uppercase tracking-[0.5em] text-xs font-bold mb-6 block drop-shadow-lg">Heritage & Legacy</span>
          <h1 className="text-7xl md:text-9xl font-serif mb-12 leading-none drop-shadow-2xl">The Essence <br /> of Tunisia</h1>
          <p className="text-2xl md:text-4xl text-white leading-relaxed font-light italic drop-shadow-md max-w-4xl mx-auto">
            "Agroliva is not just a producer; we are the guardians of a Mediterranean tradition that spans millennia. 
            In Sfax, every tree tells a story of resilience and purity."
          </p>
        </div>
      </section>

      {/* Permanent Text Section: Updated Vision image and preserved natural format */}
      <section className="py-32">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-serif text-olive-900">Agroliva: A Vision of Excellence</h2>
            <p className="text-lg text-olive-800 leading-relaxed font-light">
              Founded in 1994, Agroliva has grown from a local pressing house in Sfax to an international leader in the olive oil sector. Our facilities span over 15,000 square meters, equipped with state-of-the-art Italian and German technology for cold extraction and high-speed bottling.
            </p>
            <p className="text-lg text-olive-800 leading-relaxed font-light">
              BAYA, our flagship brand, represents the 'Baya' (noble lady) of Tunisian history. It embodies elegance, health, and authentic flavor. We manage the entire value chain—from tree monitoring to global distribution—ensuring that every bottle of BAYA delivered to Paris, Tokyo, or New York is as fresh as the day it was pressed.
            </p>
            <div className="pt-6 border-t border-olive-200 flex gap-12">
              <div>
                <span className="block text-4xl font-serif text-olive-900">100%</span>
                <span className="text-xs uppercase font-bold text-gold tracking-widest">Natural Purity</span>
              </div>
              <div>
                <span className="block text-4xl font-serif text-olive-900">0%</span>
                <span className="text-xs uppercase font-bold text-gold tracking-widest">Additive Policy</span>
              </div>
            </div>
          </div>
          <div className="relative flex justify-center">
             <img 
                src="https://i.postimg.cc/g2qgKbQk/image.png" 
                alt="Agroliva Vision of Excellence" 
                className="w-full h-auto max-h-[700px] object-contain luxury-shadow rounded-3xl brightness-105"
              />
              <div className="absolute -bottom-10 -left-10 bg-olive-900 p-12 rounded-3xl hidden xl:block shadow-2xl">
                <p className="text-gold font-serif text-2xl italic">"Preserving the soul <br /> of Mediterranean diet."</p>
              </div>
          </div>
        </div>
      </section>

      {/* Production Schema: Darkened descriptions */}
      <section className="py-32 bg-olive-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-serif text-olive-900">Our Value Chain</h2>
            <p className="text-olive-700 mt-4 uppercase tracking-[0.2em] font-bold text-sm">Tree to Table Excellence</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                title: 'The Grove', 
                desc: 'Sourcing exclusively from the fertile Sfaxian groves, known for the Chemali and Sahli olive varieties.',
                icon: (
                  <svg className="w-12 h-12 text-gold mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                )
              },
              { 
                title: 'Cold Press', 
                desc: 'Extraction within 6 hours of harvest at strictly controlled temperatures below 27°C.',
                icon: (
                  <svg className="w-12 h-12 text-gold mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.691.387a2 2 0 01-1.132.252 2 2 0 01-1.132-.252l-.69-.387a6 6 0 00-3.86-.517l-2.387.477a2 2 0 00-1.022.547V18.32a10 10 0 0019.143 0v-2.892zM12 11V3.5l1.5 1.5M12 3.5L10.5 5" />
                  </svg>
                )
              },
              { 
                title: 'Laboratory', 
                desc: 'Rigorous sensory and chemical analysis in our certified ISO 22000 labs.',
                icon: (
                  <svg className="w-12 h-12 text-gold mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                )
              },
              { 
                title: 'Global Logistics', 
                desc: 'Strategic export management via the Sfax Port to more than 30 nations.',
                icon: (
                  <svg className="w-12 h-12 text-gold mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              }
            ].map((step, idx) => (
              <div key={idx} className="bg-white p-12 rounded-[2rem] shadow-lg border border-olive-200 text-center hover:translate-y-[-10px] transition-all group">
                <div className="mb-8 transform group-hover:scale-110 transition-transform">{step.icon}</div>
                <h3 className="text-2xl font-serif text-olive-900 mb-4">{step.title}</h3>
                <p className="text-olive-800 font-light text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars: Optimized Pillar contrast */}
      <section className="py-24 bg-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-serif text-olive-900 mb-16 italic">Our Core Pillars</h2>
          <div className="grid md:grid-cols-3 gap-16 mb-24">
             <div className="space-y-6 group">
              <div className="w-24 h-24 bg-cream rounded-3xl flex items-center justify-center mx-auto shadow-sm group-hover:bg-gold/10 transition-all duration-500">
                <svg className="w-12 h-12 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-olive-900 uppercase tracking-widest">Purity First</h4>
              <p className="text-olive-800 leading-relaxed font-light">Agroliva enforces a zero-tolerance policy on additives.</p>
            </div>
            <div className="space-y-6 group">
              <div className="w-24 h-24 bg-cream rounded-3xl flex items-center justify-center mx-auto shadow-sm group-hover:bg-gold/10 transition-all duration-500">
                <svg className="w-12 h-12 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-olive-900 uppercase tracking-widest">Traceability</h4>
              <p className="text-olive-800 leading-relaxed font-light">Every bottle can be traced back to its specific harvest grove.</p>
            </div>
            <div className="space-y-6 group">
              <div className="w-24 h-24 bg-cream rounded-3xl flex items-center justify-center mx-auto shadow-sm group-hover:bg-gold/10 transition-all duration-500">
                <svg className="w-12 h-12 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-olive-900 uppercase tracking-widest">Sustainability</h4>
              <p className="text-olive-800 leading-relaxed font-light">Preserving Tunisian ecosystems through modern milling.</p>
            </div>
          </div>
          <div className="p-16 bg-cream rounded-[4rem] border border-gold/20">
            <h2 className="text-4xl font-serif text-olive-900 mb-6">Support Our Sfaxian Legacy</h2>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
               <a 
                href={SHOP_URL} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-block bg-gold text-white px-16 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:bg-olive-900 transition-all shadow-xl"
              >
                Shop the Full Range
              </a>
               <Link 
                to="/contact" 
                className="inline-block border-2 border-olive-900 text-olive-900 px-16 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:bg-olive-900 hover:text-white transition-all shadow-md"
              >
                Request Export Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;