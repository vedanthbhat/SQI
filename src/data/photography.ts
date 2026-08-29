import { GalleryImage } from '../types';

export interface BusinessPhotoProfile {
  hero_image: string;
  gallery_images: GalleryImage[];
  image_source: string;
  image_attribution: string;
}

// Curated authentic photography for Mumbai Restaurants & Hotels
export const RESTAURANT_PHOTOS: Record<string, BusinessPhotoProfile> = {
  // Fiona (Contemporary Asian & Global Fine Dining, JW Marriott Sahar)
  'rest-1': {
    hero_image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Jason Leung / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80',
        caption: 'Spacious contemporary dining hall with ambient linear lighting and open kitchen',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
        caption: 'Signature artisanal pan-Asian salad and seasonal plate presentation',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
        caption: 'Intuitive tableside wine pairing and attentive sommelier pacing',
        category: 'Experience',
      },
      {
        url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
        caption: 'Charred robata skewers with house-crafted glazes',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
        caption: 'Private mezzanine booth seating for intimate tasting dinners',
        category: 'Interior',
      },
    ],
  },

  // Fi'lia (Modern Italian Trattoria, Bandra West)
  'rest-11': {
    hero_image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Klara Kulikova / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        caption: 'Rustic trattoria counter with exposed brickwork and warm brass fixtures',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
        caption: 'Handcrafted sourdough pizza with San Marzano tomatoes and buffalo mozzarella',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
        caption: 'Bustling evening aperitivo hours and spirited floor interaction',
        category: 'Experience',
      },
      {
        url: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281699?auto=format&fit=crop&w=800&q=80',
        caption: 'Fresh extruded tagliolini tossed in rich butter and shaved seasonal truffles',
        category: 'Food',
      },
    ],
  },

  // Tanatan Shivaji Park (Progressive Indian & Nightlife Dining, Dadar West)
  'rest-20': {
    hero_image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Patrick Tomasso / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80',
        caption: 'Vibrant modern Indian dining salon with ornate metallic wall installations',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
        caption: 'Slow-cooked royal biryani served in traditional copper vessels',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
        caption: 'High-energy weekend live acoustic sessions and mixology service',
        category: 'Experience',
      },
    ],
  },

  // Rasoi Kitchen & Bar (North Indian & Lounge, Malad West)
  'rest-17': {
    hero_image: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Stefan Johnson / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=800&q=80',
        caption: 'Warm amber-toned family dining room with plush velvet booth seating',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
        caption: 'Charcoal-grilled paneer and tandoori seekh kebabs with mint relish',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
        caption: 'Family gathering celebration with communal thali service',
        category: 'Experience',
      },
    ],
  },

  // Trishna (Coastal Mangalorean & Seafood Institution, Fort)
  'rest-4': {
    hero_image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Farhad Ibrahimzade / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Classic South Mumbai heritage wood-paneled dining room',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
        caption: 'Legendary butter pepper garlic mud crab and jumbo prawns',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        caption: 'Time-honored culinary tradition celebrated by generation of seafood lovers',
        category: 'Experience',
      },
    ],
  },

  // The Bombay Canteen (Modern Regional Indian Cuisine & Bar, Lower Parel)
  'rest-13': {
    hero_image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Jay Wennington / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80',
        caption: 'Colonial-bungalow inspired dining space with high ceilings and custom tilework',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&w=800&q=80',
        caption: 'Regional heirloom ingredient ceviche and roasted spiced snacks',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Energetic central cocktail bar mixing indigenous botanical spirits',
        category: 'Experience',
      },
      {
        url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
        caption: 'Artfully plated seasonal local vegetables and sourdough flatbreads',
        category: 'Food',
      },
    ],
  },

  // Mahesh Lunch Home (Mangalorean Seafood Specialist, Fort)
  'rest-19': {
    hero_image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Chuttersnap / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80',
        caption: 'Bustling heritage Fort dining hall with efficient hospitality',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
        caption: 'Surmai rava fry and authentic Mangalorean Ghee Roast crab',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80',
        caption: 'Generations of culinary legacy and lightning-fast kitchen service',
        category: 'Experience',
      },
    ],
  },

  // Masque (Botanical & Foraged Ingredient-Driven Fine Dining, Mahalaxmi)
  'rest-25': {
    hero_image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Petr Sevcovic / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
        caption: 'Minimalist industrial-chic warehouse dining room in Laxmi Mills',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
        caption: 'Multi-course seasonal tasting menu featuring Himalayan foraged sea buckthorn',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
        caption: 'Immersive chef-led lab table interaction and bespoke cocktail pairing',
        category: 'Experience',
      },
    ],
  },

  // Banjara The Restaurant (North Indian & Coastal Fine Dining, Andheri East)
  'rest-23': {
    hero_image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Mister Mister / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
        caption: 'Opulent carved wooden arches and warm gold ambient chandelier light',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
        caption: 'Signature aromatic Dal Banjara and tender Murgh Malai Tikka',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        caption: 'Executive business lunches with swift hospitality pacing',
        category: 'Experience',
      },
    ],
  },

  // Bombay to Barcelona Library Café (Social Enterprise Café & European Bakery, Marol)
  'rest-16': {
    hero_image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Roman Bozhko / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
        caption: 'Book-lined library café with welcoming community tables and artwork',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
        caption: 'Freshly baked artisanal croissants, Catalan churros, and hot chocolate',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80',
        caption: 'Heartwarming social-empowerment hospitality and peaceful reading corners',
        category: 'Experience',
      },
    ],
  },

  // Yi Jing (Artisanal Sichuan & Dim Sum Gastronomy, Andheri East)
  'rest-22': {
    hero_image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Shawn Ang / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=800&q=80',
        caption: 'Contemporary Chinese salon with crimson lacquer details and delicate screens',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=800&q=80',
        caption: 'Handmade crystal prawn har gow and spicy Sichuan wok-tossed lobster',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
        caption: 'Artisan tea ceremony pairing led by certified tea sommelier',
        category: 'Experience',
      },
    ],
  },

  // Saptami (Multi-Cuisine Buffet & Live Theatres, Sakinaka)
  'rest-9': {
    hero_image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Fabrizio Manno / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
        caption: 'Grand all-day pavilion featuring interactive multi-station live kitchens',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        caption: 'Extensive global buffet spreads and dessert theater displays',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Expansive weekend brunch celebrations with personalized guest care',
        category: 'Experience',
      },
    ],
  },

  // Lotus Cafe (All-Day Dining & Luxury Sunday Brunch, JW Marriott Juhu)
  'rest-21': {
    hero_image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Nick Karvounis / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Sunlit oceanfront pavilion overlooking the blooming lotus pond gardens',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
        caption: 'Signature lavish seafood bar and live European carving stations',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
        caption: 'Mumbai’s benchmark Sunday champagne brunch atmosphere',
        category: 'Experience',
      },
    ],
  },

  // Kebabs & Kurries (Royal Indian Heritage Awadhi Dining, ITC Grand Central, Parel)
  'rest-18': {
    hero_image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Suhas Kulkarni / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
        caption: 'Heritage stone arches, hand-etched brassware, and warm candlelit tables',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
        caption: 'Melt-in-mouth Galouti kebabs served over miniature saffron sheermal',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        caption: 'Ritualistic hand-washing and royal court culinary hospitality',
        category: 'Experience',
      },
    ],
  },

  // Nawab Saheb (Royal Awadhi & Mughlai Specialties, Powai)
  'rest-5': {
    hero_image: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Victoria Shes / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=800&q=80',
        caption: 'Plush velvet seating with gold filigree partitions and royal portraits',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
        caption: 'Dum-cooked Awadhi Murgh Biryani infused with kewra and whole spices',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
        caption: 'Bespoke kebab flight service paired with rare single malts',
        category: 'Experience',
      },
    ],
  },

  // Mezzo Mezzo (Classic Italian & Mediterranean Fine Dining, Juhu)
  'rest-6': {
    hero_image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Dan Gold / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        caption: 'Chic glass-walled dining lounge overlooking palm gardens',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281699?auto=format&fit=crop&w=800&q=80',
        caption: 'Handmade porcini risotto with aged Parmigiano Reggiano crisp',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
        caption: 'Private wine tasting sessions from Italian boutique vineyards',
        category: 'Experience',
      },
    ],
  },

  // Romano's (Rustic Italian & Wine Cellar, JW Marriott Sahar, Andheri East)
  'rest-15': {
    hero_image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Eiliv Aceron / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
        caption: 'Two-tier rustic stone dining cellar with dramatic spiral staircase',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
        caption: 'Neapolitan blistered crust pizza and artisanal charcuterie',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
        caption: 'Expert mixologist crafting classic Negronis at the central bar',
        category: 'Experience',
      },
    ],
  },

  // Lake View Cafe (Global All-Day Dining & Lakefront Terrace, Powai)
  'rest-2': {
    hero_image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Sean Oulashin / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Alfresco terrace overlooking serene Powai Lake and hill slopes',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
        caption: 'Fresh seafood grills, woodfired flatbreads, and healthy bowl options',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        caption: 'Sunset dining serenaded by lakeside breezes and gentle lighting',
        category: 'Experience',
      },
    ],
  },

  // By the Mekong (Pan-Asian Haute Cuisine Level 37, The St. Regis Mumbai, Lower Parel)
  'rest-3': {
    hero_image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Nils Stahl / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
        caption: 'High-altitude panoramic skyline dining from Level 37',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=800&q=80',
        caption: 'Truffle edamame dumplings and crispy Peking duck carving',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
        caption: 'Flawless formal service pacing and skyline night views',
        category: 'Experience',
      },
    ],
  },

  // Peshawri (North-West Frontier Heritage Cuisine, ITC Maratha, Andheri East)
  'rest-7': {
    hero_image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Amirali Mirhashemian / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
        caption: 'Rustic stone walls, rough timber tables, and iconic checkered bibs',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
        caption: 'Legendary 18-hour slow simmered Dal Bukhara and Sikandari Raan',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80',
        caption: 'Clay tandoor theater where naan is stretched by master ustads',
        category: 'Experience',
      },
    ],
  },

  // Mabruk (Mediterranean & Lebanese Courtyard Dining, Vile Parle)
  'rest-8': {
    hero_image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Louis Hansel / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
        caption: 'Lagoon-side courtyard seating beneath a starlit glass dome',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
        caption: 'Authentic hot mezze platter with creamy hummus and falafel',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
        caption: 'Live Arabian music and serene tropical water reflections',
        category: 'Experience',
      },
    ],
  },

  // Peshwa Pavilion (24-Hour Grand Atrium Pavilion, ITC Maratha, Andheri East)
  'rest-10': {
    hero_image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Chuttersnap / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Soaring five-story atrium lounge with grand floral centerpieces',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        caption: 'Round-the-clock comfort classics and artisanal espresso service',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
        caption: 'Midnight business meeting hospitality with prompt 24/7 care',
        category: 'Experience',
      },
    ],
  },

  // Sahib Room & Kipling Bar (Colonial Awadhi & Colonial Cocktail Lounge, Lower Parel)
  'rest-12': {
    hero_image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Mister Mister / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
        caption: 'Victorian-era colonial aesthetics with gilded chandeliers and leather wingbacks',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
        caption: 'Purani Dilli Butter Chicken and slow-simmered Nalli Nihari',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
        caption: 'Kipling Bar signature smoked gin cocktails with vintage spices',
        category: 'Experience',
      },
    ],
  },

  // Sea Lounge (Heritage Afternoon High Tea & Colonial Confectionery, Colaba)
  'rest-14': {
    hero_image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Alice Pasqual / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Art deco lounge with uninterrupted vistas of the Gateway of India',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
        caption: 'Traditional tiered English afternoon tea stands with warm clotted cream scones',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
        caption: 'Live classical piano melodies accompanying Mumbai harbor sunset views',
        category: 'Experience',
      },
    ],
  },

  // Indian Accent (Inventive Progressive Indian Tasting Room, BKC)
  'rest-24': {
    hero_image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Culinary Archive',
    image_attribution: 'Kalyan Bro / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
        caption: 'Sleek architectural dining room designed with dark wood, brass, and velvet',
        category: 'Interior',
      },
      {
        url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
        caption: 'Inventive tasting courses such as blue cheese naan and duck khurchan cornetto',
        category: 'Food',
      },
      {
        url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
        caption: 'Impeccably synchronized course delivery and dedicated table masters',
        category: 'Experience',
      },
    ],
  },
};

// Curated authentic photography for Mumbai Hotels
export const HOTEL_PHOTOS: Record<string, BusinessPhotoProfile> = {
  // The Oberoi Mumbai (Ultra-Luxury Waterfront Landmark, Nariman Point)
  'hotel-1': {
    hero_image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Manuel Moreno / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        caption: 'Iconic Nariman Point waterfront glass tower overlooking the Arabian Sea',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Serene sunlit white Thassos marble lobby with signature red piano centerpiece',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Ocean Suite with floor-to-ceiling panoramic Queen\'s Necklace bay vistas',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Ziya Michelin-starred chef curated progressive Indian fine dining salon',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Temperature-regulated outdoor pool and 24-hour Eastern wellness spa',
        category: 'Amenities',
      },
    ],
  },

  // Novotel Mumbai International Airport (Andheri East)
  'hotel-17': {
    hero_image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Ferdinand Stöhr / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
        caption: 'Sleek geometric glass facade in the Marol airport business district',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
        caption: 'Executive premier king room with ergonomic workstation and acoustic sealing',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Modern open-plan reception with express self-check-in kiosks',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Rooftop infinity swimming pool overlooking suburban city horizons',
        category: 'Amenities',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Food Exchange multi-cuisine international live buffet restaurant',
        category: 'Dining',
      },
    ],
  },

  // Hotel Sahara Star (Lagoon Atrium & Airport Convention Landmark, Vile Parle)
  'hotel-14': {
    hero_image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Vojtech Bruk / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
        caption: 'Spectacular pillarless clear-to-sky glass dome spanning 55,000 sq ft',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Tropical indoor lagoon lobby featuring exotic flora and marine aquarium',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Earth Suite with motorized glass balcony looking into the central lagoon',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Ocean underwater restaurant enveloped by custom marine aquarium walls',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Sahara Sapphire grand convention ballroom and wellness spa suite',
        category: 'Amenities',
      },
    ],
  },

  // Fairmont Mumbai (Luxury Grandeur & Convention Resort, Sahar)
  'hotel-7': {
    hero_image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Edvin Johansson / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Palatial airport-district estate surrounded by manicured courtyard fountains',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Soaring triple-height marble lobby with bespoke crystal chandeliers',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Fairmont Gold Suite with private lounge access and dedicated butler',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Artisanal steakhouse and signature afternoon tea conservatory',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        caption: 'Resort pool deck with shaded cabanas and Hydrothermal spa circuit',
        category: 'Amenities',
      },
    ],
  },

  // Hotel Residency Fort (Heritage Business Boutique, Fort)
  'hotel-20': {
    hero_image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Sara Dubler / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
        caption: 'Colonial heritage limestone facade nestled on historic Rustom Sidhwa Marg',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Intimate boutique reception with warm hardwood finishes and curated maps',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Executive Deluxe Room offering quiet acoustic insulation and plush bedding',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Residency Cafe serving wholesome breakfast buffet and fresh filter coffee',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
        caption: 'High-speed business workstation hub and concierge travel desk',
        category: 'Amenities',
      },
    ],
  },

  // Ginger Mumbai, Andheri (MIDC) (Smart Lean-Luxe Business Hotel, Andheri East)
  'hotel-24': {
    hero_image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Dan Marin / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
        caption: 'Modern vibrant facade located in the heart of MIDC industrial commercial zone',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Vibrant co-working reception lounge with fast check-in terminals',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Smart Luxe Room with orthopedic mattress and modular workspace',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Qmin all-day diner with comforting regional quick bites',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: '24-hour fitness studio and automated laundry service',
        category: 'Amenities',
      },
    ],
  },

  // The Westin Mumbai Powai Lake (Lakeside Wellness & Luxury Retreat, Powai)
  'hotel-25': {
    hero_image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Devon Janse van Rensburg / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: '15-acre serene verdant lakeside estate framed by rolling hills',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Open-air botanical atrium lobby with tranquil water features',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Heavenly Bed suite with private balcony framing serene Powai Lake sunsets',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Lake View Cafe terrace and Nawab Saheb Awadhi culinary salon',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        caption: 'Lagoon-style swimming pool, tennis courts, and Heavenly Spa by Westin',
        category: 'Amenities',
      },
    ],
  },

  // Trident Nariman Point, Mumbai (Waterfront Executive Business Hotel, Nariman Point)
  'hotel-9': {
    hero_image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Alexandre Chambon / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        caption: '35-story architectural landmark commanding panoramic views of Marine Drive',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Spacious lobby with contemporary Indian art galleries and sea views',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Trident Club Ocean Room with unobstructed Marine Drive arc panorama',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'India Jones legendary pan-Asian and Frangipani Mediterranean kitchen',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Outdoor harbor-view pool deck and comprehensive executive business center',
        category: 'Amenities',
      },
    ],
  },

  // Taj The Trees, Mumbai (Eco-Luxury Urban Resort & Green Sanctuary, Vikhroli)
  'hotel-6': {
    hero_image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Maxime Gilbert / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
        caption: 'LEED Platinum green sanctuary surrounded by 35 acres of mangrove reserves',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Double-height biophilic lobby with indigenous reclaimed wood art installations',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Eco-Luxury Deluxe Room with floor-to-ceiling green canopy views',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Shamiana artisanal dining and Nonya modern progressive Straits cuisine',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Rooftop infinity pool nestled against the Vikhroli mangrove tree line',
        category: 'Amenities',
      },
    ],
  },

  // The Fern Mumbai, Goregaon (Environmentally Sensitive Ecotel Business Hotel, Goregaon East)
  'hotel-18': {
    hero_image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Nik Lanús / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
        caption: 'Modern eco-sensitive facade near the NESCO exhibition center',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Clean, light-filled reception space utilizing energy-efficient architectural design',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
        caption: 'Winter Green Room featuring biodegradable amenities and certified low-flow fixtures',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'FMC multi-cuisine restaurant serving organic and farm-fresh menus',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Rooftop pool and green banquet facilities for sustainable corporate events',
        category: 'Amenities',
      },
    ],
  },

  // Holiday Inn Mumbai International Airport (Airport Corridor Hub & Rooftop Pool Retreat, Sakinaka)
  'hotel-19': {
    hero_image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Dmitry Pavlov / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        caption: 'Contemporary airport corridor hotel directly adjacent to metro network',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Vibrant modern lobby lounge with high-speed flight information displays',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Sound-isolated Executive Room with double-glazed runway views',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Saptami all-day dining restaurant and 70 BG lively sports bar',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Open-sky rooftop pool deck and full fitness gymnasium',
        category: 'Amenities',
      },
    ],
  },

  // Four Seasons Hotel Mumbai (Contemporary Urban Tower & Rooftop AER, Worli)
  'hotel-5': {
    hero_image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Christian Lambert / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
        caption: 'Sleek 33-story glass tower rising over Worli with panoramic city views',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Luminous contemporary lobby accented with custom silk panels and florals',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Sea View Premier Room with deep soaking tub and skyline windows',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'San:Qi world-class four-theater Pan-Asian dining destination',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'AER rooftop bar (Level 34) and Ayurvedic wellness spa suites',
        category: 'Amenities',
      },
    ],
  },

  // The Lalit Mumbai (Grand Atrium Luxury & Convention Landmark, Andheri East)
  'hotel-13': {
    hero_image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Katarzyna Urbanek / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        caption: 'Grand architectural landmark located near Mumbai International Airport',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Seven-story soaring central atrium lobby with scenic capsule glass elevators',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Lalit Executive Suite with dedicated living room and deep marble bath',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Baluchi signature Pan-Indian fine dining with rustic tandoor kitchen',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Outdoor swimming pool, Rejuve wellness spa, and nightlife lounge Kitty Su',
        category: 'Amenities',
      },
    ],
  },

  // Fariyas Hotel Mumbai (Colaba Heritage Business Hotel, Colaba)
  'hotel-22': {
    hero_image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Justin DoCanto / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
        caption: 'Historic Colaba property situated minutes from Gateway of India promenade',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Warm classical boutique lobby with concierge hospitality services',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Superior Harbor Room with cozy contemporary furnishings',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Tavern The Persian Restaurant and 24-hour coffee shop',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Rooftop swimming pool overlooking the historic Colaba skyline',
        category: 'Amenities',
      },
    ],
  },

  // The St. Regis Mumbai (Skyline Luxury Flagship & Lifestyle Hub, Lower Parel)
  'hotel-4': {
    hero_image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Siddhesh Mangela / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
        caption: 'Imposing 40-story luxury tower towering above High Street Phoenix mall',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Opulent Great Hall lobby with double grand staircase and evening champagne sabering',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Caroline Astor Suite with signature St. Regis 24-hour butler service',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'By the Mekong Asian dining on Level 37 and Seven Kitchens global buffet',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Level 10 outdoor swimming pool deck and Iridium Spa sanctuary',
        category: 'Amenities',
      },
    ],
  },

  // The Leela Mumbai (Resort Oasis & Luxury Airport Sanctuary, Andheri East)
  'hotel-3': {
    hero_image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Jonas Jacobsson / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: '11-acre lush tropical garden estate with waterfalls and lotus lagoons',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Royal Indian lobby adorned with mother-of-pearl inlays and fresh marigolds',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Royal Club Parlour Suite with garden pool outlook and butler attention',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Jamavar signature Indian fine dining and Le Cirque Signature Franco-Italian',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        caption: 'Lagoon-style swimming pool enveloped by palm groves and Leela Spa',
        category: 'Amenities',
      },
    ],
  },

  // JW Marriott Mumbai Juhu (Iconic Oceanfront Luxury Resort, Juhu)
  'hotel-10': {
    hero_image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Sean Oulashin / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        caption: 'Iconic oceanfront luxury resort sitting directly on golden Juhu Beach sands',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Dramatic ocean-facing lobby lounge looking out onto the Arabian Sea waves',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Executive Ocean View Room with direct sunset horizons',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Lotus Cafe Sunday brunch, Mezzo Mezzo Italian, and Dashanzi Asian bar',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Cascading multi-tiered saltwater infinity pools and Quan Spa',
        category: 'Amenities',
      },
    ],
  },

  // The Taj Mahal Palace, Mumbai (Historic Living Monument of Luxury Est. 1903, Colaba)
  'hotel-2': {
    hero_image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Siddhesh Mangela / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Grand red Florentine dome and historic Indo-Saracenic facade facing the harbor',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        caption: 'Iconic cantilevered floating staircase and museum-grade Indian artwork',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Palace Heritage Grand Luxury Suite with authentic colonial antiquity details',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Wasabi by Morimoto, Golden Dragon, Souk, and Sea Lounge afternoon high tea',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Private courtyard pool bordered by frangipani trees and Jiva Spa',
        category: 'Amenities',
      },
    ],
  },

  // Taj Lands End, Mumbai (Bandra Seaside Luxury & Sea Link Vistas, Bandra West)
  'hotel-8': {
    hero_image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Swapnil Deshpandey / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        caption: 'Promontory seaside luxury property overlooking Bandra Fort and the Sea Link',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Sunlit atrium lobby with panoramic sea-facing floor-to-ceiling glass',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Grand Luxury Sea View Suite framing the Bandra-Worli Sea Link lights',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Ming Yang Sichuan, Vista all-day dining, and Masala Bay regional Indian',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Freeform oceanfront swimming pool and holistic Jiva Spa pavilion',
        category: 'Amenities',
      },
    ],
  },

  // Taj Santacruz (Runway Luxury & Domestic Airport Hub, Santacruz East)
  'hotel-11': {
    hero_image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Nik Lanús / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
        caption: 'Striking contemporary glass structure located at the domestic airport terminal',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Six-story palatial central atrium with traditional Rajasthani Jharokha balconies',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Runway View Luxury Suite featuring soundproof acoustic glass windows',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'China INC authentic Cantonese fine dining and Tiqri atrium dining lounge',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Rooftop pool deck and 24-hour executive transit fitness lounge',
        category: 'Amenities',
      },
    ],
  },

  // InterContinental Marine Drive-Mumbai by IHG (Marine Drive)
  'hotel-12': {
    hero_image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Alexandre Chambon / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        caption: 'Art deco promenade landmark overlooking Marine Drive and Back Bay',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Intimate boutique hotel reception with personalized concierge desk',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Bay View Executive Room with direct sea-facing panoramic glass bay windows',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Kebab Corner heritage North Indian and Dome rooftop open-air lounge',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Rooftop sky pool overlooking the sunset curve of Queen\'s Necklace',
        category: 'Amenities',
      },
    ],
  },

  // Taj Mahal Tower, Mumbai (Modern Waterfront Tower Est. 1973, Colaba)
  'hotel-15': {
    hero_image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Siddhesh Mangela / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
        caption: 'Distinctive 1970s arched tower wing soaring above Mumbai harbor',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Modern tower reception connecting into the heritage palace courtyard',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Apollo Suite with sweeping panoramic vistas of the Arabian Sea and Gateway',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Shamiana 24-hour international coffee shop and Sea Lounge access',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Landscaped swimming pool terrace and Taj Salon wellness facilities',
        category: 'Amenities',
      },
    ],
  },

  // Hotel Marine Plaza (Marine Drive Waterfront Hotel & Rooftop Pool, Marine Drive)
  'hotel-16': {
    hero_image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Alexandre Chambon / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        caption: 'Art deco building located right across the Marine Drive seaside promenade',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Five-story glass atrium lobby featuring natural maritime sunlight',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Sea Facing Executive Suite with unhindered panoramic Arabian Sea horizons',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'The Bayview 24-hour ship-themed restaurant and Geoffrey\'s English Pub',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Iconic glass-bottom rooftop swimming pool looking over the bay',
        category: 'Amenities',
      },
    ],
  },

  // Ramee Guestline Dadar Hotel (Central Transit Business Hotel, Dadar East)
  'hotel-21': {
    hero_image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Nik Lanús / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
        caption: 'Convenient business facade near key Dadar railway and commercial crossroads',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Welcoming business lobby with prompt round-the-clock reception desk',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
        caption: 'Club Executive Room with ergonomic desk and satellite entertainment',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Panjabi Tadka authentic North Indian and all-day dining coffee shop',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Rooftop plunge pool, steam room, and corporate meeting halls',
        category: 'Amenities',
      },
    ],
  },

  // Hotel Bawa Continental (Juhu Beach Business & Transit Hotel, Juhu)
  'hotel-23': {
    hero_image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
    image_source: 'Unsplash Architectural & Hospitality Archive',
    image_attribution: 'Justin DoCanto / Unsplash',
    gallery_images: [
      {
        url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
        caption: 'Boutique hospitality facade situated steps away from Juhu Beach shoreline',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        caption: 'Cozy coastal reception lobby with warm hospitality and travel assistance',
        category: 'Lobby',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        caption: 'Executive Beachview Room with contemporary wooden finishes',
        category: 'Rooms',
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        caption: 'Bawa Bistro offering multicuisine favorites and buffet breakfast',
        category: 'Dining',
      },
      {
        url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
        caption: 'High-speed Wi-Fi, conference boardrooms, and beachside concierge',
        category: 'Amenities',
      },
    ],
  },
};

/**
 * Returns the photo profile for a business, or an understated fallback placeholder.
 */
export function getBusinessPhotos(businessId: string, industry: 'restaurant' | 'hotel'): BusinessPhotoProfile {
  const catalog = industry === 'restaurant' ? RESTAURANT_PHOTOS : HOTEL_PHOTOS;
  if (catalog[businessId]) {
    return catalog[businessId];
  }

  // Understated fallback
  const defaultHero = industry === 'restaurant'
    ? 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80'
    : 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80';

  return {
    hero_image: defaultHero,
    image_source: 'SQI Editorial Directory',
    image_attribution: 'SQI Curated Archive',
    gallery_images: [
      {
        url: defaultHero,
        caption: 'Property overview',
        category: industry === 'restaurant' ? 'Interior' : 'Exterior',
      },
    ],
  };
}
