
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SHOP_URL } from '../constants';

interface Recipe {
  title: string;
  category: string;
  product: string;
  image: string;
  time: string;
  ingredients: string[];
  instructions: string[];
  longDesc: string;
}

const Recipes: React.FC = () => {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const recipes: Recipe[] = [
    {
      title: "Lemon Olive Oil Pasta (Aglio e Olio)",
      category: "Main Course",
      product: "1/ Organic Extra Virgin",
      image: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=1994&auto=format&fit=crop",
      time: "20 min",
      longDesc: "A minimalist masterpiece that relies entirely on the quality of your oil. This dish highlights the peppery and grassy notes of BAYA Organic Extra Virgin.",
      ingredients: [
        "400g Spaghetti",
        "1/2 cup BAYA Organic Extra Virgin Olive Oil",
        "6 Garlic cloves, thinly sliced",
        "1/2 tsp Red pepper flakes",
        "1 Lemon (juice and zest)",
        "Fresh flat-leaf parsley",
        "Sea salt and black pepper"
      ],
      instructions: [
        "Boil spaghetti in a large pot of salted water until al dente.",
        "While pasta cooks, heat BAYA Organic Olive Oil in a large skillet over medium-low heat.",
        "Add garlic and red pepper flakes. Cook until garlic is golden and fragrant, but not burnt (about 3-5 mins).",
        "Reserve 1/2 cup of pasta water, then drain spaghetti.",
        "Add spaghetti, reserved water, lemon juice, and zest to the skillet. Toss vigorously to emulsify the oil into a silky sauce.",
        "Finish with fresh parsley and a final raw drizzle of BAYA Organic oil for maximum flavor."
      ]
    },
    {
      title: "Mediterranean Roasted Sea Bass",
      category: "Main Course",
      product: "2/ Extra Virgin",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=2070&auto=format&fit=crop",
      time: "45 min",
      longDesc: "The balanced profile of our flagship Extra Virgin Olive Oil is perfect for locking in the delicate flavors of fresh Mediterranean sea bass.",
      ingredients: [
        "2 Whole Sea Bass, cleaned",
        "4 tbsp BAYA Extra Virgin Olive Oil",
        "2 Lemons, sliced",
        "Fresh Thyme and Rosemary springs",
        "3 Garlic cloves, smashed",
        "Salt and cracked pepper"
      ],
      instructions: [
        "Preheat oven to 200°C (400°F).",
        "Pat the fish dry and make three shallow diagonal cuts on each side.",
        "Rub the fish inside and out with BAYA Extra Virgin Olive Oil.",
        "Stuff the cavity with lemon slices, garlic, and herbs.",
        "Place on a baking sheet and roast for 15-20 minutes until the flesh flakes easily.",
        "The high-quality BAYA oil prevents sticking while enhancing the skin's crispness."
      ]
    },
    {
      title: "Tunisian Orange & Olive Oil Cake",
      category: "Dessert",
      product: "4/ Pure",
      image: "https://i.pinimg.com/1200x/cb/34/d5/cb34d50f8c9cb5e39b5e10a92b25f810.jpg",
      time: "1 hr 10 min",
      longDesc: "Using BAYA Pure Olive Oil results in an incredibly moist crumb without the overpowering 'olive' taste often found in heavy cakes.",
      ingredients: [
        "2 cups All-purpose flour",
        "1 1/4 cups Cane sugar",
        "3/4 cup BAYA Pure Olive Oil",
        "3 Large eggs",
        "1/2 cup Fresh orange juice",
        "2 tbsp Orange zest",
        "1 tsp Baking powder",
        "1/2 tsp Sea salt"
      ],
      instructions: [
        "Preheat oven to 175°C (350°F) and grease a 9-inch round pan.",
        "Whisk eggs and sugar until pale and fluffy.",
        "Slowly stream in the BAYA Pure Olive Oil while whisking to create a smooth emulsion.",
        "Mix in orange juice and zest.",
        "Sift in dry ingredients and fold gently until just combined.",
        "Bake for 45-50 minutes. The BAYA Pure oil ensures a velvety texture and long-lasting moisture."
      ]
    },
    {
      title: "Gourmet Roasted Root Vegetables",
      category: "Side Dish",
      product: "3/ Virgin",
      image: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?q=80&w=2028&auto=format&fit=crop",
      time: "40 min",
      longDesc: "The high stability and mild flavor of our Virgin grade makes it perfect for roasting seasonal vegetables at high temperatures.",
      ingredients: [
        "Assorted root vegetables (Carrots, Parsnips, Beets)",
        "3 tbsp BAYA Virgin Olive Oil",
        "Fresh Rosemary",
        "Coarse Sea Salt",
        "Honey for drizzling"
      ],
      instructions: [
        "Toss cut vegetables with BAYA Virgin Olive Oil and salt.",
        "Roast at 210°C until tender and caramelized.",
        "Finish with a drizzle of honey and fresh rosemary."
      ]
    }
  ];

  return (
    <div className="pt-24 pb-20 bg-white min-h-screen">
      <header className="py-40 bg-cream text-center overflow-hidden relative border-b border-olive-100">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="container mx-auto px-6 relative z-10">
          <span className="text-gold font-bold uppercase tracking-[0.5em] text-xs mb-6 block">Culinary Arts</span>
          <h1 className="text-6xl md:text-8xl font-serif text-olive-900 mb-8 leading-tight">BAYA Kitchen</h1>
          <p className="max-w-2xl mx-auto text-olive-700 text-xl font-light">
            Elevating everyday gastronomy with the heart of Sfax. Explore professional recipes designed exclusively for our 5 premium grades of oil.
          </p>
        </div>
      </header>

      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {recipes.map((recipe, idx) => (
              <div key={idx} className="group bg-white rounded-[3rem] overflow-hidden luxury-shadow border border-olive-50 flex flex-col md:flex-row h-full">
                <div className="md:w-1/2 overflow-hidden h-80 md:h-auto">
                  <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                </div>
                <div className="md:w-1/2 p-10 flex flex-col justify-center">
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gold">{recipe.category}</span>
                    <span className="text-[10px] text-olive-400 font-bold">{recipe.time}</span>
                  </div>
                  <h3 className="text-2xl font-serif text-olive-900 mb-4">{recipe.title}</h3>
                  <div className="inline-block bg-olive-50 px-3 py-1 rounded-full mb-6">
                    <p className="text-[10px] text-olive-600 uppercase tracking-tighter font-bold">Grade: {recipe.product}</p>
                  </div>
                  
                  <p className="text-sm text-olive-700 line-clamp-2 mb-8 font-light italic">
                    {recipe.longDesc}
                  </p>

                  <button 
                    onClick={() => setSelectedRecipe(recipe)}
                    className="text-sm font-bold text-gold uppercase tracking-widest border-b border-gold pb-1 w-max hover:text-olive-900 hover:border-olive-900 transition-colors"
                  >
                    View Full Directions
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recipe Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-olive-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[3rem] shadow-2xl relative">
            <button 
              onClick={() => setSelectedRecipe(null)}
              className="absolute top-8 right-8 z-10 p-4 bg-olive-50 hover:bg-gold hover:text-white rounded-full transition-all text-olive-900"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            <div className="grid lg:grid-cols-2">
              <div className="h-96 lg:h-auto">
                <img src={selectedRecipe.image} alt={selectedRecipe.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-12 lg:p-20">
                <span className="text-gold font-bold uppercase tracking-widest text-xs mb-4 block">{selectedRecipe.category}</span>
                <h2 className="text-4xl md:text-5xl font-serif text-olive-900 mb-8">{selectedRecipe.title}</h2>
                <div className="flex gap-8 mb-12">
                   <div>
                     <p className="text-[10px] uppercase font-bold text-olive-400 mb-1">Cook Time</p>
                     <p className="text-lg font-bold text-olive-800">{selectedRecipe.time}</p>
                   </div>
                   <div>
                     <p className="text-[10px] uppercase font-bold text-olive-400 mb-1">Recommended Oil</p>
                     <p className="text-lg font-bold text-gold">{selectedRecipe.product}</p>
                   </div>
                </div>

                <div className="space-y-12">
                   <div>
                     <h4 className="text-xl font-serif text-olive-900 mb-6 border-b border-olive-100 pb-2">Ingredients</h4>
                     <ul className="space-y-3">
                       {selectedRecipe.ingredients.map((ing, i) => (
                         <li key={i} className="flex items-center gap-4 text-olive-700 font-light">
                           <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                           {ing}
                         </li>
                       ))}
                     </ul>
                   </div>
                   <div>
                     <h4 className="text-xl font-serif text-olive-900 mb-6 border-b border-olive-100 pb-2">Instructions</h4>
                     <div className="space-y-6">
                        {selectedRecipe.instructions.map((step, i) => (
                          <div key={i} className="flex gap-6">
                            <span className="text-gold font-serif text-2xl">0{i+1}</span>
                            <p className="text-olive-700 leading-relaxed font-light">{step}</p>
                          </div>
                        ))}
                     </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dual Shop & Inquiry CTA Section */}
      <section className="py-24 bg-olive-50 border-t border-olive-100">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif text-olive-900 mb-8">Bring the Flavor Home</h2>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
            <a 
              href={SHOP_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full sm:w-auto px-16 py-5 bg-gold text-white font-black uppercase tracking-[0.2em] text-xs hover:bg-olive-900 transition-all shadow-2xl rounded-sm"
            >
              Order from BAYA Market
            </a>
            <Link 
              to="/contact" 
              className="w-full sm:w-auto px-16 py-5 border-2 border-olive-900 text-olive-900 font-black uppercase tracking-[0.2em] text-xs hover:bg-olive-900 hover:text-white transition-all rounded-sm"
            >
              Request Trade Samples
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Recipes;
