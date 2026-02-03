export interface Product {
  id: string;
  name: string;
  image: string;
  description: string;
  size?: string;
}

export interface Category {
  id: string;
  slug: string;
  title: string;
  description: string;
  heroImage: string;
  products: Product[];
}

export interface MediaItem {
  type: 'image' | 'video';
  url: string;
  thumbnail?: string;
}