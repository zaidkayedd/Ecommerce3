export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  stock: number;
  featured: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Minimalist Watch',
    price: 299.99,
    description: 'A sleek and elegant timepiece featuring a premium leather strap and stainless steel case. Perfect for any occasion.',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop',
    stock: 15,
    featured: true,
  },
  {
    id: '2',
    name: 'Premium Leather Bag',
    price: 449.99,
    description: 'Handcrafted genuine leather bag with spacious compartments and elegant hardware. Ideal for both work and travel.',
    category: 'Bags',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=800&fit=crop',
    stock: 8,
    featured: true,
  },
  {
    id: '3',
    name: 'Designer Sunglasses',
    price: 199.99,
    description: 'UV-protected sunglasses with polarized lenses and a modern frame design. Combining style with functionality.',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop',
    stock: 25,
    featured: true,
  },
  {
    id: '4',
    name: 'Classic Scented Candle',
    price: 49.99,
    description: 'Hand-poured soy wax candle with natural essential oils. Provides up to 60 hours of burn time.',
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1602607664900-8d918e697075?w=800&h=800&fit=crop',
    stock: 50,
    featured: false,
  },
  {
    id: '5',
    name: 'Artisan Coffee Maker',
    price: 189.99,
    description: 'Premium pour-over coffee maker with temperature control and timer. Perfect for coffee enthusiasts.',
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&h=800&fit=crop',
    stock: 12,
    featured: true,
  },
  {
    id: '6',
    name: 'Silk Scarf Collection',
    price: 129.99,
    description: 'Luxurious 100% silk scarf with hand-rolled edges. Available in various patterns and colors.',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&h=800&fit=crop',
    stock: 30,
    featured: false,
  },
  {
    id: '7',
    name: 'Wireless Earbuds Pro',
    price: 249.99,
    description: 'High-quality wireless earbuds with active noise cancellation and premium sound quality.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&h=800&fit=crop',
    stock: 20,
    featured: true,
  },
  {
    id: '8',
    name: 'Luxury Pen Set',
    price: 159.99,
    description: 'Elegant ballpoint and fountain pen set in a premium presentation case. Perfect for professionals.',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=800&h=800&fit=crop',
    stock: 18,
    featured: false,
  },
];

export const getFeaturedProducts = () => products.filter(p => p.featured);

export const getProductsByCategory = (category: string) =>
  products.filter(p => p.category.toLowerCase() === category.toLowerCase());

export const getProductById = (id: string) => products.find(p => p.id === id);
