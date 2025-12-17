// lib/products.js
export const products = [
  {
    id: 1,
    name: "Teff (ጤፍ)",
    price: 32,
    originalPrice: null,
    image: "https://www.tasteatlas.com/images/ingredients/0c7853a3357c48f988fecea6da03ddaa.jpg?w=400&h=400&fit=crop",
    category: "grains",
    rating: 4.9,
    reviews: 156,
    badge: "Fresh",
    unit: "1kg"
  },
  {
    id: 2,
    name: "Coffee Bean (ቡና)",
    price: 1300,
    originalPrice: null,
    image: "https://assets.bonappetit.com/photos/5c366551f212512d0e6cefd0/16:9/w_1280,c_limit/Basically-Coffee-0219-03.jpg?w=400&h=400&fit=crop",
    category: "beans",
    rating: 4.8,
    reviews: 324,
    badge: "Premium",
    unit: "1kg"
  },
  {
    id: 3,
    name: "Sesame (ሰሊጥ)",
    price: 1500,
    originalPrice: null,
    image: "https://sc02.alicdn.com/kf/H21384dc23f5d43efa63c37e98f7e5739K.png?w=400&h=400&fit=crop",
    category: "seeds",
    rating: 4.7,
    reviews: 89,
    badge: "Organic",
    unit: "1kg"
  },
  {
    id: 4,
    name: "Corn (በቆሎ)",
    price: 600,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&h=400&fit=crop",
    category: "grains",
    rating: 4.6,
    reviews: 203,
    badge: "Fresh",
    unit: "10kg"
  },
  {
    id: 5,
    name: "Red Lentils (ምስር)",
    price: 120,
    originalPrice: null,
    image: "https://www.finedininglovers.com/sites/default/files/styles/1_1_768x768/public/2025-01/red%20lentils.jpg.webp?itok=JEuAb8Dt?w=400&h=400&fit=crop",
    category: "legumes",
    rating: 4.8,
    reviews: 145,
    badge: "Popular",
    unit: "1kg"
  },
  {
    id: 6,
    name: "Chickpeas (ሽምብራ)",
    price: 150,
    originalPrice: null,
    image: "https://ethiopiaexport.net/wp-content/uploads/2023/09/Ethiopian-Shewa-Desi-Chickpeas.jpg?w=400&h=400&fit=crop",
    category: "legumes",
    rating: 4.7,
    reviews: 98,
    badge: "Organic",
    unit: "1kg"
  }
];

export const categories = [
  { id: 'all', name: 'All Products' },
  { id: 'grains', name: 'Grains' },
  { id: 'legumes', name: 'Legumes' },
  { id: 'seeds', name: 'Seeds' },
  { id: 'beans', name: 'Beans' }
];