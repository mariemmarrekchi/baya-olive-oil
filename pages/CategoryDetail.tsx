import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { CATEGORIES } from '../constants';

const CategoryDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const category = CATEGORIES.find(c => c.slug === slug);

  if (!category) return <Navigate to="/" />;

  return (
    <div className="pt-24 pb-20 bg-white">
      {/* Category Hero - Responsive & Luminous */}
      <header className="relative py-24 md:py-40 bg-cream flex items-center overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <Link 
              to="/" 
              className="inline-flex items-center text-gold text-xs font-bold uppercase tracking-[0.4em] mb-8 md:mb-10 hover:translate-x-[-5px] transition-transform"
            >
              <svg className="mr-3 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              Back to Collections
            </Link>
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-serif text-olive-900 mb-6 md:mb-8 leading-none">{category.title}</h1>
            <p className="text-olive-700 max-w-xl text-lg md:text-xl leading-relaxed font-light mx-auto lg:mx-0">{category.description}</p>
          </div>
          <div className="order-1 lg:order-2 relative h-[300px] md:h-[500px] flex items-center justify-center">
            <div className="absolute w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-gold/10 rounded-full blur-3xl animate-pulse" />
            <img 
              src={category.heroImage} 
              alt={category.title} 
              className="relative z-10 w-full h-full object-contain drop-shadow-2xl animate-float max-h-[250px] md:max-h-full"
            />
          </div>
        </div>
      </header>

      {/* Product Grid - Premium Collection Layout */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 md:mb-24 space-y-8 md:space-y-0 text-center md:text-left">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-olive-900">The {category.slug.replace(/-/g, ' ')} Collection</h2>
              <p className="text-gold uppercase tracking-[0.2em] font-bold text-xs mt-3">Precision Packaging & Craftsmanship</p>
            </div>
            <div className="flex gap-4">
              <Link to="/contact" className="bg-olive-800 text-white px-8 md:px-10 py-4 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest hover:bg-gold transition-all shadow-lg whitespace-nowrap">Export Inquiry</Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {category.products.map(product => (
              <Link 
                key={product.id} 
                to="/contact"
                className="group bg-white p-6 md:p-10 rounded-[2.5rem] luxury-shadow hover:translate-y-[-8px] transition-all duration-500 flex flex-col items-center border border-olive-50 cursor-pointer"
              >
                <div className="relative h-64 md:h-72 w-full flex items-center justify-center mb-8">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="h-full w-auto object-contain transition-transform duration-700 group-hover:scale-110 drop-shadow-2xl"
                  />
                  {product.size && (
                    <span className="absolute top-0 right-0 bg-gold text-white px-3 py-1 text-[9px] font-bold uppercase tracking-widest rounded-full shadow-md">
                      {product.size}
                    </span>
                  )}
                </div>
                <div className="text-center space-y-4">
                  <h3 className="text-olive-900 font-serif text-2xl leading-tight group-hover:text-gold transition-colors">{product.name}</h3>
                  <p className="text-olive-600 font-light text-sm leading-relaxed line-clamp-3">
                    {product.description}
                  </p>
                  <div className="pt-4 flex items-center justify-center gap-2 text-gold font-black text-[9px] uppercase tracking-widest group-hover:gap-4 transition-all">
                    Spec Sheet & Wholesale Info
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Preservation & Quality Info - Preserved Block */}
      <section className="py-20 md:py-32 bg-olive-50">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="space-y-8 md:space-y-10 order-2 lg:order-1 text-center lg:text-left">
              <div className="inline-flex items-center space-x-4 mx-auto lg:mx-0">
                <div className="w-12 h-px bg-gold" />
                <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold">Cold Extraction Mastery</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-serif text-olive-900 leading-tight">Authentic Heritage <br /> <span className="text-gold">Sustainable Excellence</span></h2>
              <p className="text-olive-700 text-lg md:text-xl font-light leading-relaxed">
                Every format in our collection is optimized for maximum nutrient preservation. From high-clarity glass to UV-blocking metallic tins, Agroliva ensures that the peppery, fresh profile of the Sahli variety is delivered pure to your table.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                {[
                  '100% Sahli & Chemali Olives',
                  'Nitrogen-inerted bottling',
                  'ISO 22000 Certified Labs',
                  'Full Export Traceability'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center space-x-3 text-olive-800">
                    <div className="w-2 h-2 bg-gold rounded-full flex-shrink-0" />
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4 md:gap-6 order-1 lg:order-2">
              <div className="space-y-4 md:space-y-6">
                <img src={CATEGORIES[0].products[0].image} alt="BAYA Organic" className="w-full h-48 md:h-80 object-contain bg-white rounded-3xl p-6 shadow-xl animate-float" />
                <img src={CATEGORIES[1].products[6].image} alt="BAYA Spray" className="w-full h-40 md:h-64 object-contain bg-white rounded-3xl p-6 shadow-xl" />
              </div>
              <div className="pt-12 md:pt-20 space-y-4 md:space-y-6">
                <img src={CATEGORIES[1].products[0].image} alt="BAYA Metallic" className="w-full h-48 md:h-80 object-contain bg-white rounded-3xl p-6 shadow-xl animate-float" style={{ animationDelay: '1s' }} />
                <img src={CATEGORIES[2].products[0].image} alt="BAYA Virgin" className="w-full h-40 md:h-64 object-contain bg-white rounded-3xl p-6 shadow-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CategoryDetail;