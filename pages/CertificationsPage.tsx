import React from 'react';
import { CERTIFICATIONS, CATEGORIES } from '../constants';

const CertificationsPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-white">
      {/* Luminous Header */}
      <section className="relative py-48 overflow-hidden bg-olive-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.postimg.cc/0NfhrsZR/IMG-6201.jpg" 
            alt="Excellence Banner" 
            className="w-full h-full object-cover opacity-60 brightness-75 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-olive-900/60 via-transparent to-olive-900/80" />
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <span className="text-gold font-bold uppercase tracking-[0.4em] text-xs mb-4 block drop-shadow-md">Quality Control</span>
          <h1 className="text-6xl md:text-8xl font-serif text-white mb-8 drop-shadow-2xl">Excellence Standards</h1>
          <p className="max-w-3xl mx-auto text-white text-xl font-light leading-relaxed drop-shadow-lg">
            Our commitment to quality is validated by the world's most rigorous certification bodies and meticulous chemical analysis.
          </p>
        </div>
      </section>

      {/* Technical Specifications Block */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif text-olive-900 mb-4">Technical Specifications</h2>
            <div className="w-24 h-1 bg-gold mx-auto mb-6" />
            <p className="text-olive-500 uppercase tracking-widest text-xs font-bold">The 5 Pillars of BAYA Quality Grades</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            {[
              {
                title: '1/ Organic Extra Virgin',
                acidity: '< 0.5%',
                peroxide: '< 10 mEq O2/kg',
                sensory: 'Intense fruity, fresh grass, almond notes. 100% biological.',
                usage: 'Finishing oil, salads, gourmet dipping.',
                bg: 'bg-cream'
              },
              {
                title: '2/ Extra Virgin',
                acidity: '< 0.8%',
                peroxide: '< 15 mEq O2/kg',
                sensory: 'Balanced fruitiness, slight peppery finish.',
                usage: 'Daily seasoning, light sautéing, marinades.',
                bg: 'bg-white'
              },
              {
                title: '3/ Virgin',
                acidity: '< 2.0%',
                peroxide: '< 20 mEq O2/kg',
                sensory: 'Mild, buttery profile with soft finish.',
                usage: 'Cooking, roasting, baking, everyday use.',
                bg: 'bg-white'
              },
              {
                title: '4/ Pure',
                acidity: '< 1.0% (Refined)',
                peroxide: 'Ultra Low',
                sensory: 'Neutral and subtle, high heat stability.',
                usage: 'Sautéing, frying, delicate baking.',
                bg: 'bg-cream'
              },
              {
                title: '5/ Olive Pomace Oil',
                acidity: 'Neutralized',
                peroxide: 'High Stability',
                sensory: 'Neutral aroma, high heat resistance.',
                usage: 'Deep frying, industrial culinary production.',
                bg: 'bg-white'
              }
            ].map((spec, idx) => (
              <div key={idx} className={`${spec.bg} p-12 rounded-[3rem] border border-olive-100 luxury-shadow hover:translate-y-[-5px] transition-all duration-500`}>
                <div className="flex justify-between items-start mb-8">
                  <h3 className="text-3xl font-serif text-olive-900">{spec.title}</h3>
                  <div className="bg-gold/10 text-gold px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Grade A Quality</div>
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-olive-400 block mb-1">Acidity Level</span>
                      <span className="text-lg font-bold text-olive-800">{spec.acidity}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-olive-400 block mb-1">Sensory Notes</span>
                      <p className="text-sm text-olive-600 leading-relaxed">{spec.sensory}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-olive-400 block mb-1">Peroxide Value</span>
                      <span className="text-lg font-bold text-olive-800">{spec.peroxide}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-olive-400 block mb-1">Best Use</span>
                      <p className="text-sm text-olive-600 leading-relaxed">{spec.usage}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certification Logos */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif text-olive-900 mb-4 italic">Global Quality Seals</h2>
            <p className="text-olive-500 uppercase tracking-widest text-xs font-bold">Certified for Export Markets</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 items-center">
            {CERTIFICATIONS.map((logo, idx) => (
              <div 
                key={idx} 
                className="group p-8 border border-white flex items-center justify-center h-48 hover:border-gold transition-all duration-300 luxury-shadow bg-white rounded-3xl"
              >
                <img 
                  src={logo} 
                  alt={`Certification ${idx + 1}`} 
                  className="max-h-full max-w-full object-contain transition-all duration-500 transform group-hover:scale-110 brightness-110" 
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-olive-50 p-16 rounded-[4rem] shadow-xl border border-olive-100">
            <h2 className="text-4xl font-serif text-olive-900 mb-12 text-center">Our Control Process</h2>
            <div className="space-y-12">
              <div className="flex gap-8 group">
                <div className="w-16 h-16 rounded-2xl bg-white text-gold flex items-center justify-center flex-shrink-0 font-serif text-2xl shadow-md group-hover:bg-gold group-hover:text-white transition-all">01</div>
                <div>
                  <h4 className="text-2xl font-serif text-olive-900 mb-3">Hand Picking & Selection</h4>
                  <p className="text-olive-600 font-light leading-relaxed">Only healthy, damage-free olives are harvested. This manual selection ensures low acidity from the start.</p>
                </div>
              </div>
              <div className="flex gap-8 group">
                <div className="w-16 h-16 rounded-2xl bg-white text-gold flex items-center justify-center flex-shrink-0 font-serif text-2xl shadow-md group-hover:bg-gold group-hover:text-white transition-all">02</div>
                <div>
                  <h4 className="text-2xl font-serif text-olive-900 mb-3">State-of-the-Art Milling</h4>
                  <p className="text-olive-600 font-light leading-relaxed">Processing occurs at our Sfax facility using advanced centrifuges that maintain temperatures below 27°C (Cold Pressing).</p>
                </div>
              </div>
              <div className="flex gap-8 group">
                <div className="w-16 h-16 rounded-2xl bg-white text-gold flex items-center justify-center flex-shrink-0 font-serif text-2xl shadow-md group-hover:bg-gold group-hover:text-white transition-all">03</div>
                <div>
                  <h4 className="text-2xl font-serif text-olive-900 mb-3">Nitrogen Inerting</h4>
                  <p className="text-olive-600 font-light leading-relaxed">Once stored, our stainless steel tanks are topped with nitrogen to prevent contact with oxygen, preserving the flavor for months.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CertificationsPage;