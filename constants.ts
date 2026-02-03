import { Category, MediaItem } from './types';

export const LOGO_URL = 'https://i.postimg.cc/Yq8CjMWM/Logo-Baya-png.png';
export const SHOP_URL = 'https://bayashop.com';

export const HERO_IMAGES = [
  'https://i.postimg.cc/mDcPGPw1/Organic-Extra-Virgin-Olive-Oil-1L.png',
  'https://i.postimg.cc/SxqYzNy1/Extra-Virgin-Olive-Oil-1L.png',
  'https://i.postimg.cc/76C5y5Vf/Spray-Extra-Virgin-Olive-Oil.png'
];

export const CATEGORIES: Category[] = [
  {
    id: '1',
    slug: 'organic-extra-virgin',
    title: '1/ Organic Extra Virgin',
    description: 'Harvested from certified organic groves in Sfax, our biologic extra virgin olive oil represents the pinnacle of natural purity and environmental respect.',
    heroImage: 'https://i.postimg.cc/mDcPGPw1/Organic-Extra-Virgin-Olive-Oil-1L.png',
    products: [
      { 
        id: 'o1', 
        name: 'Organic Extra Virgin Olive Oil', 
        size: '1L', 
        image: 'https://i.postimg.cc/mDcPGPw1/Organic-Extra-Virgin-Olive-Oil-1L.png',
        description: 'Our flagship 1L organic format. Certified 100% biological excellence, offering a robust, grassy profile for the health-conscious connoisseur.'
      },
      { 
        id: 'o2', 
        name: 'Organic Extra Virgin Olive Oil', 
        size: '750ml', 
        image: 'https://i.postimg.cc/hGZXwL9q/Organic-Extra-Virgin-Olive-Oil-0-75L.png',
        description: 'An elegant 750ml glass presentation, perfect for gourmet table service and preserving intense aromatic complexity.'
      },
      { 
        id: 'o3', 
        name: 'Organic Extra Virgin Olive Oil', 
        size: '500ml', 
        image: 'https://i.postimg.cc/N0CKV6RR/Organic-Extra-Virgin-Olive-Oil-0-5L.png',
        description: 'Boutique 500ml glass format. Precision-bottled to maintain the peak nutritional value of our Sahli variety olives.'
      },
      { 
        id: 'o4', 
        name: 'Organic Extra Virgin Olive Oil', 
        size: '250ml', 
        image: 'https://i.postimg.cc/Xv1rhf98/Organic-Extra-Virgin-Olive-Oil-0-25L.png',
        description: 'The definitive tasting format. 250ml of liquid gold, ideal for luxury gifts or sampling the raw purity of Sfax.'
      },
    ]
  },
  {
    id: '2',
    slug: 'extra-virgin',
    title: '2/ Extra Virgin',
    description: 'Our flagship collection, offering a balanced profile of fruity, bitter, and spicy notes. Cold-pressed to preserve every health-giving nutrient.',
    heroImage: 'https://i.postimg.cc/SxqYzNy1/Extra-Virgin-Olive-Oil-1L.png',
    products: [
      { 
        id: 'ev1', 
        name: 'Extra Virgin Metallic Tin', 
        size: '3L', 
        image: 'https://i.postimg.cc/XY8GKSqY/Extra-Virgin-Olive-Oil-metallic-3-L.png',
        description: 'Professional 3L Metallic tin. Provides absolute protection from UV light, ensuring professional-grade freshness and flavor longevity.'
      },
      { 
        id: 'ev2', 
        name: 'Extra Virgin Metallic Collection', 
        size: 'Assorted', 
        image: 'https://i.postimg.cc/kgc6N3GG/Extra-Virgin-Olive-Oil-metallic-collection.png',
        description: 'A curated showcase of our artisan metallic designs, combining heritage aesthetics with modern food-grade preservation.'
      },
      { 
        id: 'ev3', 
        name: 'Extra Virgin Glass', 
        size: '1L', 
        image: 'https://i.postimg.cc/SxqYzNy1/Extra-Virgin-Olive-Oil-1L.png',
        description: 'The standard of excellence. 1L high-clarity glass bottle highlighting the golden brilliance of our premium cold extraction.'
      },
      { 
        id: 'ev4', 
        name: 'Extra Virgin Glass', 
        size: '750ml', 
        image: 'https://i.postimg.cc/qv06CMkG/Extra-Virgin-Olive-Oil-0-75L.png',
        description: 'Sophisticated 750ml format. Perfectly balanced for the contemporary kitchen, delivering consistent Mediterranean character.'
      },
      { 
        id: 'ev5', 
        name: 'Extra Virgin Glass', 
        size: '500ml', 
        image: 'https://i.postimg.cc/XY3By7VG/Extra-Virgin-Olive-Oil-0-5L.png',
        description: 'Practical 500ml glass bottle. Ideal for maintaining freshness through frequent use in gourmet preparations.'
      },
      { 
        id: 'ev6', 
        name: 'Extra Virgin Glass', 
        size: '250ml', 
        image: 'https://i.postimg.cc/XY3By7VF/Extra-Virgin-Olive-Oil-0-25L.png',
        description: 'Precision 250ml selection. The perfect finishing touch for delicate salads and artisanal breads.'
      },
      { 
        id: 'ev7', 
        name: 'Spray Extra Virgin Olive Oil', 
        size: '200ml', 
        image: 'https://i.postimg.cc/76C5y5Vf/Spray-Extra-Virgin-Olive-Oil.png',
        description: 'Innovative 200ml spray format. Controlled application for healthy roasting and seasoning with zero waste.'
      },
    ]
  },
  {
    id: '3',
    slug: 'virgin',
    title: '3/ Virgin',
    description: 'A versatile oil ideal for daily cooking and high-temperature preparations, while still carrying the authentic Mediterranean soul.',
    heroImage: 'https://i.postimg.cc/Hsb7x7C8/Virgin-Olive-Oil-metallic-4-L.png',
    products: [
      { 
        id: 'v1', 
        name: 'Virgin Metallic Tin', 
        size: '4L', 
        image: 'https://i.postimg.cc/Hsb7x7C8/Virgin-Olive-Oil-metallic-4-L.png',
        description: 'Heavy-duty 4L Metallic tin. Designed for professional kitchens requiring volume without compromising authentic character.'
      },
      { 
        id: 'v2', 
        name: 'Virgin Metallic Tin', 
        size: '2L', 
        image: 'https://i.postimg.cc/Dy1bZbKs/Virgin-Olive-Oil-metallic-2-L.png',
        description: 'Compact 2L Metallic format. Offers a robust, light-protected storage solution for household daily cooking.'
      },
      { 
        id: 'v3', 
        name: 'Virgin Glass', 
        size: '1L', 
        image: 'https://i.postimg.cc/2jsZr7gr/Virgin-Olive-Oil-Glass-1-L.png',
        description: 'Standard 1L glass bottle. A stable and reliable companion for all your Mediterranean sautéing and roasting needs.'
      },
      { 
        id: 'v4', 
        name: 'Virgin Glass', 
        size: '750ml', 
        image: 'https://i.postimg.cc/y6MZsy2z/Virgin-Olive-Oil-Glass-0-75-L.png',
        description: 'Versatile 750ml format. Provides the authentic soul of Sfaxian olives with a soft, buttery profile.'
      },
      { 
        id: 'v5', 
        name: 'Virgin Glass', 
        size: '500ml', 
        image: 'https://i.postimg.cc/vBpc8GqD/Virgin-Olive-Oil-Glass-0-5-L.png',
        description: 'Handy 500ml glass selection. Perfect for smaller households looking for consistent high-heat stability.'
      },
      { 
        id: 'v6', 
        name: 'Virgin Glass', 
        size: '250ml', 
        image: 'https://i.postimg.cc/WpBkTwC9/Virgin-Olive-Oil-Glass-0-25-L.png',
        description: 'Boutique 250ml glass format. A delicate entry into the world of authentic Tunisian Virgin olive oils.'
      },
    ]
  },
  {
    id: '4',
    slug: 'pure',
    title: '4/ Pure',
    description: 'A refined blend offering a subtle flavor profile and high heat stability, perfect for delicate baking and gourmet frying.',
    heroImage: 'https://i.postimg.cc/qv06CMkG/Extra-Virgin-Olive-Oil-0-75L.png',
    products: [
      { 
        id: 'pu1', 
        name: 'Pure Olive Oil Selection', 
        size: '1L', 
        image: 'https://i.postimg.cc/qv06CMkG/Extra-Virgin-Olive-Oil-0-75L.png',
        description: 'Refined for absolute stability. Its neutral character makes it the perfect choice for baking and light industrial frying.'
      },
    ]
  },
  {
    id: '5',
    slug: 'pomace',
    title: '5/ Olive Pomace Oil',
    description: 'Economical and robust, our pomace olive oil is refined for high-performance frying and industrial culinary use.',
    heroImage: 'https://i.postimg.cc/rF5tmtLS/Collection-Olive-Pomace-Oil.png',
    products: [
      { 
        id: 'p1', 
        name: 'Olive Pomace Collection', 
        size: 'Assorted', 
        image: 'https://i.postimg.cc/rF5tmtLS/Collection-Olive-Pomace-Oil.png',
        description: 'A comprehensive display of our industrial and retail pomace range, optimized for high-performance frying.'
      },
      { 
        id: 'p2', 
        name: 'Pomace Glass', 
        size: '1L', 
        image: 'https://i.postimg.cc/T39LjM1d/Olive-POMACE-Oil-Glass-1L.png',
        description: 'Classic 1L glass format for pomace. Offers extreme heat resistance for consistent, golden-crisp results.'
      },
      { 
        id: 'p3', 
        name: 'Pomace Metallic', 
        size: '3L & 800ml', 
        image: 'https://i.postimg.cc/s2gBw6GV/Olive-POMACE-Oil-Metallic.png',
        description: 'Rugged metallic formats (3L/800ml) for demanding professional environments requiring high-heat durability.'
      },
      { 
        id: 'p4', 
        name: 'Pomace Metallic Mini', 
        size: '400ml & 175ml', 
        image: 'https://i.postimg.cc/Bv7jyT2p/Olive-POMACE-Oil-Metallic-400-ml-and-175-ml.png',
        description: 'Specialty mini metallic formats. Ideal for specific industrial applications or niche retail displays.'
      },
      { 
        id: 'p5', 
        name: 'Pomace Plastic Collection', 
        size: 'Various', 
        image: 'https://i.postimg.cc/yY0SdSzR/Olive-Pomace-Oil-plastic-Collection.png',
        description: 'Our robust plastic format collection. Designed for large-scale export logistics and industrial catering.'
      },
      { 
        id: 'p6', 
        name: 'Pomace Glass', 
        size: '500ml', 
        image: 'https://i.postimg.cc/wBjt0fRD/Olive-POMCE-Oil-500-ml.png',
        description: 'Standard 500ml glass bottle for pomace oil. Efficient and light for everyday frying needs.'
      },
      { 
        id: 'p7', 
        name: 'Pomace Glass', 
        size: '750ml', 
        image: 'https://i.postimg.cc/1z78TGD0/Olive-POMCE-Oil-750-ml.png',
        description: 'Versatile 750ml glass format. Ensures maximum stability and economy for professional-quality deep frying.'
      },
    ]
  }
];

export const CERTIFICATIONS = [
  'https://i.postimg.cc/L61CFpjX/brc-food-1.png',
  'https://i.postimg.cc/gkZSbW3n/Certificate-olive-oil-bio-organic-1.png',
  'https://i.postimg.cc/tCxSGjFJ/Certificate-olive-oil-bio-organic-2.png',
  'https://i.postimg.cc/VLCGP8XN/ecocert-logo-png-seeklogo-45467.png',
  'https://i.postimg.cc/5NC7WV8X/ifc-food-img-(1).png',
  'https://i.postimg.cc/kXb1PmW6/Organic-Seal-small-copie.png',
  'https://i.postimg.cc/ZKd7zS69/Sans-titre.png',
  'https://i.postimg.cc/L61CFpjg/Star-K-logo.png',
  'https://i.postimg.cc/bwf6zBRz/Whats-App-Image-2024-03-01-at-16-25-20.jpg',
  'https://i.postimg.cc/4xR8JS1x/Whats-App-Image-2024-03-01-at-16-46-00.jpg',
  'https://i.postimg.cc/QdZ6Xyqx/Whats-App-Image-2024-03-02-at-10-02-09.jpg'
];

export const GALLERY_PHOTOS = [
  'https://images.unsplash.com/photo-1474440692490-2e83af13ba41?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1543168256-418811576931?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1516684732162-798a0062be99?q=80&w=1974&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1505935428862-770b6f24f629?q=80&w=2067&auto=format&fit=crop'
];

export const GALLERY_VIDEOS = [
  'https://streamable.com/e/0sz4yi',
  'https://streamable.com/e/6h442v',
  'https://streamable.com/e/ladknb',
  'https://streamable.com/e/r9g54f',
  'https://streamable.com/e/qnuhjw',
  'https://streamable.com/e/sx1g26',
  'https://streamable.com/e/wer4ed'
];

export const LEGACY_IMAGE = 'https://i.postimg.cc/2jFNRnY7/image.png';