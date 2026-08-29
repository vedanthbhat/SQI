/**
 * SQI Intelligence — Bundled Business Database
 * Extracted from the SQI web application's seed data.
 * This provides local matching when viewing Google Search/Maps results.
 */

const SQI_DATABASE = {
  restaurants: [
    {
      name: "Fiona",
      slug: "fiona",
      city: "Mumbai",
      neighborhood: "Juhu",
      category: "Contemporary Asian & Global Fine Dining",
      rating: 4.9,
      reviews: 2516,
      sqi: 95,
      grade: "A+",
      confidence: 96,
      coverage: 94,
      trend: "Stable",
      volatility: "Low",
      archetype: "HIGH_RATING_HIGH_SQI",
      price: "₹₹₹₹",
      bestFor: ["Best Overall", "Best Experience", "Most Reliable"],
      summary: "High customer sentiment aligns with operational metrics: exceptional culinary pacing, predictable table turns, and zero-defect kitchen sanitation.",
      dimensions: {
        "Food & Product Quality": 96,
        "Experience & Service": 96,
        "Operational Reliability": 95,
        "Service Consistency": 94,
        "Perceived Value": 92,
        "Trust & Hygiene": 97,
        "Accessibility": 94,
        "Service Recovery": 92
      },
      divergent: [
        { name: "Food & Product Quality", score: 96, delta: 2 },
        { name: "Experience & Service", score: 96, delta: 2 },
        { name: "Operational Reliability", score: 95, delta: 1 }
      ],
      issues: [],
      url: "/restaurants/fiona"
    },
    {
      name: "Fi'lia",
      slug: "filia",
      city: "Mumbai",
      neighborhood: "Bandra West",
      category: "Modern Italian Trattoria",
      rating: 4.9,
      reviews: 1420,
      sqi: 76,
      grade: "B",
      confidence: 88,
      coverage: 86,
      trend: "Stable",
      volatility: "Moderate",
      archetype: "HIGH_RATING_LOW_SQI",
      price: "₹₹₹₹",
      bestFor: ["Best Experience", "Best Food"],
      summary: "Customers enthusiastically praise the artisan wood-fired dishes and ambience, but operational evidence reveals peak-hour table delays, course pacing variance, and unaddressed order mix-ups.",
      dimensions: {
        "Food & Product Quality": 91,
        "Experience & Service": 88,
        "Operational Reliability": 66,
        "Service Consistency": 60,
        "Perceived Value": 64,
        "Trust & Hygiene": 86,
        "Accessibility": 78,
        "Service Recovery": 52
      },
      divergent: [
        { name: "Service Recovery", score: 52, delta: -28 },
        { name: "Service Consistency", score: 60, delta: -24 },
        { name: "Perceived Value", score: 64, delta: -20 }
      ],
      issues: ["Peak-hour table wait times exceed reservations by 20+ minutes"],
      url: "/restaurants/filia"
    },
    {
      name: "Tanatan Shivaji Park",
      slug: "tanatan-shivaji-park",
      city: "Mumbai",
      neighborhood: "Dadar West",
      category: "Progressive Indian & Nightlife Dining",
      rating: 4.8,
      reviews: 1890,
      sqi: 78,
      grade: "B",
      confidence: 90,
      coverage: 88,
      trend: "Stable",
      volatility: "Moderate",
      archetype: "HIGH_RATING_LOW_SQI",
      price: "₹₹₹",
      bestFor: ["Best Experience"],
      summary: "High social sentiment and vibrant live music ambience drive reviews, but audits identify wide variance between weekday and weekend kitchen execution.",
      dimensions: {
        "Food & Product Quality": 91,
        "Experience & Service": 93,
        "Operational Reliability": 71,
        "Service Consistency": 64,
        "Perceived Value": 66,
        "Trust & Hygiene": 88,
        "Accessibility": 82,
        "Service Recovery": 56
      },
      divergent: [
        { name: "Service Consistency", score: 64, delta: -21 },
        { name: "Service Recovery", score: 56, delta: -24 },
        { name: "Perceived Value", score: 66, delta: -18 }
      ],
      issues: [],
      url: "/restaurants/tanatan-shivaji-park"
    },
    {
      name: "Rasoi Kitchen & Bar",
      slug: "rasoi-kitchen-bar",
      city: "Mumbai",
      neighborhood: "Malad West",
      category: "North Indian & Lounge",
      rating: 4.7,
      reviews: 1650,
      sqi: 74,
      grade: "B-",
      confidence: 86,
      coverage: 84,
      trend: "Stable",
      volatility: "Moderate",
      archetype: "HIGH_RATING_LOW_SQI",
      price: "₹₹₹",
      bestFor: ["Best Experience"],
      summary: "Strong cocktail and music reputation masks recurring reservation hold times, uneven portioning, and slow service recovery during weekend rush.",
      dimensions: {
        "Food & Product Quality": 86,
        "Experience & Service": 88,
        "Operational Reliability": 64,
        "Service Consistency": 60,
        "Perceived Value": 62,
        "Trust & Hygiene": 84,
        "Accessibility": 78,
        "Service Recovery": 50
      },
      divergent: [
        { name: "Operational Reliability", score: 64, delta: -24 },
        { name: "Service Consistency", score: 60, delta: -26 },
        { name: "Service Recovery", score: 50, delta: -30 }
      ],
      issues: [],
      url: "/restaurants/rasoi-kitchen-bar"
    },
    {
      name: "Trishna",
      slug: "trishna",
      city: "Mumbai",
      neighborhood: "Fort",
      category: "Coastal Mangalorean & Seafood Institution",
      rating: 4.3,
      reviews: 5820,
      sqi: 92,
      grade: "A",
      confidence: 95,
      coverage: 94,
      trend: "Stable",
      volatility: "Low",
      archetype: "MODERATE_RATING_HIGH_SQI",
      price: "₹₹₹",
      bestFor: ["Best Food", "Most Reliable", "Most Consistent"],
      summary: "No-frills traditional seafood institution where lack of modern luxury decor suppresses casual review scores, but culinary consistency, produce freshness, and order speed are near-flawless.",
      dimensions: {
        "Food & Product Quality": 97,
        "Experience & Service": 85,
        "Operational Reliability": 96,
        "Service Consistency": 96,
        "Perceived Value": 89,
        "Trust & Hygiene": 94,
        "Accessibility": 84,
        "Service Recovery": 90
      },
      divergent: [
        { name: "Operational Reliability", score: 96, delta: 16 },
        { name: "Service Consistency", score: 96, delta: 16 },
        { name: "Food & Product Quality", score: 97, delta: 14 }
      ],
      issues: [],
      url: "/restaurants/trishna"
    },
    {
      name: "The Bombay Canteen",
      slug: "the-bombay-canteen",
      city: "Mumbai",
      neighborhood: "Lower Parel",
      category: "Modern Regional Indian Cuisine & Bar",
      rating: 4.4,
      reviews: 4920,
      sqi: 91,
      grade: "A",
      confidence: 96,
      coverage: 95,
      trend: "Stable",
      volatility: "Low",
      archetype: "MODERATE_RATING_HIGH_SQI",
      price: "₹₹₹",
      bestFor: ["Best Overall", "Best Food", "Most Consistent"],
      summary: "Experimental regional menu yields occasional 3-star reviews for acquired tastes, but kitchen consistency, allergen handling, and staff training score at elite tier.",
      dimensions: {
        "Food & Product Quality": 95,
        "Experience & Service": 92,
        "Operational Reliability": 91,
        "Service Consistency": 92,
        "Perceived Value": 86,
        "Trust & Hygiene": 95,
        "Accessibility": 88,
        "Service Recovery": 92
      },
      divergent: [
        { name: "Service Consistency", score: 92, delta: 14 },
        { name: "Operational Reliability", score: 91, delta: 12 },
        { name: "Service Recovery", score: 92, delta: 14 }
      ],
      issues: [],
      url: "/restaurants/the-bombay-canteen"
    },
    {
      name: "Mahesh Lunch Home",
      slug: "mahesh-lunch-home",
      city: "Mumbai",
      neighborhood: "Fort",
      category: "Mangalorean Seafood Specialist",
      rating: 4.2,
      reviews: 6100,
      sqi: 89,
      grade: "A-",
      confidence: 97,
      coverage: 94,
      trend: "Stable",
      volatility: "Low",
      archetype: "MODERATE_RATING_HIGH_SQI",
      price: "₹₹₹",
      bestFor: ["Best Food", "Most Reliable", "Best Value"],
      summary: "Busy legacy eatery with modest ambience but relentless culinary precision, rapid table turnarounds, and exceptional value reliability.",
      dimensions: {
        "Food & Product Quality": 93,
        "Experience & Service": 80,
        "Operational Reliability": 93,
        "Service Consistency": 93,
        "Perceived Value": 90,
        "Trust & Hygiene": 89,
        "Accessibility": 80,
        "Service Recovery": 86
      },
      divergent: [
        { name: "Service Consistency", score: 95, delta: 18 },
        { name: "Food & Product Quality", score: 95, delta: 16 },
        { name: "Perceived Value", score: 92, delta: 15 }
      ],
      issues: [],
      url: "/restaurants/mahesh-lunch-home"
    },
    {
      name: "Masque",
      slug: "masque",
      city: "Mumbai",
      neighborhood: "Mahalaxmi",
      category: "Botanical & Foraged Ingredient-Driven Fine Dining",
      rating: 4.5,
      reviews: 2200,
      sqi: 95,
      grade: "A+",
      confidence: 95,
      coverage: 93,
      trend: "Stable",
      volatility: "Low",
      archetype: "MODERATE_RATING_HIGH_SQI",
      price: "₹₹₹₹₹",
      bestFor: ["Best Overall", "Best Food", "Best Experience"],
      summary: "Ingredient-driven tasting menu polarizes casual visitors unfamiliar with avant-garde dining, but technical execution and ingredient provenance are benchmark class.",
      dimensions: {
        "Food & Product Quality": 98,
        "Experience & Service": 96,
        "Operational Reliability": 94,
        "Service Consistency": 95,
        "Perceived Value": 90,
        "Trust & Hygiene": 98,
        "Accessibility": 88,
        "Service Recovery": 94
      },
      divergent: [
        { name: "Food & Product Quality", score: 98, delta: 12 },
        { name: "Experience & Service", score: 96, delta: 10 },
        { name: "Service Recovery", score: 94, delta: 10 }
      ],
      issues: [],
      url: "/restaurants/masque"
    },
    {
      name: "Banjara The Restaurant",
      slug: "banjara-the-restaurant",
      city: "Mumbai",
      neighborhood: "Andheri East",
      category: "North Indian & Coastal Fine Dining",
      rating: 4.9,
      reviews: 180,
      sqi: 91,
      grade: "A",
      confidence: 54,
      coverage: 58,
      trend: "Stable",
      volatility: "Moderate",
      archetype: "HIGH_RATING_LOW_CONFIDENCE",
      price: "₹₹₹",
      bestFor: ["Best Food"],
      summary: "Very positive early patron buzz across 180 reviews, but limited multi-quarter corpus leaves statistical confidence moderate.",
      dimensions: {
        "Food & Product Quality": 92,
        "Experience & Service": 91,
        "Operational Reliability": 90,
        "Service Consistency": 91,
        "Perceived Value": 89,
        "Trust & Hygiene": 92,
        "Accessibility": 88,
        "Service Recovery": 88
      },
      divergent: [
        { name: "Food & Product Quality", score: 92, delta: 0 },
        { name: "Operational Reliability", score: 90, delta: -2 }
      ],
      issues: [],
      url: "/restaurants/banjara-the-restaurant"
    },
    {
      name: "Bombay to Barcelona Library Café",
      slug: "bombay-to-barcelona-library-cafe",
      city: "Mumbai",
      neighborhood: "Marol",
      category: "Social Enterprise Café & European Bakery",
      rating: 4.8,
      reviews: 240,
      sqi: 89,
      grade: "A-",
      confidence: 62,
      coverage: 65,
      trend: "Stable",
      volatility: "Moderate",
      archetype: "HIGH_RATING_LOW_CONFIDENCE",
      price: "₹₹",
      bestFor: ["Best Value", "Best Experience"],
      summary: "High emotional affinity and community warmth drive 5-star ratings; small evidence sample size requires ongoing monitoring.",
      dimensions: {
        "Food & Product Quality": 88,
        "Experience & Service": 92,
        "Operational Reliability": 88,
        "Service Consistency": 89,
        "Perceived Value": 92,
        "Trust & Hygiene": 90,
        "Accessibility": 86,
        "Service Recovery": 86
      },
      divergent: [
        { name: "Perceived Value", score: 92, delta: 2 },
        { name: "Experience & Service", score: 92, delta: 2 }
      ],
      issues: [],
      url: "/restaurants/bombay-to-barcelona-library-cafe"
    },
    {
      name: "Yi Jing",
      slug: "yi-jing",
      city: "Mumbai",
      neighborhood: "Andheri East",
      category: "Artisanal Sichuan & Dim Sum Gastronomy",
      rating: 5.0,
      reviews: 310,
      sqi: 94,
      grade: "A",
      confidence: 68,
      coverage: 72,
      trend: "Stable",
      volatility: "Low",
      archetype: "HIGH_RATING_LOW_CONFIDENCE",
      price: "₹₹₹₹",
      bestFor: ["Best Food", "Best Experience"],
      summary: "Pristine initial reception post-opening with stellar culinary craftsmanship; evidence volume still accumulating.",
      dimensions: {
        "Food & Product Quality": 96,
        "Experience & Service": 95,
        "Operational Reliability": 93,
        "Service Consistency": 94,
        "Perceived Value": 88,
        "Trust & Hygiene": 96,
        "Accessibility": 92,
        "Service Recovery": 90
      },
      divergent: [
        { name: "Food & Product Quality", score: 96, delta: 0 },
        { name: "Experience & Service", score: 95, delta: 0 }
      ],
      issues: [],
      url: "/restaurants/yi-jing"
    },
    {
      name: "Saptami",
      slug: "saptami",
      city: "Mumbai",
      neighborhood: "Sakinaka",
      category: "Multi-Cuisine Buffet & Live Theatres",
      rating: 4.1,
      reviews: 2780,
      sqi: 88,
      grade: "A-",
      confidence: 91,
      coverage: 89,
      trend: "Improving",
      volatility: "Moderate",
      archetype: "IMPROVING",
      price: "₹₹₹",
      bestFor: ["Best Value", "Most Reliable"],
      summary: "Comprehensive kitchen and banquet restructuring in late 2024 eliminated buffet latency, boosting operational reliability and consistency by +12 pts.",
      dimensions: {
        "Food & Product Quality": 89,
        "Experience & Service": 88,
        "Operational Reliability": 89,
        "Service Consistency": 88,
        "Perceived Value": 88,
        "Trust & Hygiene": 90,
        "Accessibility": 88,
        "Service Recovery": 86
      },
      divergent: [
        { name: "Operational Reliability", score: 89, delta: 18 },
        { name: "Trust & Hygiene", score: 90, delta: 16 },
        { name: "Perceived Value", score: 88, delta: 14 }
      ],
      issues: [],
      url: "/restaurants/saptami"
    },
    {
      name: "Lotus Cafe",
      slug: "lotus-cafe",
      city: "Mumbai",
      neighborhood: "Juhu",
      category: "All-Day Dining & Luxury Sunday Brunch",
      rating: 4.3,
      reviews: 3650,
      sqi: 89,
      grade: "A-",
      confidence: 93,
      coverage: 91,
      trend: "Improving",
      volatility: "Moderate",
      archetype: "IMPROVING",
      price: "₹₹₹₹",
      bestFor: ["Best Experience", "Best Food"],
      summary: "Executive chef change and upgraded supply chain dramatically improved brunch consistency and live counter hygiene metrics over past 6 months.",
      dimensions: {
        "Food & Product Quality": 91,
        "Experience & Service": 90,
        "Operational Reliability": 89,
        "Service Consistency": 89,
        "Perceived Value": 84,
        "Trust & Hygiene": 92,
        "Accessibility": 88,
        "Service Recovery": 88
      },
      divergent: [
        { name: "Food & Product Quality", score: 91, delta: 14 },
        { name: "Operational Reliability", score: 89, delta: 12 }
      ],
      issues: [],
      url: "/restaurants/lotus-cafe"
    },
    {
      name: "Kebabs & Kurries",
      slug: "kebabs-kurries",
      city: "Mumbai",
      neighborhood: "Parel",
      category: "Royal Indian Heritage Awadhi Dining",
      rating: 4.4,
      reviews: 2420,
      sqi: 90,
      grade: "A",
      confidence: 92,
      coverage: 90,
      trend: "Improving",
      volatility: "Moderate",
      archetype: "IMPROVING",
      price: "₹₹₹₹",
      bestFor: ["Best Food", "Most Consistent"],
      summary: "Targeted staff service training and modernized POS booking systems resolved prior peak-hour delay complaints, lifting operational reliability significantly.",
      dimensions: {
        "Food & Product Quality": 93,
        "Experience & Service": 91,
        "Operational Reliability": 90,
        "Service Consistency": 90,
        "Perceived Value": 85,
        "Trust & Hygiene": 93,
        "Accessibility": 88,
        "Service Recovery": 88
      },
      divergent: [
        { name: "Operational Reliability", score: 90, delta: 14 },
        { name: "Food & Product Quality", score: 93, delta: 12 }
      ],
      issues: [],
      url: "/restaurants/kebabs-kurries"
    },
    {
      name: "Nawab Saheb",
      slug: "nawab-saheb",
      city: "Mumbai",
      neighborhood: "Powai",
      category: "Royal Awadhi & Mughlai Specialties",
      rating: 4.6,
      reviews: 1950,
      sqi: 77,
      grade: "B",
      confidence: 91,
      coverage: 88,
      trend: "Declining",
      volatility: "High",
      archetype: "DECLINING",
      price: "₹₹₹₹",
      bestFor: ["Best Experience"],
      summary: "Platform rating reflects multi-year legacy glow, but recent quarters show elevated turnover in kitchen staff, declining portion consistency, and slow service recovery.",
      dimensions: {
        "Food & Product Quality": 84,
        "Experience & Service": 82,
        "Operational Reliability": 72,
        "Service Consistency": 68,
        "Perceived Value": 70,
        "Trust & Hygiene": 86,
        "Accessibility": 82,
        "Service Recovery": 60
      },
      divergent: [
        { name: "Operational Reliability", score: 72, delta: -18 },
        { name: "Service Consistency", score: 68, delta: -22 },
        { name: "Service Recovery", score: 60, delta: -24 }
      ],
      issues: ["Rising table delays and slow dessert service during evening shifts"],
      url: "/restaurants/nawab-saheb"
    },
    {
      name: "Mezzo Mezzo",
      slug: "mezzo-mezzo",
      city: "Mumbai",
      neighborhood: "Juhu",
      category: "Classic Italian & Mediterranean Fine Dining",
      rating: 4.7,
      reviews: 2100,
      sqi: 80,
      grade: "B+",
      confidence: 92,
      coverage: 89,
      trend: "Declining",
      volatility: "High",
      archetype: "DECLINING",
      price: "₹₹₹₹",
      bestFor: ["Best Experience"],
      summary: "Historical reputation remains stellar, but recent audit logs reveal rising wait times for pasta courses and inconsistent ingredient sourcing during off-peak shifts.",
      dimensions: {
        "Food & Product Quality": 87,
        "Experience & Service": 86,
        "Operational Reliability": 75,
        "Service Consistency": 72,
        "Perceived Value": 72,
        "Trust & Hygiene": 88,
        "Accessibility": 84,
        "Service Recovery": 62
      },
      divergent: [
        { name: "Service Consistency", score: 72, delta: -18 },
        { name: "Operational Reliability", score: 75, delta: -15 }
      ],
      issues: [],
      url: "/restaurants/mezzo-mezzo"
    },
    {
      name: "Romano's",
      slug: "romanos",
      city: "Mumbai",
      neighborhood: "Andheri East",
      category: "Rustic Italian & Wine Cellar",
      rating: 4.5,
      reviews: 1750,
      sqi: 78,
      grade: "B",
      confidence: 91,
      coverage: 88,
      trend: "Declining",
      volatility: "High",
      archetype: "DECLINING",
      price: "₹₹₹₹",
      bestFor: ["Best Experience"],
      summary: "Rising customer complaints regarding weekend acoustic noise levels, delayed reservations, and unaddressed billing discrepancies have driven down operational scores.",
      dimensions: {
        "Food & Product Quality": 85,
        "Experience & Service": 84,
        "Operational Reliability": 73,
        "Service Consistency": 70,
        "Perceived Value": 70,
        "Trust & Hygiene": 87,
        "Accessibility": 82,
        "Service Recovery": 62
      },
      divergent: [
        { name: "Operational Reliability", score: 73, delta: -17 },
        { name: "Service Recovery", score: 62, delta: -22 }
      ],
      issues: [],
      url: "/restaurants/romanos"
    },
    {
      name: "Lake View Cafe",
      slug: "lake-view-cafe",
      city: "Mumbai",
      neighborhood: "Powai",
      category: "Global All-Day Dining & Lakefront Terrace",
      rating: 4.7,
      reviews: 3120,
      sqi: 88,
      grade: "A-",
      confidence: 94,
      coverage: 92,
      trend: "Stable",
      volatility: "Low",
      archetype: "HIGH_RATING_HIGH_SQI",
      price: "₹₹₹₹",
      bestFor: ["Best Experience", "Most Reliable"],
      summary: "Steady lakeside dining with consistent buffet quality and reliable service across seasons.",
      dimensions: {
        "Food & Product Quality": 89,
        "Experience & Service": 90,
        "Operational Reliability": 88,
        "Service Consistency": 88,
        "Perceived Value": 84,
        "Trust & Hygiene": 90,
        "Accessibility": 88,
        "Service Recovery": 86
      },
      divergent: [
        { name: "Experience & Service", score: 90, delta: 2 },
        { name: "Food & Product Quality", score: 89, delta: 1 }
      ],
      issues: [],
      url: "/restaurants/lake-view-cafe"
    }
  ],

  hotels: [
    {
      name: "Taj Mahal Palace",
      slug: "taj-mahal-palace",
      city: "Mumbai",
      neighborhood: "Colaba",
      category: "Iconic Heritage Luxury Hotel",
      rating: 4.7,
      reviews: 8200,
      sqi: 94,
      grade: "A",
      confidence: 98,
      coverage: 96,
      trend: "Stable",
      volatility: "Low",
      archetype: "HIGH_RATING_HIGH_SQI",
      price: "₹₹₹₹₹",
      bestFor: ["Best Overall", "Best Experience", "Most Reliable"],
      summary: "India's most iconic hotel delivers consistently elite hospitality backed by century-long brand legacy and operational discipline.",
      dimensions: {
        "Accommodation Quality": 95,
        "Guest Experience": 96,
        "Operational Reliability": 94,
        "Service Consistency": 95,
        "Perceived Value": 88,
        "Trust & Hygiene": 97,
        "Accessibility": 93,
        "Service Recovery": 94
      },
      divergent: [
        { name: "Guest Experience", score: 96, delta: 2 },
        { name: "Trust & Hygiene", score: 97, delta: 3 }
      ],
      issues: [],
      url: "/hotels/taj-mahal-palace"
    },
    {
      name: "The Oberoi Mumbai",
      slug: "oberoi-mumbai",
      city: "Mumbai",
      neighborhood: "Nariman Point",
      category: "Contemporary Luxury Hotel",
      rating: 4.8,
      reviews: 4500,
      sqi: 96,
      grade: "A+",
      confidence: 97,
      coverage: 95,
      trend: "Stable",
      volatility: "Low",
      archetype: "HIGH_RATING_HIGH_SQI",
      price: "₹₹₹₹₹",
      bestFor: ["Best Overall", "Best Experience", "Most Consistent"],
      summary: "Precision-engineered luxury with obsessive attention to guest preference memory and seamless multi-stay continuity.",
      dimensions: {
        "Accommodation Quality": 97,
        "Guest Experience": 98,
        "Operational Reliability": 96,
        "Service Consistency": 97,
        "Perceived Value": 90,
        "Trust & Hygiene": 97,
        "Accessibility": 94,
        "Service Recovery": 96
      },
      divergent: [
        { name: "Guest Experience", score: 98, delta: 2 },
        { name: "Accommodation Quality", score: 97, delta: 1 }
      ],
      issues: [],
      url: "/hotels/oberoi-mumbai"
    },
    {
      name: "JW Marriott Mumbai Juhu",
      slug: "jw-marriott-juhu",
      city: "Mumbai",
      neighborhood: "Juhu",
      category: "Beachfront Luxury Business Hotel",
      rating: 4.5,
      reviews: 3800,
      sqi: 86,
      grade: "A-",
      confidence: 93,
      coverage: 91,
      trend: "Stable",
      volatility: "Moderate",
      archetype: "MODERATE_RATING_HIGH_SQI",
      price: "₹₹₹₹",
      bestFor: ["Best Experience", "Most Reliable"],
      summary: "Strong beachfront luxury positioning with reliable corporate and leisure service, though occasional weekend brunch congestion noted.",
      dimensions: {
        "Accommodation Quality": 88,
        "Guest Experience": 87,
        "Operational Reliability": 86,
        "Service Consistency": 85,
        "Perceived Value": 82,
        "Trust & Hygiene": 89,
        "Accessibility": 88,
        "Service Recovery": 84
      },
      divergent: [
        { name: "Trust & Hygiene", score: 89, delta: 3 },
        { name: "Accessibility", score: 88, delta: 2 }
      ],
      issues: [],
      url: "/hotels/jw-marriott-juhu"
    },
    {
      name: "ITC Grand Central",
      slug: "itc-grand-central",
      city: "Mumbai",
      neighborhood: "Parel",
      category: "Luxury Business & Conference Hotel",
      rating: 4.4,
      reviews: 3200,
      sqi: 84,
      grade: "B+",
      confidence: 91,
      coverage: 89,
      trend: "Stable",
      volatility: "Moderate",
      archetype: "HIGH_RATING_LOW_SQI",
      price: "₹₹₹₹",
      bestFor: ["Most Reliable", "Best Value"],
      summary: "Excellent conference facilities and F&B, but room service timing and housekeeping response during peak hours show measurable variance.",
      dimensions: {
        "Accommodation Quality": 86,
        "Guest Experience": 84,
        "Operational Reliability": 82,
        "Service Consistency": 80,
        "Perceived Value": 83,
        "Trust & Hygiene": 87,
        "Accessibility": 86,
        "Service Recovery": 78
      },
      divergent: [
        { name: "Service Recovery", score: 78, delta: -12 },
        { name: "Service Consistency", score: 80, delta: -10 }
      ],
      issues: ["Room service delays during peak check-in hours"],
      url: "/hotels/itc-grand-central"
    },
    {
      name: "The Westin Mumbai Powai Lake",
      slug: "westin-powai",
      city: "Mumbai",
      neighborhood: "Powai",
      category: "Wellness-Focused Lakeside Hotel",
      rating: 4.5,
      reviews: 2900,
      sqi: 87,
      grade: "A-",
      confidence: 92,
      coverage: 90,
      trend: "Improving",
      volatility: "Moderate",
      archetype: "IMPROVING",
      price: "₹₹₹₹",
      bestFor: ["Best Value", "Most Reliable"],
      summary: "Wellness program upgrades and lakeside renovation have significantly improved guest satisfaction metrics over the past year.",
      dimensions: {
        "Accommodation Quality": 88,
        "Guest Experience": 89,
        "Operational Reliability": 87,
        "Service Consistency": 86,
        "Perceived Value": 88,
        "Trust & Hygiene": 88,
        "Accessibility": 86,
        "Service Recovery": 85
      },
      divergent: [
        { name: "Guest Experience", score: 89, delta: 8 },
        { name: "Perceived Value", score: 88, delta: 6 }
      ],
      issues: [],
      url: "/hotels/westin-powai"
    }
  ]
};

/**
 * Fuzzy-match a business name from Google page content against the SQI database.
 * Uses token overlap scoring to handle variations in how Google displays names.
 */
function sqiMatchBusiness(pageTitle, pageText) {
  const allBusinesses = [...SQI_DATABASE.restaurants, ...SQI_DATABASE.hotels];
  const searchText = ((pageTitle || '') + ' ' + (pageText || '')).toLowerCase();

  let bestMatch = null;
  let bestScore = 0;

  for (const biz of allBusinesses) {
    const bizName = biz.name.toLowerCase();
    const bizTokens = bizName.split(/\s+/);

    // Exact substring match — highest confidence
    if (searchText.includes(bizName)) {
      return { ...biz, matchType: 'exact', confidence: 100 };
    }

    // Token overlap scoring
    let matchedTokens = 0;
    for (const token of bizTokens) {
      if (token.length > 2 && searchText.includes(token)) {
        matchedTokens++;
      }
    }

    const score = (matchedTokens / bizTokens.length) * 100;
    if (score > bestScore && score >= 60) {
      bestScore = score;
      bestMatch = { ...biz, matchType: 'fuzzy', confidence: Math.round(score) };
    }
  }

  return bestMatch;
}

/**
 * Determine the business category from Google search context.
 */
function sqiDetectCategory(searchQuery) {
  const q = (searchQuery || '').toLowerCase();
  const hotelKeywords = ['hotel', 'resort', 'inn', 'lodge', 'hostel', 'motel', 'suites', 'stay', 'accommodation'];
  const restaurantKeywords = ['restaurant', 'cafe', 'café', 'bar', 'grill', 'kitchen', 'dining', 'food', 'eatery', 'bistro'];

  const isHotel = hotelKeywords.some(kw => q.includes(kw));
  const isRestaurant = restaurantKeywords.some(kw => q.includes(kw));

  if (isHotel && !isRestaurant) return 'hotel';
  if (isRestaurant && !isHotel) return 'restaurant';
  return null;
}
