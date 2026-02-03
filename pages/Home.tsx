import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LOGO_URL, HERO_IMAGES, CATEGORIES, CERTIFICATIONS, LEGACY_IMAGE, SHOP_URL } from '../constants';

const Home: React.FC = () => {
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen pt-20 flex items-center bg-black overflow-hidden">
        <div className="absolute inset-0 z-0">
          <iframe 
            className="absolute inset-0 w-full h-full object-cover pointer-events-none scale-125 opacity-70"
            src="https://streamable.com/e/5sxd2t?autoplay=1&mute=1&loop=1&background=1" 
            frameBorder="0" 
            allow="autoplay; fullscreen" 
            title="BAYA Hero Cinematic"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-left space-y-8">
            <span className="inline-block text-gold text-sm tracking-[0.4em] font-bold uppercase py-2 px-4 bg-black/40 backdrop-blur-md rounded-full text-white animate-fade-in border border-white/20">
              Premium Tunisian Export
            </span>
            <h1 className="text-6xl md:text-8xl font-serif text-white leading-[1.1] animate-slide-up drop-shadow-2xl">
              Luminous <br /> <span className="italic font-normal text-gold">Pure Excellence</span>
            </h1>
            <p className="max-w-xl text-white text-xl font-light leading-relaxed animate-slide-up drop-shadow-lg" style={{ animationDelay: '0.2s' }}>
              Experience the liquid gold of Sfax. Agroliva's legacy of purity bottled with precision for the global connoisseur.
            </p>
            <div className="flex flex-wrap gap-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <Link 
                to="/contact"
                className="px-10 py-5 bg-olive-800 text-white font-bold uppercase tracking-widest hover:bg-gold transition-all transform hover:-translate-y-1 shadow-2xl"
              >
                Export Inquiry
              </Link>
              <a 
                href={SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 border-2 border-gold text-gold font-bold uppercase tracking-widest hover:bg-gold hover:text-white transition-all transform hover:-translate-y-1 shadow-md"
              >
                BAYA Market
              </a>
            </div>
          </div>

          <div className="relative hidden lg:flex justify-center items-center h-[600px] lg:h-[800px] perspective-1000">
            <div className="absolute w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] animate-pulse" />
            <div className="relative z-20 w-full max-w-lg h-full flex items-center justify-center">
               {HERO_IMAGES.map((img, idx) => (
                <div 
                  key={img}
                  className={`absolute transition-all duration-1000 ease-out flex flex-col items-center ${
                    idx === activeHeroIndex ? 'opacity-100 scale-110 rotate-0' : 'opacity-0 scale-90 rotate-12 pointer-events-none'
                  }`}
                >
                  <img 
                    src={img} 
                    alt="BAYA Product" 
                    className="w-full h-auto object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.4)] animate-float"
                  />
                  <div className="mt-12 text-center">
                    <h2 className="text-3xl font-serif text-gold-light opacity-90 italic drop-shadow-md">
                      {CATEGORIES[idx]?.title || "Premium Selection"}
                    </h2>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brand Legacy Section */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 relative group flex justify-center">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold/10 rounded-full group-hover:scale-150 transition-transform duration-1000" />
              <img 
                src="https://i.postimg.cc/FH5PcVrn/image.png" 
                alt="BAYA Heritage Harvest" 
                className="w-full h-auto max-h-[700px] object-contain luxury-shadow rounded-2xl relative z-10 brightness-110"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-olive-50 rounded-lg z-0" />
            </div>
            <div className="lg:w-1/2 space-y-10">
              <div className="inline-flex items-center space-x-4">
                <div className="w-12 h-px bg-gold" />
                <span className="text-gold font-bold uppercase tracking-widest text-sm">Legacy of Purity</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-serif text-olive-900 leading-tight">Harvesting the <br /><span className="text-gold">Tunisian Sunshine</span></h2>
              <p className="text-olive-800 leading-relaxed text-xl font-light">
                Agroliva stands at the heart of Sfax, the historical olive oil capital. For generations, we have honored the Mediterranean's most precious gift using traditional methods enhanced by cutting-edge technology.
              </p>
              <div className="grid grid-cols-2 gap-8 py-4">
                <div>
                  <h4 className="text-3xl font-serif text-olive-900 mb-2">1994</h4>
                  <p className="text-olive-500 uppercase tracking-widest text-xs font-bold">Inception of Quality</p>
                </div>
                <div>
                  <h4 className="text-3xl font-serif text-olive-900 mb-2">30+</h4>
                  <p className="text-olive-500 uppercase tracking-widest text-xs font-bold">Export Markets</p>
                </div>
              </div>
              <Link 
                to="/about" 
                className="inline-flex items-center text-olive-900 font-bold uppercase tracking-widest text-sm border-b-2 border-gold pb-2 hover:text-gold transition-all"
              >
                Explore Our Heritage
                <svg className="ml-3 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability & Global Vision Section */}
      <section className="py-32 bg-olive-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/[0.02] -skew-x-12 transform translate-x-1/2" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <span className="text-gold font-bold uppercase tracking-[0.4em] text-xs">Sustainability & Ethics</span>
              <h2 className="text-5xl md:text-6xl font-serif leading-tight">Nurturing the Soil <br /> for the Next <span className="text-gold italic">Century</span></h2>
              <p className="text-gray-300 text-xl font-light leading-relaxed">
                At Agroliva, sustainability isn't a buzzword; it's our survival. From solar-powered milling in Sfax to zero-waste water recycling, we ensure every drop of BAYA supports a healthier planet.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
                  <h4 className="text-3xl font-serif text-gold mb-2">80%</h4>
                  <p className="text-xs uppercase font-bold tracking-widest text-gray-400">Renewable Energy</p>
                </div>
                <div className="p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
                  <h4 className="text-3xl font-serif text-gold mb-2">100%</h4>
                  <p className="text-xs uppercase font-bold tracking-widest text-gray-400">Chemical Free</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1464961144732-2dbf157725ca?q=80&w=2070&auto=format&fit=crop" 
                alt="Green Olive Groves" 
                className="rounded-[3rem] luxury-shadow brightness-90 animate-float"
              />
              <div className="absolute -bottom-10 -left-10 bg-gold p-12 rounded-[2rem] hidden xl:block">
                 <p className="text-olive-900 font-serif text-2xl italic font-bold">"Circular by Nature."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Culinary Inspiration Block */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Gourmet Experience</span>
              <h2 className="text-5xl font-serif text-olive-900">The BAYA Palette</h2>
            </div>
            <Link 
              to="/recipes" 
              className="px-8 py-4 bg-olive-900 text-white font-bold uppercase tracking-widest text-xs hover:bg-gold transition-all rounded-full shadow-lg"
            >
              Enter the Kitchen
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Lemon Olive Oil Pasta",
                desc: "A minimalist masterpiece highlighting the peppery notes of Organic oil.",
                img: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=1994&auto=format&fit=crop",
                tag: "Main"
              },
              {
                title: "Mediterranean Sea Bass",
                desc: "Authentic flavor profile that locks in the moisture of fresh fish.",
                img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=2070&auto=format&fit=crop",
                tag: "Gourmet"
              },
              {
                title: "Pure Orange Cake",
                desc: "Incredibly moist texture achieved with our refined Pure blend.",
                img: "https://i.pinimg.com/1200x/cb/34/d5/cb34d50f8c9cb5e39b5e10a92b25f810.jpg",
                tag: "Dessert"
              }
            ].map((recipe, idx) => (
              <Link to="/recipes" key={idx} className="group bg-olive-50 rounded-[2.5rem] overflow-hidden luxury-shadow hover:-translate-y-2 transition-all duration-500">
                <div className="h-64 overflow-hidden relative">
                  <img src={recipe.img} alt={recipe.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-6 left-6 bg-olive-900/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-gold">{recipe.tag}</div>
                </div>
                <div className="p-10">
                  <h3 className="text-2xl font-serif text-olive-900 mb-4 group-hover:text-gold transition-colors">{recipe.title}</h3>
                  <p className="text-olive-700 text-sm font-light leading-relaxed mb-6">{recipe.desc}</p>
                  <span className="text-xs font-bold uppercase tracking-widest text-gold inline-flex items-center">
                    Full Recipe <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Global Impact Section */}
      <section className="py-32 bg-olive-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24 max-w-3xl mx-auto">
             <h2 className="text-5xl font-serif text-olive-900 mb-8">Tunisian Pride, <br /> Global Excellence</h2>
             <p className="text-olive-800 text-lg font-light">With state-of-the-art facilities and a distribution network spanning 30+ nations, we bring the liquid gold of Sfax to the world's most discerning tables.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {CATEGORIES.map((cat) => (
              <Link 
                key={cat.id}
                to={`/oils/${cat.slug}`}
                className="group relative bg-white h-[600px] overflow-hidden luxury-shadow transition-all duration-500 rounded-3xl border border-olive-100"
              >
                <div className="absolute inset-0 p-12 flex flex-col justify-end z-20">
                  <h3 className="text-3xl font-serif text-olive-900 mb-4 group-hover:text-gold transition-colors">{cat.title}</h3>
                  <p className="text-sm text-olive-800 mb-8 font-light line-clamp-2">{cat.description}</p>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] inline-flex items-center text-gold group-hover:translate-x-2 transition-transform">
                    View Details <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </span>
                </div>
                <div className="absolute top-10 left-10 right-10 h-2/3 z-10">
                   <img 
                    src={cat.heroImage} 
                    alt={cat.title} 
                    className="w-full h-full object-contain filter transition-all duration-700 scale-90 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/5 to-transparent z-10" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Global Partners Final CTA */}
      <section className="py-32 bg-olive-950 text-white relative overflow-hidden min-h-[700px] flex items-center">
        <iframe 
          className="absolute inset-0 w-full h-full object-cover pointer-events-none scale-125 opacity-40"
          src="https://streamable.com/e/amrv9y?autoplay=1&mute=1&loop=1&background=1" 
          frameBorder="0" 
          allow="autoplay; fullscreen" 
          title="BAYA Global Partners"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-olive-950/95 via-olive-950/40 to-olive-950/95 z-0" />
        <div className="container mx-auto px-6 text-center relative z-10">
           <span className="text-gold font-bold uppercase tracking-[0.5em] text-xs mb-6 block drop-shadow-lg">Partner With Us</span>
           <h2 className="text-6xl md:text-8xl font-serif mb-8 drop-shadow-2xl leading-none">The Future <br /> <span className="text-white">is Pure</span></h2>
           <p className="text-gray-100 max-w-2xl mx-auto mb-16 text-xl md:text-2xl font-light leading-relaxed drop-shadow-md">
             Join Agroliva's mission to define Mediterranean excellence. Exporting purity from Sfax to the world.
           </p>
           <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
             <Link 
              to="/contact" 
              className="w-full sm:w-auto px-16 py-6 bg-white text-olive-900 font-black uppercase tracking-[0.2em] text-xs hover:bg-gold hover:text-white transition-all shadow-2xl rounded-sm"
            >
              Wholesale Inquiry
            </Link>
            <a 
              href={SHOP_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full sm:w-auto px-16 py-6 border-2 border-white text-white font-black uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-olive-900 transition-all rounded-sm"
            >
              Visit Shop
            </a>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;