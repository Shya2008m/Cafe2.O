import { Category, MenuItem } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'all',
    name: 'Full Menu',
    icon: 'Sparkles',
    tagline: 'All artisan drinks, brunch & bakery treats'
  },
  {
    id: 'coastal-signatures',
    name: 'Beach Signatures',
    icon: 'Waves',
    tagline: 'House specialties crafted for ocean breezes'
  },
  {
    id: 'espresso-coffee',
    name: 'Espresso & Brews',
    icon: 'Coffee',
    tagline: 'Direct-trade beans roasted by the seaside'
  },
  {
    id: 'cold-brew-iced',
    name: 'Cold Brew & Iced',
    icon: 'Snowflake',
    tagline: '20-hour slow steeped & refreshing'
  },
  {
    id: 'matcha-tea',
    name: 'Matcha & Botanicals',
    icon: 'Leaf',
    tagline: 'Ceremonial Uji matcha and herbal infusions'
  },
  {
    id: 'artisan-bakery',
    name: 'Seaside Bakery',
    icon: 'Croissant',
    tagline: 'Baked fresh daily at dawn with French butter'
  },
  {
    id: 'beach-brunch',
    name: 'Beachside Kitchen',
    icon: 'Utensils',
    tagline: 'Sourdough toasts, bowls & coastal sandwiches'
  },
  {
    id: 'smoothies-refreshers',
    name: 'Smoothies & Spritz',
    icon: 'GlassWater',
    tagline: 'Tropical fruits, electrolytes & beach tonics'
  }
];

export const STANDARD_SIZES = [
  { name: 'Regular', ounces: '12 oz', priceDelta: 0 },
  { name: 'Large', ounces: '16 oz', priceDelta: 0.75 },
  { name: 'Beach Tumbler', ounces: '20 oz', priceDelta: 1.50 }
];

export const STANDARD_MILKS = [
  'Oat Milk (Barista Blend)',
  'Whole Milk',
  'Almond Milk',
  'Coconut Cream Milk',
  'Macadamia Nut Milk (+$0.50)',
  'Skim Milk'
];

export const STANDARD_SWEETNESS = [
  'Regular (100%)',
  'Half Sweet (50%)',
  'Subtle Hint (25%)',
  'No Added Sweetener (0%)'
];

export const COASTAL_SYRUPS = [
  { name: 'Tahitian Vanilla Bean', priceDelta: 0.65 },
  { name: 'Salted Driftwood Caramel', priceDelta: 0.65 },
  { name: 'Coconut Macadamia Blossom', priceDelta: 0.75 },
  { name: 'Spiced Cardamom & Raw Honey', priceDelta: 0.75 },
  { name: 'Lavender Coast Syrup', priceDelta: 0.65 },
  { name: 'Brown Sugar Cinnamon Cane', priceDelta: 0.65 }
];

export const DRINK_EXTRAS = [
  { name: 'Extra Espresso Shot (Double Origin)', priceDelta: 1.10 },
  { name: 'Salted Sweet Cream Cold Foam', priceDelta: 1.25 },
  { name: 'Toasted Coconut Flakes Dusting', priceDelta: 0.50 },
  { name: 'Marine Collagen Glow Boost', priceDelta: 1.50 },
  { name: 'Ceremonial Matcha Drizzle', priceDelta: 0.95 },
  { name: 'CBD Wellness Drops (15mg)', priceDelta: 2.00 }
];

export const MENU_ITEMS: MenuItem[] = [
  // COASTAL SIGNATURES
  {
    id: 'driftwood-latte',
    name: 'Salted Driftwood Caramel Latte',
    category: 'coastal-signatures',
    description: 'Double shot coastal roast espresso, house-steeped caramel with sea salt harvested from the bay, velvety oat milk, and golden raw sugar crust.',
    price: 6.75,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular', 'House Favorite', 'Hot & Iced'],
    calories: 280,
    prepTime: '3-4 mins',
    isPopular: true,
    isSpecial: true,
    allowCustomization: true,
    type: 'drink',
    availableSizes: STANDARD_SIZES,
    availableMilks: STANDARD_MILKS,
    availableSweetness: STANDARD_SWEETNESS,
    availableTemperatures: ['Iced', 'Hot'],
    availableSyrups: COASTAL_SYRUPS,
    availableExtras: DRINK_EXTRAS
  },
  {
    id: 'ocean-mist-cloud-coldbrew',
    name: 'Ocean Breeze Cloud Cold Brew',
    category: 'coastal-signatures',
    description: '20-hour slow-drip Ethiopia bean cold brew capped with whipped vanilla-infused coconut blue spirulina cold foam and Maldon sea salt flakes.',
    price: 7.25,
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
    tags: ['Signature', 'Cold', 'Dairy-Free Option'],
    calories: 140,
    prepTime: '2-3 mins',
    isPopular: true,
    isSpecial: true,
    allowCustomization: true,
    type: 'drink',
    availableSizes: STANDARD_SIZES,
    availableMilks: STANDARD_MILKS,
    availableSweetness: STANDARD_SWEETNESS,
    availableTemperatures: ['Iced'],
    availableSyrups: COASTAL_SYRUPS,
    availableExtras: DRINK_EXTRAS
  },
  {
    id: 'coconut-macadamia-flat-white',
    name: 'Toasted Macadamia Flat White',
    category: 'coastal-signatures',
    description: 'Ristretto shots of our sun-dried Colombia single origin with textured macadamia-oat microfoam and crushed roasted Hawaiian macadamias.',
    price: 6.50,
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80',
    tags: ['Barista Pick', 'Hot & Iced', 'Plant-Based'],
    calories: 190,
    prepTime: '3-4 mins',
    isPopular: true,
    allowCustomization: true,
    type: 'drink',
    availableSizes: STANDARD_SIZES,
    availableMilks: STANDARD_MILKS,
    availableSweetness: STANDARD_SWEETNESS,
    availableTemperatures: ['Hot', 'Iced'],
    availableSyrups: COASTAL_SYRUPS,
    availableExtras: DRINK_EXTRAS
  },
  {
    id: 'golden-sand-turmeric-latte',
    name: 'Golden Dune Turmeric & Cardamom Tonic',
    category: 'coastal-signatures',
    description: 'Fresh pressed wild turmeric root, ginger, cracked black pepper, Ceylon cinnamon, and steamed coconut milk sweetened with wildflower honey.',
    price: 6.25,
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
    tags: ['Wellness', 'Caffeine-Free', 'Organic'],
    calories: 160,
    prepTime: '3 mins',
    allowCustomization: true,
    type: 'drink',
    availableSizes: STANDARD_SIZES,
    availableMilks: STANDARD_MILKS,
    availableSweetness: STANDARD_SWEETNESS,
    availableTemperatures: ['Hot', 'Iced'],
    availableSyrups: COASTAL_SYRUPS,
    availableExtras: DRINK_EXTRAS
  },

  // ESPRESSO & COFFEE
  {
    id: 'coastal-espresso-double',
    name: 'Pacific Sunrise Double Espresso',
    category: 'espresso-coffee',
    description: 'Bright and sweet extraction of washed Guatemala Huehuetenango notes of candied orange, dark cacao nibs, and toasted almond.',
    price: 3.95,
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80',
    tags: ['Classic', 'Single Origin'],
    calories: 5,
    prepTime: '2 mins',
    allowCustomization: true,
    type: 'drink',
    availableTemperatures: ['Hot'],
    availableExtras: DRINK_EXTRAS
  },
  {
    id: 'honey-cinnamon-cappuccino',
    name: 'Seaside Honey Cappuccino',
    category: 'espresso-coffee',
    description: 'Dense airy microfoam folded over a double shot, drizzled with local coastal mountain honey and dusted with freshly grated cinnamon.',
    price: 5.75,
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    tags: ['Classic', 'Popular'],
    calories: 170,
    prepTime: '3 mins',
    allowCustomization: true,
    type: 'drink',
    availableSizes: STANDARD_SIZES,
    availableMilks: STANDARD_MILKS,
    availableSweetness: STANDARD_SWEETNESS,
    availableTemperatures: ['Hot', 'Iced'],
    availableSyrups: COASTAL_SYRUPS,
    availableExtras: DRINK_EXTRAS
  },
  {
    id: 'coastal-cortado',
    name: 'Driftwood Gibraltar / Cortado',
    category: 'espresso-coffee',
    description: 'Equal parts silky steamed milk and bold double espresso served in a fluted coastal glass with a complimentary sparkling water back.',
    price: 4.85,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    tags: ['Barista Pick', 'Rich'],
    calories: 90,
    prepTime: '2-3 mins',
    allowCustomization: true,
    type: 'drink',
    availableMilks: STANDARD_MILKS,
    availableTemperatures: ['Hot'],
    availableExtras: DRINK_EXTRAS
  },
  {
    id: 'hand-pour-over-kenya',
    name: 'Seaside V60 Single Origin Pour Over',
    category: 'espresso-coffee',
    description: 'Precision hand-poured Kenya Nyeri Peaberry. Bursting with black currant, wild bergamot, and delicate cane syrup clarity.',
    price: 6.00,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
    tags: ['Artisanal', 'Light Roast'],
    calories: 5,
    prepTime: '5 mins',
    allowCustomization: false,
    type: 'drink',
    availableTemperatures: ['Hot', 'Iced']
  },

  // COLD BREW & ICED
  {
    id: 'nitro-beach-cold-brew',
    name: 'Nitro Coastal Draft Cold Brew',
    category: 'cold-brew-iced',
    description: 'Infused with nitrogen for a cascading Guinness-like velvety head. Creamy, naturally sweet with chocolate stout undertones, zero dairy required.',
    price: 5.95,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular', 'Dairy-Free', 'High Caffeine'],
    calories: 10,
    prepTime: '1-2 mins',
    isPopular: true,
    allowCustomization: true,
    type: 'drink',
    availableSizes: STANDARD_SIZES,
    availableSweetness: STANDARD_SWEETNESS,
    availableSyrups: COASTAL_SYRUPS,
    availableExtras: DRINK_EXTRAS
  },
  {
    id: 'vanilla-bean-iced-shaken-espresso',
    name: 'Brown Sugar Shaken Espresso',
    category: 'cold-brew-iced',
    description: 'Espresso vigorously shaken with brown sugar, Tahitian vanilla pod, and whole ice cubes, topped with cool creamy oat milk.',
    price: 6.50,
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
    tags: ['Top Seller', 'Iced', 'Vegan'],
    calories: 180,
    prepTime: '3 mins',
    isPopular: true,
    allowCustomization: true,
    type: 'drink',
    availableSizes: STANDARD_SIZES,
    availableMilks: STANDARD_MILKS,
    availableSweetness: STANDARD_SWEETNESS,
    availableSyrups: COASTAL_SYRUPS,
    availableExtras: DRINK_EXTRAS
  },
  {
    id: 'coastal-tonic-espresso',
    name: 'Sparkling Yuzu Espresso Tonic',
    category: 'cold-brew-iced',
    description: 'Fever-Tree Mediterranean botanical tonic, Japanese yuzu citrus splash, topped with a float of cold espresso and fresh rosemary sprig.',
    price: 6.75,
    image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80',
    tags: ['Refreshing', 'Unique', 'Iced'],
    calories: 70,
    prepTime: '2 mins',
    allowCustomization: true,
    type: 'drink',
    availableSizes: STANDARD_SIZES,
    availableSweetness: STANDARD_SWEETNESS
  },

  // MATCHA & TEA
  {
    id: 'ceremonial-iced-matcha-cloud',
    name: 'Iced Coconut Cloud Matcha',
    category: 'matcha-tea',
    description: 'First-harvest Uji ceremonial grade matcha whisked with filtered spring water over ice, layered with sweetened coconut milk foam.',
    price: 6.95,
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular', 'Antioxidants', 'Plant-Based'],
    calories: 145,
    prepTime: '3-4 mins',
    isPopular: true,
    allowCustomization: true,
    type: 'drink',
    availableSizes: STANDARD_SIZES,
    availableMilks: STANDARD_MILKS,
    availableSweetness: STANDARD_SWEETNESS,
    availableTemperatures: ['Iced', 'Hot'],
    availableSyrups: COASTAL_SYRUPS,
    availableExtras: DRINK_EXTRAS
  },
  {
    id: 'beachside-lavender-earl-grey',
    name: 'Coastal Fog Lavender London',
    category: 'matcha-tea',
    description: 'Organic bergamot Earl Grey infused with culinary French lavender blossoms, vanilla syrup, and silky steamed oat milk.',
    price: 5.95,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    tags: ['Calming', 'Hot & Iced'],
    calories: 130,
    prepTime: '3 mins',
    allowCustomization: true,
    type: 'drink',
    availableSizes: STANDARD_SIZES,
    availableMilks: STANDARD_MILKS,
    availableSweetness: STANDARD_SWEETNESS,
    availableTemperatures: ['Hot', 'Iced'],
    availableSyrups: COASTAL_SYRUPS
  },
  {
    id: 'hibiscus-peach-cold-tea',
    name: 'Ruby Hibiscus Beach Quencher',
    category: 'matcha-tea',
    description: 'Cold steeped Egyptian hibiscus flower, sweet summer peach nectar, Meyer lemon squeeze, and mint leaves.',
    price: 5.25,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',
    tags: ['Caffeine-Free', 'Hydrating', 'Vegan'],
    calories: 60,
    prepTime: '2 mins',
    allowCustomization: true,
    type: 'drink',
    availableSizes: STANDARD_SIZES,
    availableSweetness: STANDARD_SWEETNESS
  },

  // ARTISAN BAKERY
  {
    id: 'cardamom-morning-bun',
    name: 'Seaside Cardamom & Brown Sugar Bun',
    category: 'artisan-bakery',
    description: 'Laminated croissant dough rolled with freshly crushed green cardamom pods, muscovado sugar, and sea salt crystals.',
    price: 5.25,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    tags: ['House Favorite', 'Fresh Daily'],
    calories: 360,
    prepTime: 'Ready now',
    isPopular: true,
    isSpecial: true,
    allowCustomization: false,
    type: 'food'
  },
  {
    id: 'almond-croissant-french',
    name: 'Twice-Baked Toasted Almond Croissant',
    category: 'artisan-bakery',
    description: 'Buttery flaky pastry soaked in Madagascar vanilla syrup, filled with rich frangipane cream, and showered with toasted shaved almonds.',
    price: 5.75,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    tags: ['Bestseller', 'Vegetarian'],
    calories: 420,
    prepTime: 'Ready now',
    isPopular: true,
    allowCustomization: false,
    type: 'food'
  },
  {
    id: 'vegan-banana-walnut-loaf',
    name: 'Beachcomber Banana Bread Slice',
    category: 'artisan-bakery',
    description: 'Ultra moist banana bread baked with dark coconut sugar, toasted California walnuts, dark chocolate chips, and espresso butter.',
    price: 4.85,
    image: 'https://images.unsplash.com/photo-1605698802011-85b4122d257a?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegan', 'Served Warm'],
    calories: 310,
    prepTime: 'Ready now',
    allowCustomization: false,
    type: 'food'
  },
  {
    id: 'meyer-lemon-blueberry-scone',
    name: 'Meyer Lemon & Wild Blueberry Scone',
    category: 'artisan-bakery',
    description: 'Tender crumb scone studded with mountain blueberries, glazed with zesty coastal Meyer lemon reduction.',
    price: 4.65,
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=800&q=80',
    tags: ['Organic Fruit', 'Vegetarian'],
    calories: 340,
    prepTime: 'Ready now',
    allowCustomization: false,
    type: 'food'
  },

  // BEACH BRUNCH & BOWLS
  {
    id: 'surfers-avocado-sourdough',
    name: 'Surfer’s Truffle Avocado Sourdough',
    category: 'beach-brunch',
    description: 'Charred house sourdough topped with Hass avocado mash, pickled shallots, Persian feta, toasted sesame dukkah, micro cilantro, and chili crunch.',
    price: 13.50,
    image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular', 'Vegetarian', 'Brunch Favorite'],
    calories: 480,
    prepTime: '8-10 mins',
    isPopular: true,
    allowCustomization: true,
    type: 'food',
    availableBreadChoices: ['Country Sourdough', 'Seeded Gluten-Free Toast (+$1.50)', 'Brioche Slice'],
    availableExtras: [
      { name: 'Poached Pasture Egg', priceDelta: 2.25 },
      { name: 'Applewood Smoked Salmon', priceDelta: 4.50 },
      { name: 'Crispy Bacon Strips', priceDelta: 3.50 },
      { name: 'Extra Avocado Fan', priceDelta: 2.00 }
    ]
  },
  {
    id: 'oceanfront-acai-bowl',
    name: 'Oceanfront Blue Wave Açaí Bowl',
    category: 'beach-brunch',
    description: 'Organic wild açaí and coconut blend layered with house vanilla granola, sliced bananas, fresh beach strawberries, kiwi, bee pollen, and raw coastal honey.',
    price: 12.95,
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80',
    tags: ['Gluten-Free', 'Vegan', 'Superfood'],
    calories: 390,
    prepTime: '5-7 mins',
    isPopular: true,
    isSpecial: true,
    allowCustomization: true,
    type: 'food',
    availableExtras: [
      { name: 'Organic Peanut Butter Drizzle', priceDelta: 1.00 },
      { name: 'Almond Butter Swirl', priceDelta: 1.25 },
      { name: 'Cacao Nibs & Chia Seeds', priceDelta: 0.75 },
      { name: 'Extra Fresh Berries', priceDelta: 1.75 },
      { name: 'Plant Protein Scoop (20g)', priceDelta: 2.00 }
    ]
  },
  {
    id: 'coastal-breakfast-brioche',
    name: 'The Dune Egg & Fontina Brioche',
    category: 'beach-brunch',
    description: 'Soft scrambled pasture eggs, melted Italian fontina cheese, caramelized onion jam, arugula, and smoky chipotle aioli on a toasted butter brioche bun.',
    price: 11.75,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    tags: ['Warm Brunch', 'Bestseller'],
    calories: 520,
    prepTime: '6-8 mins',
    isPopular: true,
    allowCustomization: true,
    type: 'food',
    availableExtras: [
      { name: 'Applewood Smoked Bacon', priceDelta: 2.75 },
      { name: 'House Herb Turkey Sausage', priceDelta: 2.75 },
      { name: 'Smashed Avocado Slice', priceDelta: 2.00 },
      { name: 'Extra Melted Fontina', priceDelta: 1.50 }
    ]
  },
  {
    id: 'smoked-salmon-beach-bagel',
    name: 'Seaside Nova Lox & Dill Bagel',
    category: 'beach-brunch',
    description: 'Toasted everything artisan bagel with whipped lemon-dill cream cheese, Nova Scotia smoked salmon, English cucumber ribbons, capers, and red onion.',
    price: 14.25,
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=80',
    tags: ['Fresh', 'Protein Rich'],
    calories: 490,
    prepTime: '6-7 mins',
    allowCustomization: true,
    type: 'food',
    availableExtras: [
      { name: 'Extra Smoked Salmon', priceDelta: 4.50 },
      { name: 'Avocado Slices', priceDelta: 2.00 }
    ]
  },

  // SMOOTHIES & REFRESHERS
  {
    id: 'tropical-swell-smoothie',
    name: 'Tropical Swell Mango & Dragonfruit',
    category: 'smoothies-refreshers',
    description: 'Sun-ripened Alphonso mango, bright pink dragonfruit, coconut water, fresh passionfruit pulp, and lime juice for ultimate seaside hydration.',
    price: 8.25,
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegan', 'Electrolytes', 'Gluten-Free'],
    calories: 210,
    prepTime: '3-4 mins',
    allowCustomization: true,
    type: 'drink',
    availableSizes: STANDARD_SIZES,
    availableExtras: [
      { name: 'Vanilla Plant Protein', priceDelta: 2.00 },
      { name: 'Chia & Hemp Seed Blend', priceDelta: 1.00 },
      { name: 'Maca & Ashwagandha Boost', priceDelta: 1.50 }
    ]
  },
  {
    id: 'green-coast-glow-smoothie',
    name: 'Pacific Green Glow Cleanser',
    category: 'smoothies-refreshers',
    description: 'Baby spinach, crisp green apple, cucumber, sweet pineapple, organic spirulina, fresh ginger root, and filtered coconut water.',
    price: 8.50,
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=800&q=80',
    tags: ['Organic', 'Immunity Boost', 'Vegan'],
    calories: 180,
    prepTime: '3-4 mins',
    allowCustomization: true,
    type: 'drink',
    availableSizes: STANDARD_SIZES,
    availableExtras: [
      { name: 'Marine Collagen Glow Boost', priceDelta: 1.50 },
      { name: 'Spirulina Double Scoop', priceDelta: 1.00 }
    ]
  }
];

export const CAFE_INFO = {
  name: 'Driftwood Coastal Cafe & Roastery',
  tagline: 'Oceanfront Specialty Coffee & Artisanal Coastal Kitchen',
  address: '104 Oceanfront Promenade, Surfers Bay, CA 92651',
  phone: '(949) 555-DUNE (3863)',
  email: 'hello@driftwoodcoastalcafe.com',
  hours: {
    weekdays: '6:30 AM – 5:00 PM',
    weekends: '6:00 AM – 6:30 PM (Sunset Hours)'
  },
  features: [
    'Direct Oceanfront Seating & Patio Deck',
    '3-Minute Beach Blanket Drop / Lifeguard Tower Delivery',
    '100% Compostable Plant-Fiber Cups & Packaging',
    'Locally Roasted Single Origin Direct-Trade Beans'
  ],
  surfReport: {
    height: '3–4 FT',
    condition: 'Clean & Glassy',
    waterTemp: '71°F',
    tide: 'Rising (High at 1:45 PM)'
  }
};
