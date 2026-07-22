export interface MarketPrice {
  id: string;
  crop: string;
  price: number;
  unit: string;
  market: string;
  trend: "up" | "down" | "stable";
  change: number;
  date: string;
  region: string;
}

export interface Buyer {
  id: string;
  name: string;
  location: string;
  cropNeeded: string;
  quantity: string;
  priceOffer: number;
  verified: boolean;
  rating: number;
}

export interface Disease {
  id: string;
  name: string;
  crop: string;
  symptoms: string[];
  treatment: string[];
  prevention: string[];
  severity: "low" | "medium" | "high";
  imageUrl: string;
}

export interface FarmRecord {
  id: string;
  date: string;
  activity: string;
  crop: string;
  area: string;
  cost: number;
  revenue: number;
  notes: string;
}

export interface PostHarvestTip {
  id: string;
  crop: string;
  title: string;
  steps: string[];
  storage: string;
  shelfLife: string;
  tips: string[];
  season: string;
  region: string;
}

export interface Expert {
  id: string;
  name: string;
  specialty: string;
  location: string;
  experience: number;
  rating: number;
  verified: boolean;
  available: boolean;
  phone: string;
  email: string;
  bio: string;
  imageUrl: string;
}

export const marketPrices: MarketPrice[] = [
  { id: "mp1", crop: "Maize", price: 45000, unit: "tonne", market: "Bodija Market", trend: "up", change: 5.2, date: "2025-01-15", region: "Oyo" },
  { id: "mp2", crop: "Cassava", price: 32000, unit: "tonne", market: "Mile 12 Market", trend: "stable", change: 0.8, date: "2025-01-15", region: "Lagos" },
  { id: "mp3", crop: "Yam", price: 85000, unit: "tonne", market: "Kano Central", trend: "up", change: 3.1, date: "2025-01-15", region: "Kano" },
  { id: "mp4", crop: "Rice", price: 52000, unit: "tonne", market: "Abuja Market", trend: "down", change: -2.4, date: "2025-01-15", region: "FCT" },
  { id: "mp5", crop: "Sorghum", price: 28000, unit: "tonne", market: "Kaduna Central", trend: "stable", change: 0.5, date: "2025-01-15", region: "Kaduna" },
  { id: "mp6", crop: "Millet", price: 25000, unit: "tonne", market: "Maiduguri Market", trend: "up", change: 4.0, date: "2025-01-15", region: "Borno" },
  { id: "mp7", crop: "Tomato", price: 15000, unit: "tonne", market: "Kano Central", trend: "down", change: -5.5, date: "2025-01-15", region: "Kano" },
  { id: "mp8", crop: "Onion", price: 18000, unit: "tonne", market: "Kaduna Central", trend: "up", change: 2.8, date: "2025-01-15", region: "Kaduna" },
  { id: "mp9", crop: "Groundnut", price: 35000, unit: "tonne", market: "Bodija Market", trend: "stable", change: 1.1, date: "2025-01-15", region: "Oyo" },
  { id: "mp10", crop: "Cocoa", price: 220000, unit: "tonne", market: "Ibadan Central", trend: "up", change: 6.5, date: "2025-01-15", region: "Oyo" },
  { id: "mp11", crop: "Palm Oil", price: 95000, unit: "tonne", market: "Benin Market", trend: "up", change: 3.3, date: "2025-01-15", region: "Edo" },
  { id: "mp12", crop: "Soybean", price: 38000, unit: "tonne", market: "Abuja Market", trend: "down", change: -1.8, date: "2025-01-15", region: "FCT" },
];

export const buyers: Buyer[] = [
  { id: "b1", name: "Olam Nigeria Ltd", location: "Lagos", cropNeeded: "Maize", quantity: "500 tonnes", priceOffer: 47000, verified: true, rating: 4.8 },
  { id: "b2", name: "Flour Mills of Nigeria", location: "Apapa", cropNeeded: "Cassava", quantity: "1000 tonnes", priceOffer: 34000, verified: true, rating: 4.6 },
  { id: "b3", name: "Nigerian Breweries", location: "Lagos", cropNeeded: "Sorghum", quantity: "300 tonnes", priceOffer: 32000, verified: true, rating: 4.9 },
  { id: "b4", name: "PS Nutricion Ltd", location: "Kano", cropNeeded: "Millet", quantity: "200 tonnes", priceOffer: 27000, verified: true, rating: 4.5 },
  { id: "b5", name: "Dangote Tomato Processing", location: "Kano", cropNeeded: "Tomato", quantity: "800 tonnes", priceOffer: 16000, verified: true, rating: 4.7 },
  { id: "b6", name: "Agro All Seasons Ltd", location: "Ibadan", cropNeeded: "Yam", quantity: "150 tonnes", priceOffer: 90000, verified: false, rating: 3.9 },
  { id: "b7", name: "Cocoa Processing Co", location: "Ondo", cropNeeded: "Cocoa", quantity: "100 tonnes", priceOffer: 230000, verified: true, rating: 4.4 },
  { id: "b8", name: "Palm Oil Producers Ltd", location: "Benin", cropNeeded: "Palm Oil", quantity: "250 tonnes", priceOffer: 100000, verified: true, rating: 4.3 },
];

export const diseases: Disease[] = [
  { id: "d1", name: "Maize Rust", crop: "Maize", symptoms: ["Reddish-brown pustules on leaves", "Yellow halos around spots", "Stunted growth", "Reduced cob size"], treatment: ["Apply fungicide (Mancozeb)", "Remove infected leaves", "Crop rotation with legumes"], prevention: ["Plant resistant varieties", "Proper spacing for air circulation", "Avoid overhead irrigation"], severity: "high", imageUrl: "/api/placeholder/400/300" },
  { id: "d2", name: "Cassava Mosaic Virus", crop: "Cassava", symptoms: ["Yellow/green mosaic on leaves", "Leaf distortion", "Stunted stems", "Reduced root yield"], treatment: ["No chemical cure — remove infected plants", "Use virus-free cuttings", "Rogue infected plants"], prevention: ["Plant certified disease-free stems", "Control whitefly vectors", "Intercrop with maize"], severity: "high", imageUrl: "/api/placeholder/400/300" },
  { id: "d3", name: "Yam Rot", crop: "Yam", symptoms: ["Soft, watery spots on tubers", "Brown discoloration", "Foul smell", "Soft rot in storage"], treatment: ["Remove affected tubers immediately", "Treat with fungicide", "Improve storage ventilation"], prevention: ["Harvest carefully to avoid bruising", "Cure yams before storage", "Store in dry, well-ventilated area"], severity: "medium", imageUrl: "/api/placeholder/400/300" },
  { id: "d4", name: "Rice Blast", crop: "Rice", symptoms: ["Diamond-shaped lesions on leaves", "White to gray centers", "Brown borders", "Neck rot"], treatment: ["Apply tricyclazole fungicide", "Balanced nitrogen fertilization", "Flood management"], prevention: ["Plant resistant varieties", "Avoid dense planting", "Proper water management"], severity: "high", imageUrl: "/api/placeholder/400/300" },
  { id: "d5", name: "Tomato Blight", crop: "Tomato", symptoms: ["Dark spots on leaves", "White mold on stems", "Rotting fruit", "Wilting"], treatment: ["Apply copper-based fungicide", "Remove infected plant parts", "Mulch around plants"], prevention: ["Use disease-free seeds", "Rotate crops yearly", "Water at soil level"], severity: "medium", imageUrl: "/api/placeholder/400/300" },
  { id: "d6", name: "Groundnut Rosette", crop: "Groundnut", symptoms: ["Yellow mottling on leaves", "Stunted growth", "Bushy appearance", "Reduced pod formation"], treatment: ["No chemical cure", "Remove infected plants", "Control aphid vectors"], prevention: ["Plant resistant varieties", "Early planting to avoid aphids", "Use insecticide on seed"], severity: "high", imageUrl: "/api/placeholder/400/300" },
];

export const postHarvestTips: PostHarvestTip[] = [
  { id: "ph1", crop: "Maize", title: "Drying & Storage Best Practices", steps: ["Harvest at 20-25% moisture", "Dry on raised platforms (not ground)", "Shell when moisture reaches 15%", "Store in hermetic bags (PICS) or silos"], storage: "Hermetic bags or metal silos in cool, dry place", shelfLife: "6-12 months with proper storage", tips: ["Use hermetic PICS bags for long-term storage", "Add neem leaves as natural insect repellent", "Monitor moisture monthly with moisture meter"], season: "Dry season (Nov-Feb)", region: "All regions" },
  { id: "ph2", crop: "Cassava", title: "Processing & Preservation", steps: ["Harvest 12-18 months after planting", "Process within 24-48 hours", "Peel, wash, and grate for garri", "Ferment for 2-3 days for fufu"], storage: "Dried chips or frozen grated cassava", shelfLife: "Garri: 6+ months; Fresh: 2-3 days", tips: ["Convert to garri or flour to reduce waste", "Solar drying is effective in northern regions", "Frozen cassava retains quality for 3 months"], season: "All year round", region: "South West, South East" },
  { id: "ph3", crop: "Yam", title: "Curing & Storage", steps: ["Cure at 30-35°C, 85-90% humidity for 5-7 days", "Store in well-ventilated barn", "Sort regularly — remove rotting tubers", "Treat with fungicide before storage"], storage: "Yam barn or ventilated room", shelfLife: "3-6 months with proper curing", tips: ["Curing heals harvest wounds and extends shelf life", "Store in dark conditions to prevent sprouting", "Raised platforms prevent pest infestation"], season: "Harmattan (Nov-Jan)", region: "Middle Belt, South East" },
  { id: "ph4", crop: "Rice", title: "Threshing, Milling & Storage", steps: ["Harvest at 20-25% moisture", "Thresh within 1-2 weeks", "Dry to 13-14% moisture", "Mill to remove husk and bran"], storage: "Jute bags or hermetic bags in cool dry area", shelfLife: "6-12 months", tips: ["Parboiling improves milling quality and nutrition", "Use moisture meters to prevent mold", "Store paddy rice (unmilled) for longer shelf life"], season: "Dry season harvest", region: "North Central, North West" },
  { id: "ph5", crop: "Tomato", title: "Handling & Preservation", steps: ["Harvest at breaker stage (color change)", "Grade by size and ripeness", "Pack in ventilated crates", "Transport in cool vehicles"], storage: "12-15°C, 90% humidity", shelfLife: "Fresh: 1-2 weeks; Processed: 6-12 months", tips: ["Process into paste or puree to reduce post-harvest loss", "Avoid refrigeration below 10°C (causes chilling injury)", "Use ethylene absorbers for longer shelf life"], season: "Dry season (Nov-Mar)", region: "Northern Nigeria" },
  { id: "ph6", crop: "Cocoa", title: "Fermentation & Drying", steps: ["Harvest ripe pods (yellow/orange)", "Break pods within 5-7 days", "Ferment beans in heap or box for 5-7 days", "Sun dry to 7% moisture"], storage: "Jute bags in dry, ventilated space", shelfLife: "2+ years with proper storage", tips: ["Proper fermentation develops chocolate flavor", "Turn beans daily during fermentation", "Avoid drying on bare ground — use mats"], season: "Main crop (Oct-Dec), Light crop (Apr-Jun)", region: "South West, South East" },
];

export const experts: Expert[] = [
  { id: "e1", name: "Dr. Adebayo Ogunlade", specialty: "Crop Protection & Disease Management", location: "Ibadan, Oyo", experience: 15, rating: 4.9, verified: true, available: true, phone: "+234 802 345 6789", email: "adebayo.ogunlade@agricconnect.ng", bio: "Expert in integrated pest management and crop disease diagnostics with 15 years of field experience across Nigeria.", imageUrl: "/api/placeholder/200/200" },
  { id: "e2", name: "Hajia Fatima Sani", specialty: "Post-Harvest Technology", location: "Kano, Kano", experience: 12, rating: 4.8, verified: true, available: true, phone: "+234 803 456 7890", email: "fatima.sani@agricconnect.ng", bio: "Specialist in reducing post-harvest losses through improved storage and processing techniques for grains and produce.", imageUrl: "/api/placeholder/200/200" },
  { id: "e3", name: "Engr. Chidi Okonkwo", specialty: "Irrigation & Water Management", location: "Enugu, Enugu", experience: 10, rating: 4.7, verified: true, available: true, phone: "+234 804 567 8901", email: "chidi.okonkwo@agricconnect.ng", bio: "Agricultural engineer specializing in drip irrigation, water harvesting, and sustainable water management for smallholder farms.", imageUrl: "/api/placeholder/200/200" },
  { id: "e4", name: "Dr. Ngozi Eze", specialty: "Soil Science & Fertility", location: "Nsukka, Enugu", experience: 18, rating: 4.9, verified: true, available: false, phone: "+234 805 678 9012", email: "ngozi.eze@agricconnect.ng", bio: "Renowned soil scientist helping farmers optimize soil health, organic fertilization, and sustainable land management.", imageUrl: "/api/placeholder/200/200" },
  { id: "e5", name: "Malam Ibrahim Musa", specialty: "Livestock & Poultry", location: "Kaduna, Kaduna", experience: 20, rating: 4.6, verified: true, available: true, phone: "+234 806 789 0123", email: "ibrahim.musa@agricconnect.ng", bio: "Veterinary expert with decades of experience in livestock health, poultry management, and animal nutrition.", imageUrl: "/api/placeholder/200/200" },
  { id: "e6", name: "Mr. Olusegun Adeniyi", specialty: "Agribusiness & Market Access", location: "Lagos, Lagos", experience: 14, rating: 4.7, verified: true, available: true, phone: "+234 807 890 1234", email: "olusegun.adeniyi@agricconnect.ng", bio: "Agribusiness consultant helping farmers access markets, negotiate fair prices, and build sustainable cooperative networks.", imageUrl: "/api/placeholder/200/200" },
  { id: "e7", name: "Dr. Grace Okafor", specialty: "Climate-Smart Agriculture", location: "Abuja, FCT", experience: 11, rating: 4.8, verified: true, available: false, phone: "+234 808 901 2345", email: "grace.okafor@agricconnect.ng", bio: "Climate adaptation specialist promoting drought-resistant crops, conservation agriculture, and weather-smart farming.", imageUrl: "/api/placeholder/200/200" },
  { id: "e8", name: "Mr. Tunde Balogun", specialty: "Organic Farming & Certification", location: "Abeokuta, Ogun", experience: 9, rating: 4.5, verified: false, available: true, phone: "+234 809 012 3456", email: "tunde.balogun@agricconnect.ng", bio: "Passionate organic farming advocate helping farmers transition to organic methods and achieve certification.", imageUrl: "/api/placeholder/200/200" },
];

export const navItems = [
  { label: "Market Prices", href: "#market" },
  { label: "Buyers", href: "#buyers" },
  { label: "Disease Check", href: "#disease" },
  { label: "Farm Tracker", href: "#tracker" },
  { label: "Post-Harvest", href: "#postharvest" },
  { label: "Experts", href: "#experts" },
];

export const testimonials = [
  { id: "t1", name: "Emeka Okafor", location: "Enugu State", quote: "AgriConnect helped me sell my yam harvest at 40% above market price. The buyer matching is incredible!", rating: 5, crop: "Yam Farmer" },
  { id: "t2", name: "Aisha Bello", location: "Kano State", quote: "The disease diagnosis tool saved my tomato farm. I identified blight early and saved 80% of my crop.", rating: 5, crop: "Tomato Farmer" },
  { id: "t3", name: "Chief Peter Ade", location: "Oyo State", quote: "Post-harvest guides reduced my losses by 60%. My cassava now lasts months longer in storage.", rating: 5, crop: "Cassava Farmer" },
  { id: "t4", name: "Rebecca Yohanna", location: "Plateau State", quote: "Connecting with Dr. Adebayo through the platform helped me solve a mysterious disease affecting my maize.", rating: 5, crop: "Maize Farmer" },
];