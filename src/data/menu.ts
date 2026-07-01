import { MenuItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS
  {
    id: 'starter-1',
    name: 'Heirloom Tomato & Burrata Caprese',
    description: 'Fresh artisanal burrata cheese served over sliced vine-ripe heirloom tomatoes, hand-torn basil leaves, cold-pressed olive oil, and an 18-year barrel-aged balsamic reduction.',
    price: 18.00,
    category: 'starters',
    image: '/src/assets/images/gourmet_appetizer_1782932830388.jpg',
    tags: ['Gluten-Free', 'Chef Special', 'Local'],
    rating: 4.9,
    isPopular: true
  },
  {
    id: 'starter-2',
    name: 'Truffle & Herb Crispy Polenta Fries',
    description: 'Crisp rosemary-infused polenta sticks fried golden, drizzled with white truffle oil, and served with a roasted garlic aioli dip.',
    price: 14.50,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    tags: ['Gluten-Free', 'Vegetarian'],
    rating: 4.7
  },
  {
    id: 'starter-3',
    name: 'Smoked Salmon Carpaccio',
    description: 'Wafer-thin slices of cold-smoked sockeye salmon topped with pickled caper berries, red onion curls, microgreens, and a citrus-herb vinaigrette.',
    price: 19.00,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    tags: ['Gluten-Free', 'Fresh'],
    rating: 4.8
  },

  // MAINS
  {
    id: 'main-1',
    name: 'Herb-Crusted Beef Tenderloin Medallions',
    description: 'Perfectly seared center-cut beef tenderloin medallions coated in a fresh herb crust, finished with a rich red wine reduction, served with roasted baby potatoes and asparagus spears.',
    price: 42.00,
    category: 'mains',
    image: '/src/assets/images/signature_main_1782932842013.jpg',
    tags: ['Gluten-Free', 'Chef Special'],
    rating: 5.0,
    isPopular: true
  },
  {
    id: 'main-2',
    name: 'Wild Mushroom & Truffle Risotto',
    description: 'Creamy Arborio rice slowly simmered with a blend of wild chanterelle, shiitake, and oyster mushrooms, enriched with parmigiano-reggiano and black truffle shaving.',
    price: 29.50,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    tags: ['Vegetarian', 'Popular'],
    rating: 4.8,
    isPopular: true
  },
  {
    id: 'main-3',
    name: 'Pan-Seared Pacific Halibut',
    description: 'Fresh line-caught halibut fillet seared golden, served over a bed of warm quinoa salad, roasted cherry tomatoes, saffron butter emulsion, and micro leeks.',
    price: 36.00,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    tags: ['Gluten-Free', 'Fresh'],
    rating: 4.7
  },

  // DESSERTS
  {
    id: 'dessert-1',
    name: 'Molten Chocolate Lava Cake',
    description: 'Decadent warm dark chocolate cake with a velvety liquid center, accompanied by a scoop of vanilla bean ice cream, fresh raspberries, and a mint leaf garnish.',
    price: 12.00,
    category: 'desserts',
    image: '/src/assets/images/artisanal_dessert_1782932856535.jpg',
    tags: ['Popular', 'Sweet'],
    rating: 4.9,
    isPopular: true
  },
  {
    id: 'dessert-2',
    name: 'Madagascar Vanilla Crème Brûlée',
    description: 'Traditional creamy rich custard infused with real Madagascar vanilla beans, topped with a crisp, hand-torched caramelized sugar crust and fresh berries.',
    price: 11.00,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    tags: ['Gluten-Free', 'Vegetarian'],
    rating: 4.8
  },

  // DRINKS
  {
    id: 'drink-1',
    name: 'Smoked Rosemary Old Fashioned',
    description: 'Premium rye bourbon, aromatic bitters, a splash of maple syrup, stirred with ice and smoked table-side with fresh charred rosemary sprigs.',
    price: 16.00,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    tags: ['Artisanal', 'Alcoholic'],
    rating: 4.9,
    isPopular: true
  },
  {
    id: 'drink-2',
    name: 'Basil Cucumber Cooler',
    description: 'Freshly muddled English cucumbers, hand-torn sweet basil, freshly squeezed lime juice, organic agave, topped with sparkling water. Refreshing and alcohol-free.',
    price: 9.50,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    tags: ['Mocktail', 'Vegan', 'Fresh'],
    rating: 4.6
  },
  {
    id: 'drink-3',
    name: 'Hibiscus Rose Infused Iced Tea',
    description: 'Cold-brewed organic crimson hibiscus flowers, delicate rose petals, and citrus lemon slices, lightly sweetened with wildflower honey.',
    price: 7.50,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    tags: ['Mocktail', 'Organic'],
    rating: 4.8
  },

  // PANTRY & MERCH ("Other Stuffs")
  {
    id: 'pantry-1',
    name: "Chef's Reserve Olive Oil (Infused)",
    description: 'An premium bottle of cold-pressed, extra virgin olive oil infused with hand-selected rosemary sprigs, garlic bulbs, and pink peppercorns. Perfect for dressing, dipping, and gourmet gifts.',
    price: 24.00,
    category: 'pantry',
    image: '/src/assets/images/gourmet_pantry_product_1782932869541.jpg',
    tags: ['Infused', 'Organic', 'Gift'],
    rating: 5.0,
    isPopular: true
  },
  {
    id: 'pantry-2',
    name: 'House-Made Umami Chili Crunch',
    description: 'Our highly sought-after signature table condiment. A spicy, crispy blend of dried chili peppers, fried shallots, toasted garlic, sesame seeds, and a hint of Sichuan peppercorn.',
    price: 14.00,
    category: 'pantry',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    tags: ['Spicy', 'Vegan', 'Popular'],
    rating: 4.9,
    isPopular: true
  },
  {
    id: 'pantry-3',
    name: 'Signature Cotton Linen Bistro Apron',
    description: 'A professional-grade, cross-back apron made from pre-washed premium linen-cotton blend. Features double front pockets, custom brass hardware, and our debossed leather logo.',
    price: 45.00,
    category: 'pantry',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    tags: ['Merchandise', 'Premium'],
    rating: 4.8
  },
  {
    id: 'pantry-4',
    name: 'Epicurean Culinary Spice Rub Trio',
    description: 'A curated set of three premium house-made spice rubs: Smoked Garlic & Coffee Rub, Mediterranean Citrus Salt, and Toasted Fennel & Herb Rub. Packaged in reusable glass jars.',
    price: 18.00,
    category: 'pantry',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    tags: ['Organic', 'Gift', 'Merchandise'],
    rating: 4.7
  }
];
