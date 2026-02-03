import React from 'react';
import { CATEGORIES } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-white">
      <header className="py-40 bg-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 rounded-bl-full" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <span className="text-gold uppercase tracking-[0.5em] text-xs font-bold mb-6 block">Professional Partners</span>
          <h1 className="text-6xl md:text-8xl font-serif text-olive-900 mb-10 leading-none">Global Distribution</h1>
          <p className="max-w-2xl mx-auto text-olive-800 text-xl font-light leading-relaxed">
            Our export department handles full logistics, quality certification documentation, and private labeling for international markets.
          </p>
        </div>
      </header>

      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-24">
            {/* Contact Info */}
            <div className="space-y-16">
              <div>
                <h3 className="text-olive-900 font-serif text-4xl mb-10">Agroliva HQ</h3>
                <div className="space-y-8">
                  <div className="flex items-start space-x-6">
                    <div className="w-14 h-14 bg-olive-100 rounded-full flex items-center justify-center flex-shrink-0 text-gold shadow-sm">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                    <div>
                      <h5 className="font-bold text-olive-900 uppercase tracking-widest text-xs mb-2">Location</h5>
                      <p className="text-olive-800 text-lg">Route de Gabès Km 3.5, Sfax 3000, Tunisia</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-6">
                    <div className="w-14 h-14 bg-olive-100 rounded-full flex items-center justify-center flex-shrink-0 text-gold shadow-sm">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <div>
                      <h5 className="font-bold text-olive-900 uppercase tracking-widest text-xs mb-2">Export Email</h5>
                      <p className="text-olive-800 text-lg">export@agroliva-baya.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-olive-900 p-12 text-white rounded-[3rem] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/20 rounded-bl-full" />
                <h4 className="text-2xl font-serif text-gold mb-6">Logistics Support</h4>
                <ul className="space-y-4">
                  {[
                    'Full Container Load (FCL) & LCL options',
                    'In-house Quality Certificates (ISO, BRC)',
                    'Customizable Private Labeling',
                    'Flexible payment terms for regular partners'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-3 text-sm font-medium">
                      <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-8">
                 <img src={CATEGORIES[1].products[0].image} alt="Export" className="w-full h-64 object-contain bg-cream rounded-3xl p-6 shadow-sm border border-olive-100" />
                 <img src={CATEGORIES[1].products[1].image} alt="Retail" className="w-full h-64 object-contain bg-cream rounded-3xl p-6 shadow-sm border border-olive-100" />
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="bg-white p-12 lg:p-20 rounded-[4rem] shadow-2xl border border-olive-200">
              <div className="mb-12">
                <h3 className="text-olive-900 font-serif text-4xl mb-4">Export Dossier</h3>
                <p className="text-olive-700 font-light">Detailed B2B inquiry for international wholesale and retail distribution.</p>
              </div>
              <form className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest font-black text-olive-700">Representative Name</label>
                    <input type="text" className="w-full bg-olive-50 border border-olive-200 px-6 py-4 rounded-2xl focus:ring-2 focus:ring-gold transition-all text-olive-900 placeholder:text-olive-300" placeholder="John Miller" required />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest font-black text-olive-700">Company Legal Entity</label>
                    <input type="text" className="w-full bg-olive-50 border border-olive-200 px-6 py-4 rounded-2xl focus:ring-2 focus:ring-gold transition-all text-olive-900 placeholder:text-olive-300" placeholder="Global Foods Group Ltd" required />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                   <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest font-black text-olive-700">Business Email</label>
                    <input type="email" className="w-full bg-olive-50 border border-olive-200 px-6 py-4 rounded-2xl focus:ring-2 focus:ring-gold transition-all text-olive-900 placeholder:text-olive-300" placeholder="john@globalfoods.com" required />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest font-black text-olive-700">Target Market</label>
                    <input type="text" className="w-full bg-olive-50 border border-olive-200 px-6 py-4 rounded-2xl focus:ring-2 focus:ring-gold transition-all text-olive-900 placeholder:text-olive-300" placeholder="e.g. United Kingdom" required />
                  </div>
                </div>

                <div className="space-y-6">
                  <label className="text-[10px] uppercase tracking-widest font-black text-olive-700">Product Selection & Estimated Retail Quantity (B2B)</label>
                  <div className="space-y-4">
                    {[
                      { type: '1/ Organic Extra Virgin (Premium)', formats: 'Glass (250ml - 1L)' },
                      { type: '2/ Extra Virgin', formats: 'Glass & Metallic (250ml - 5L)' },
                      { type: '3/ Virgin', formats: 'Bulk & Retail PET' },
                      { type: '4/ Pure Selection', formats: 'Retail & Industrial' },
                      { type: '5/ Olive Pomace Oil', formats: 'Industrial PET (1L - 18L)' }
                    ].map((item, idx) => (
                      <div key={idx} className="bg-olive-50 p-6 rounded-2xl border border-olive-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center space-x-4">
                          <input type="checkbox" className="w-5 h-5 rounded text-gold focus:ring-gold border-olive-300" />
                          <div>
                            <span className="text-sm font-bold text-olive-900 block">{item.type}</span>
                            <span className="text-[10px] text-olive-600 uppercase tracking-tighter">{item.formats}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-[10px] font-bold text-olive-500 uppercase">Quantity:</span>
                          <select className="bg-white border border-olive-200 px-4 py-2 rounded-xl text-xs font-bold text-olive-800 focus:ring-2 focus:ring-gold">
                            <option>N/A</option>
                            <option>1 Pallet (Mixed)</option>
                            <option>1-5 Pallets</option>
                            <option>10+ Pallets</option>
                            <option>Full Container (FCL)</option>
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-widest font-black text-olive-700">Preferred Unit Sizes</label>
                  <div className="grid grid-cols-5 gap-2">
                    {['250ml', '500ml', '750ml', '1L', '2L', '3L', '4L', '5L', '10L', '18L'].map(size => (
                      <label key={size} className="flex flex-col items-center justify-center bg-olive-50 py-3 rounded-lg border border-olive-200 hover:border-gold cursor-pointer transition-all has-[:checked]:bg-gold/10 has-[:checked]:border-gold">
                        <input type="checkbox" className="hidden" />
                        <span className="text-[10px] font-bold text-olive-900">{size}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest font-black text-olive-700">Incoterms</label>
                    <select className="w-full bg-olive-50 border border-olive-200 px-6 py-4 rounded-2xl focus:ring-2 focus:ring-gold transition-all appearance-none text-olive-900">
                      <option>FOB (Free On Board)</option>
                      <option>CIF (Cost, Insurance, Freight)</option>
                      <option>EXW (Ex Works)</option>
                      <option>DDP (Delivered Duty Paid)</option>
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest font-black text-olive-700">Private Labeling Required?</label>
                    <select className="w-full bg-olive-50 border border-olive-200 px-6 py-4 rounded-2xl focus:ring-2 focus:ring-gold transition-all appearance-none text-olive-900">
                      <option>No - BAYA Branding</option>
                      <option>Yes - OEM / Private Label</option>
                      <option>Interested in Co-Branding</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-widest font-black text-olive-700">Logistics & Compliance Notes</label>
                  <textarea rows={4} className="w-full bg-olive-50 border border-olive-200 px-6 py-4 rounded-2xl focus:ring-2 focus:ring-gold transition-all text-olive-900 placeholder:text-olive-300" placeholder="Specify any required local certifications, palletizing requirements, or specific port of entry."></textarea>
                </div>

                <button className="w-full bg-olive-800 text-white font-bold py-6 rounded-2xl uppercase tracking-[0.2em] hover:bg-gold transition-all shadow-2xl transform hover:-translate-y-1">
                  Transmit Export Dossier
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;