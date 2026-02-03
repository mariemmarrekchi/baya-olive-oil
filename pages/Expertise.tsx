import React from 'react';
import { SHOP_URL } from '../constants';
import { Link } from 'react-router-dom';

const Expertise: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-white">
      {/* Hero with Cropped Shutterstock Video Banner */}
      <header className="relative h-[60vh] min-h-[400px] overflow-hidden flex items-center justify-center bg-black">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-top opacity-70"
        >
          <source src="https://www.shutterstock.com/shutterstock/videos/1043297149/preview/stock-footage-pouring-olive-oil-liquid-abstract-concept-of-nature-and-healthy-food-healthy-and-natural-bio.webm" type="video/webm" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-white" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <span className="text-gold uppercase tracking-[0.4em] font-bold text-xs mb-6 block">Industrial Mastery</span>
          <h1 className="text-6xl md:text-8xl font-serif text-white mb-8 leading-none drop-shadow-2xl">The Art of <br /> Fabrication</h1>
          <p className="max-w-3xl mx-auto text-white text-xl font-light drop-shadow-lg">
            Combining Sfaxian tradition with modern European technology to deliver unparalleled purity.
          </p>
        </div>
      </header>

      {/* Fabrication Section: Full-Width Video Block */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-serif text-olive-900 mb-6">Precision Manufacturing</h2>
            <p className="text-olive-700 leading-relaxed text-lg font-light">
              Agroliva operates a state-of-the-art 15,000 m² facility in Sfax. Our fabrication process is centered on **Cold Extraction**, ensuring that the olives are processed at temperatures below 27°C.
            </p>
          </div>

          <div className="relative h-[70vh] min-h-[500px] w-full flex items-center justify-center overflow-hidden rounded-[4rem] bg-black luxury-shadow">
            <video 
              autoPlay 
              muted 
              loop 
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            >
              <source src="https://media.istockphoto.com/id/1286568992/video/slow-motion-making-olive-oil-olives-being-transported-inside-crusher.mp4?s=mp4-640x640-is&k=20&c=Lc77gWAylCrh5pud-Xld42JWQgi4Qf77HlDu-Xc8E80=" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="relative z-10 text-center text-white px-6">
              <span className="text-gold uppercase tracking-[0.5em] font-bold text-xs mb-4 block">State of the Art Milling</span>
              <h2 className="text-5xl md:text-7xl font-serif leading-none drop-shadow-2xl">In the Heart <br /> of the Mill</h2>
              <p className="mt-8 text-xl md:text-2xl font-light max-w-2xl mx-auto drop-shadow-lg">
                Where tradition meets technology. Witness the journey from the Tunisian groves to our high-precision extraction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Process Steps */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
           <div className="grid lg:grid-cols-3 gap-16">
              <div className="space-y-6">
                <span className="text-gold font-serif text-4xl">01</span>
                <h3 className="text-2xl font-serif text-olive-900">Centrifugal Separation</h3>
                <p className="text-olive-600 font-light leading-relaxed">
                  We use modern horizontal and vertical centrifuges to separate oil from water and pulp without chemical intervention, preserving natural polyphenols.
                </p>
              </div>
              <div className="space-y-6">
                <span className="text-gold font-serif text-4xl">02</span>
                <h3 className="text-2xl font-serif text-olive-900">Inert Storage</h3>
                <p className="text-olive-600 font-light leading-relaxed">
                  Our stainless steel tanks are inerted with nitrogen to prevent oxidation, preserving the fresh sensory profile for up to 24 months.
                </p>
              </div>
              <div className="space-y-6">
                <span className="text-gold font-serif text-4xl">03</span>
                <h3 className="text-2xl font-serif text-olive-900">Filtration Excellence</h3>
                <p className="text-olive-600 font-light leading-relaxed">
                  Multiple filtration stages remove all organic sediment while maintaining the healthy micro-components that define our 5 premium grades.
                </p>
              </div>
           </div>
        </div>
      </section>

      {/* Bon à Savoir Section */}
      <section className="py-32 bg-olive-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-serif text-olive-900">Bon à Savoir</h2>
            <p className="text-gold uppercase tracking-widest text-xs font-bold mt-4">Good to Know: Facts & Science</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-white p-12 rounded-[3rem] shadow-sm border border-olive-100">
              <h4 className="text-xl font-serif text-olive-900 mb-6">Acidity Matters</h4>
              <p className="text-olive-600 text-sm leading-relaxed">Extra Virgin Olive Oil must have an acidity below 0.8%. At BAYA, our Organic selection often reaches <span className="font-bold text-gold">below 0.3%</span>, indicating exceptionally healthy olives and rapid processing.</p>
            </div>
            <div className="bg-white p-12 rounded-[3rem] shadow-sm border border-olive-100">
              <h4 className="text-xl font-serif text-olive-900 mb-6">The Smoke Point</h4>
              <p className="text-olive-600 text-sm leading-relaxed">Our Extra Virgin Olive Oil has a high smoke point of approximately <span className="font-bold text-gold">210°C (410°F)</span>, making it safe and healthy even for light frying and roasting.</p>
            </div>
            <div className="bg-white p-12 rounded-[3rem] shadow-sm border border-olive-100">
              <h4 className="text-xl font-serif text-olive-900 mb-6">Storage Protocol</h4>
              <p className="text-olive-600 text-sm leading-relaxed">Heat, light, and air are enemies of quality. Always store your BAYA bottle in a cool, dark cupboard. Our <span className="font-bold text-gold">metallic tins</span> provide the best UV protection.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Suggestions Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
               <h2 className="text-4xl font-serif text-olive-900 mb-8">Culinary Suggestions</h2>
               <div className="space-y-8">
                 <div className="flex gap-6 border-l-4 border-gold pl-8">
                   <div>
                     <h5 className="font-bold text-olive-900 uppercase tracking-widest text-xs mb-2">Organic Finish</h5>
                     <p className="text-olive-600 text-sm italic">"Drizzle over grilled sea bass or fresh carpaccio to highlight the peppery notes."</p>
                   </div>
                 </div>
                 <div className="flex gap-6 border-l-4 border-olive-200 pl-8">
                   <div>
                     <h5 className="font-bold text-olive-900 uppercase tracking-widest text-xs mb-2">Daily Sauté</h5>
                     <p className="text-olive-600 text-sm italic">"Use our Extra Virgin for roasting Mediterranean vegetables to lock in nutrients."</p>
                   </div>
                 </div>
                 <div className="flex gap-6 border-l-4 border-olive-100 pl-8">
                   <div>
                     <h5 className="font-bold text-olive-900 uppercase tracking-widest text-xs mb-2">High Performance</h5>
                     <p className="text-olive-600 text-sm italic">"Our Pomace oil is recommended for golden-crisp tempura and industrial baking."</p>
                   </div>
                 </div>
               </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-6">
               <img src="https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=1994&auto=format&fit=crop" alt="Culinary" className="w-full h-80 object-cover rounded-3xl" />
               <img src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=2070&auto=format&fit=crop" alt="Culinary" className="w-full h-80 object-cover rounded-3xl mt-12" />
            </div>
          </div>
        </div>
      </section>

      {/* Dual Shop & Inquiry CTA Section */}
      <section className="py-32 bg-olive-950 text-white border-t border-gold/10 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-center lg:text-left space-y-10">
              <h2 className="text-5xl md:text-7xl font-serif mb-8 drop-shadow-md leading-tight text-white">Taste the <br /><span className="text-gold italic">Excellence</span></h2>
              <p className="text-gray-100 text-xl md:text-2xl font-light leading-relaxed max-w-xl">
                Experience Agroliva's premium grades. Available for retail connoisseurs and global export partners.
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-8">
                <Link 
                  to="/contact" 
                  className="w-full sm:w-auto px-16 py-5 bg-white text-olive-900 font-black uppercase tracking-[0.2em] text-xs hover:bg-gold hover:text-white transition-all shadow-2xl rounded-sm"
                >
                  Request Export Quote
                </Link>
                <a 
                  href={SHOP_URL} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full sm:w-auto px-16 py-5 border-2 border-white text-white font-black uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-olive-900 transition-all rounded-sm"
                >
                  Visit Online Store
                </a>
              </div>
            </div>
            <div className="flex justify-center items-center">
              <img 
                src="https://i.postimg.cc/7PWLWMxr/image-Photoroom.png" 
                alt="BAYA Selection" 
                className="max-w-[120%] h-auto drop-shadow-[0_20px_50px_rgba(197,160,40,0.3)] animate-float"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Expertise;