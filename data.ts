
export interface RoomType {
  name: string;
  description: string;
  price: string;
  image: string;
}

export interface Accommodation {
  name: string;
  rating: number;
  reviews: number;
  location: string;
  description: string;
  image: string;
  amenities: string[];
  roomTypes: RoomType[];
}

export interface TravelTips {
  customs: string[];
  bestTime: string;
  packing: string[];
}

export interface DestinationData {
  id: number;
  name: string;
  location: string;
  country: string;
  image: string;
  description: string;
  longDescription: string;
  tags: string[];
  price: string;
  rating: number;
  reviews: number;
  duration: string;
  itinerary: { day: number; title: string; desc: string }[];
  accommodation: Accommodation;
  travelTips: TravelTips;
}

export const destinations: DestinationData[] = [
  {
    id: 1,
    name: "Santorini",
    location: "Santorini, Greece",
    country: "Greece",
    image: "https://picsum.photos/seed/santorini2/800/1200",
    description: "Experience the stunning sunsets and white-washed architecture of Santorini.",
    longDescription: "Santorini is one of the Cyclades islands in the Aegean Sea. It was devastated by a volcanic eruption in the 16th century BC, forever shaping its rugged landscape. The whitewashed, cubiform houses of its 2 principal towns, Fira and Oia, cling to cliffs above an underwater caldera (crater). They overlook the sea, small islands to the west and beaches made up of black, red and white lava pebbles.",
    tags: ["dramatic cliffs", "modern luxury", "The Aegean Sea"],
    price: "$2,500",
    rating: 4.9,
    reviews: 128,
    duration: "7 Days",
    itinerary: [
      { day: 1, title: "Arrival in Fira", desc: "Private transfer to your cliffside suite. Welcome dinner at sunset." },
      { day: 2, title: "Catamaran Cruise", desc: "Sail around the caldera, visit hot springs, and enjoy a BBQ on board." },
      { day: 3, title: "Wine Tasting", desc: "Visit three traditional wineries and taste the unique volcanic varietals." },
      { day: 4, title: "Oia Exploration", desc: "Guided photography tour of Oia's famous blue domes and hidden paths." },
      { day: 5, title: "Akrotiri & Red Beach", desc: "Explore the ancient Minoan Bronze Age settlement and relax on the unique Red Beach." },
      { day: 6, title: "Pyrgos & Profitis Ilias", desc: "Visit the highest point of the island and the traditional village of Pyrgos." },
      { day: 7, title: "Farewell Brunch", desc: "Enjoy a final Greek breakfast with caldera views before private transfer to the airport." }
    ],
    accommodation: {
      name: "Canaves Oia Epitome",
      rating: 5.0,
      reviews: 420,
      location: "Oia, Santorini",
      description: "Perched above the picturesque fishing town of Ammoudi, Canaves Oia Epitome invites you to experience the finest luxury accommodation in Santorini.",
      image: "https://picsum.photos/seed/hotel_santorini/1200/800",
      amenities: ["Infinity Pool", "Private Plunge Pools", "Fine Dining", "Spa & Wellness", "Butler Service", "Sunset Views"],
      roomTypes: [
        { name: "Honeymoon Suite", description: "Open-plan suite with private pool and sea view.", price: "+$0", image: "https://picsum.photos/seed/room_honeymoon/600/400" },
        { name: "Epitome Pool Villa", description: "Two-bedroom villa with large terrace and pool.", price: "+$800", image: "https://picsum.photos/seed/room_villa/600/400" },
        { name: "Aqua Retreat", description: "Secluded retreat with glass wall pool.", price: "+$1,200", image: "https://picsum.photos/seed/room_aqua/600/400" }
      ]
    },
    travelTips: {
        customs: ["Respect local dress codes in churches (cover shoulders/knees).", "Tipping is appreciated (5-10%) but not mandatory.", "Do not throw toilet paper in the bowl (bins provided)."],
        bestTime: "Late April to early November for warm weather. July-August are peak season.",
        packing: ["Comfortable walking shoes for cobblestones.", "High SPF sunscreen and sunglasses.", "Light jacket for windy evenings.", "Power adapter (Type C/F)."]
    }
  },
  {
    id: 2,
    name: "Kyoto",
    location: "Kyoto, Japan",
    country: "Japan",
    image: "https://picsum.photos/seed/kyoto/800/1200",
    description: "Immerse yourself in the ancient traditions, temples, and cherry blossoms of Kyoto.",
    longDescription: "Kyoto, once the capital of Japan, is a city on the island of Honshu. It's famous for its numerous classical Buddhist temples, as well as gardens, imperial palaces, Shinto shrines and traditional wooden houses. It’s also known for formal traditions such as kaiseki dining, consisting of multiple courses of precise dishes, and geisha, female entertainers often found in the Gion district.",
    tags: ["culture", "history", "nature"],
    price: "$3,200",
    rating: 4.8,
    reviews: 96,
    duration: "10 Days",
    itinerary: [
      { day: 1, title: "Arrive in Kyoto", desc: "Check into your traditional Ryokan. Tea ceremony welcome." },
      { day: 2, title: "Kinkaku-ji & Arashiyama", desc: "Visit the Golden Pavilion and walk through the bamboo grove." },
      { day: 3, title: "Gion District", desc: "Evening walking tour of Geisha districts and private Kaiseki dinner." },
      { day: 4, title: "Fushimi Inari", desc: "Early morning hike through the thousands of vermilion torii gates." },
      { day: 5, title: "Nara Day Trip", desc: "Express train to Nara Park to see the giant Buddha and friendly deer." },
      { day: 6, title: "Cultural Immersion", desc: "Private calligraphy class followed by a visit to Kiyomizu-dera temple." },
      { day: 7, title: "Philosopher's Path", desc: "A reflective walk along the cherry tree-lined canal visiting Silver Pavilion." },
      { day: 8, title: "Osaka Day Trip", desc: "Short train ride to Osaka for a street food tour in Dotonbori." },
      { day: 9, title: "Nishiki Market", desc: "Culinary exploration of 'Kyoto's Kitchen' and souvenir shopping." },
      { day: 10, title: "Departure", desc: "Private transfer to Kansai International Airport." }
    ],
    accommodation: {
      name: "The Ritz-Carlton Kyoto",
      rating: 4.9,
      reviews: 315,
      location: "Nakagyo Ward, Kyoto",
      description: "Built on the banks of the Kamogawa River, this luxury hotel offers panoramic views of the Higashiyama mountains and blends traditional Japanese aesthetics with modern luxury.",
      image: "https://picsum.photos/seed/hotel_kyoto/1200/800",
      amenities: ["Onsen", "Zen Garden", "Michelin Dining", "Cultural Activities", "River Views", "Concierge"],
      roomTypes: [
        { name: "Deluxe Garden View", description: "Spacious room overlooking the Zen garden.", price: "+$0", image: "https://picsum.photos/seed/room_garden/600/400" },
        { name: "Luxury River View", description: "Panoramic views of the Kamogawa river.", price: "+$500", image: "https://picsum.photos/seed/room_river/600/400" },
        { name: "Garden Terrace Suite", description: "Private terrace with a traditional Japanese garden.", price: "+$1,500", image: "https://picsum.photos/seed/room_terrace/600/400" }
      ]
    },
    travelTips: {
        customs: ["Remove shoes when entering homes, temples, and some restaurants.", "Do not eat or drink while walking in public.", "Bow politely when greeting; handshakes are less common."],
        bestTime: "Spring (March-May) for cherry blossoms and Autumn (October-November) for foliage.",
        packing: ["Slip-on shoes for easy removal.", "Conservative clothing for temple visits.", "Portable Wi-Fi or SIM card.", "Cash (Yen) as many small shops don't take cards."]
    }
  },
  {
    id: 3,
    name: "Serengeti",
    location: "Serengeti, Tanzania",
    country: "Tanzania",
    image: "https://picsum.photos/seed/safari/800/1200",
    description: "Witness the Great Migration and unparalleled wildlife in the plains of the Serengeti.",
    longDescription: "The Serengeti ecosystem is a geographical region in Africa, spanning northern Tanzania. The protected area within the region includes approximately 30,000 km² of land, including the Serengeti National Park and several game reserves. It is best known for its huge herds of plains animals (especially wildebeests, gazelles, and zebras), and it is the only place in Africa where vast land-animal migrations still take place.",
    tags: ["wildlife", "adventure", "safari"],
    price: "$4,500",
    rating: 5.0,
    reviews: 84,
    duration: "9 Days",
    itinerary: [
      { day: 1, title: "Fly to Serengeti", desc: "Light aircraft flight to the bush airstrip. Afternoon game drive." },
      { day: 2, title: "The Great Migration", desc: "Full day tracking the herds across the plains." },
      { day: 3, title: "Balloon Safari", desc: "Sunrise hot air balloon ride followed by a champagne breakfast." },
      { day: 4, title: "Ngorongoro Crater", desc: "Day trip to the crater floor to spot rhinos and lions." },
      { day: 5, title: "Maasai Village", desc: "Cultural visit to a local boma to learn about Maasai traditions." },
      { day: 6, title: "Walking Safari", desc: "Guided bush walk with armed rangers to see small flora and fauna." },
      { day: 7, title: "Northern Serengeti", desc: "Drive to the Mara River to potentially witness river crossings." },
      { day: 8, title: "Bush Dinner", desc: "Private dinner under the stars with traditional storytelling." },
      { day: 9, title: "Final Game Drive", desc: "Morning drive to spot any elusive leopards before flight home." }
    ],
    accommodation: {
      name: "Four Seasons Safari Lodge",
      rating: 5.0,
      reviews: 512,
      location: "Serengeti National Park",
      description: "Deep within the Serengeti, this lodge offers an elevated perspective on the wild, featuring a watering hole frequented by elephants.",
      image: "https://picsum.photos/seed/hotel_safari/1200/800",
      amenities: ["Infinity Pool", "Discovery Centre", "Spa", "Boma Grill", "Game Drives", "Kids Club"],
      roomTypes: [
        { name: "Savannah Room", description: "Contemporary comfort with private balcony.", price: "+$0", image: "https://picsum.photos/seed/room_savannah/600/400" },
        { name: "Horizon Room", description: "Upper floor views of the plains.", price: "+$400", image: "https://picsum.photos/seed/room_horizon/600/400" },
        { name: "Terrace Suite", description: "Private pool overlooking the watering hole.", price: "+$1,800", image: "https://picsum.photos/seed/room_terrace_suite/600/400" }
      ]
    },
    travelTips: {
        customs: ["Always ask for permission before taking photos of local people.", "Maintain silence and distance near wildlife.", "Jambo is the universal greeting."],
        bestTime: "June to October (Dry Season) for the best wildlife viewing and the Great Migration.",
        packing: ["Neutral colored clothing (Khaki/Green) to blend in.", "Binoculars and good camera zoom.", "Strong insect repellent.", "Warm layers for early morning game drives."]
    }
  },
  {
    id: 4,
    name: "Maldives",
    location: "Maldives, Ocean",
    country: "Maldives",
    image: "https://picsum.photos/seed/maldives/800/1200",
    description: "Relax in overwater bungalows surrounded by crystal clear turquoise waters.",
    longDescription: "The Maldives, officially the Republic of Maldives, is a small archipelagic state in South Asia, situated in the Arabian Sea of the Indian Ocean. It lies southwest of Sri Lanka and India, about 700 kilometres (430 mi) from the Asian continent's mainland. The chain of 26 atolls stretches from Ihavandhippolhu Atoll in the north to Addu Atoll in the south.",
    tags: ["beach", "luxury", "romance"],
    price: "$5,000",
    rating: 4.9,
    reviews: 210,
    duration: "6 Days",
    itinerary: [
      { day: 1, title: "Seaplane Transfer", desc: "Scenic flight to your private island resort." },
      { day: 2, title: "Underwater Spa", desc: "Relaxing treatments with a view of the coral reef." },
      { day: 3, title: "Private Sandbank", desc: "Picnic lunch on a secluded sandbank in the middle of the ocean." },
      { day: 4, title: "Sunset Cruise", desc: "Dolphin watching cruise with cocktails and canapés." },
      { day: 5, title: "Marine Biology Tour", desc: "Snorkel with the resident marine biologist to plant coral." },
      { day: 6, title: "Departure", desc: "Final dip in the ocean before speedboat transfer to Male." }
    ],
    accommodation: {
      name: "Soneva Jani",
      rating: 4.9,
      reviews: 189,
      location: "Noonu Atoll",
      description: "A collection of Water Villas and Island Sanctuaries set within a lagoon of crystal clear waters, fringed by pristine beaches and blanketed in lush tropical greenery.",
      image: "https://picsum.photos/seed/hotel_maldives/1200/800",
      amenities: ["Water Slides", "Retractable Roofs", "Cinema Paradiso", "Observatory", "Chocolate Room", "Personal Butler"],
      roomTypes: [
        { name: "Water Retreat", description: "One bedroom water villa with slide.", price: "+$0", image: "https://picsum.photos/seed/room_water/600/400" },
        { name: "Island Reserve", description: "Beachfront luxury with private gardens.", price: "+$1,000", image: "https://picsum.photos/seed/room_island/600/400" },
        { name: "2 Bedroom Water Retreat", description: "Expansive villa for families.", price: "+$2,500", image: "https://picsum.photos/seed/room_2bed/600/400" }
      ]
    },
    travelTips: {
        customs: ["Dress modestly when visiting local inhabited islands.", "Alcohol is strictly prohibited outside of resort islands.", "Public displays of affection are frowned upon on local islands."],
        bestTime: "November to April (Dry Monsoon) for the best weather and visibility.",
        packing: ["Swimwear and cover-ups.", "Reef-safe sunscreen to protect coral.", "Underwater camera or GoPro.", "Flip-flops (many resorts are 'barefoot luxury')."]
    }
  },
  {
    id: 5,
    name: "Paris",
    location: "Paris, France",
    country: "France",
    image: "https://picsum.photos/seed/paris/800/1200",
    description: "The city of lights, love, and art, offering timeless elegance and sophistication.",
    longDescription: "Paris, France's capital, is a major European city and a global center for art, fashion, gastronomy and culture. Its 19th-century cityscape is crisscrossed by wide boulevards and the River Seine. Beyond such landmarks as the Eiffel Tower and the 12th-century, Gothic Notre-Dame cathedral, the city is known for its cafe culture and designer boutiques along the Rue du Faubourg Saint-Honoré.",
    tags: ["city", "culture", "fashion", "gastronomy"],
    price: "$3,800",
    rating: 4.8,
    reviews: 350,
    duration: "6 Days",
    itinerary: [
      { day: 1, title: "Arrival & Eiffel Tower", desc: "Private check-in and VIP access to the Eiffel Tower summit at sunset." },
      { day: 2, title: "Louvre Private Tour", desc: "After-hours private guided tour of the Louvre museum." },
      { day: 3, title: "Versailles", desc: "Exclusive day trip to the Palace of Versailles with access to private apartments." },
      { day: 4, title: "Seine Dinner Cruise", desc: "Gourmet dinner cruise along the Seine river viewing illuminated monuments." },
      { day: 5, title: "Montmartre & Art", desc: "Walking tour of the artistic district and Sacré-Cœur basilica." },
      { day: 6, title: "Fashion & Departure", desc: "Personal shopping experience in Le Marais before departure." }
    ],
    accommodation: {
      name: "The Peninsula Paris",
      rating: 4.9,
      reviews: 215,
      location: "19 Avenue Kléber, Paris",
      description: "Ideally situated near the Arc de Triomphe and the Champs-Élysées, The Peninsula Paris sits in the heart of Paris with some of the city's most famous monuments, museums and luxury shopping districts just steps away.",
      image: "https://picsum.photos/seed/hotel_paris/1200/800",
      amenities: ["Rooftop Restaurant", "Spa", "Indoor Pool", "Chauffeur Service", "Luxury Shopping", "Historic Architecture"],
      roomTypes: [
        { name: "Deluxe Room", description: "Elegant room with dressing area.", price: "+$0", image: "https://picsum.photos/seed/room_paris_deluxe/600/400" },
        { name: "Grand Premier Suite", description: "Spacious suite with high ceilings.", price: "+$900", image: "https://picsum.photos/seed/room_paris_suite/600/400" },
        { name: "Rooftop Garden Suite", description: "Private terrace with Eiffel Tower views.", price: "+$2,200", image: "https://picsum.photos/seed/room_paris_rooftop/600/400" }
      ]
    },
    travelTips: {
        customs: ["Always say 'Bonjour' when entering a shop or restaurant.", "Keep your volume down in public spaces.", "Don't rush your meals; dining is a leisure activity."],
        bestTime: "April to June or September to November to avoid the summer crowds.",
        packing: ["Chic, smart-casual clothing (avoid athletic wear).", "Comfortable walking shoes.", "A classic trench coat.", "Universal adapter."]
    }
  },
  {
    id: 6,
    name: "Bora Bora",
    location: "Bora Bora, French Polynesia",
    country: "French Polynesia",
    image: "https://picsum.photos/seed/borabora/800/1200",
    description: "A small South Pacific island northwest of Tahiti, popular for its luxury resorts.",
    longDescription: "Bora Bora is a small South Pacific island northwest of Tahiti in French Polynesia. Surrounded by sand-fringed motus (islets) and a turquoise lagoon protected by a coral reef, it’s known for its scuba diving. It's also a popular luxury resort destination where some guest bungalows are perched over the water on stilts. At the island's center rises Mt. Otemanu, a 727m dormant volcano.",
    tags: ["beach", "honeymoon", "diving"],
    price: "$6,500",
    rating: 5.0,
    reviews: 156,
    duration: "8 Days",
    itinerary: [
      { day: 1, title: "Lagoon Arrival", desc: "Private boat transfer to your resort across the turquoise lagoon." },
      { day: 2, title: "Shark & Ray Snorkel", desc: "Swim with blacktip reef sharks and stingrays in their natural habitat." },
      { day: 3, title: "4x4 Island Tour", desc: "Explore the interior of the island and WWII cannons." },
      { day: 4, title: "Polynesian Dinner", desc: "Traditional feast with fire dancing and local music." },
      { day: 5, title: "Jet Ski Adventure", desc: "Circle the entire island on a guided jet ski tour." },
      { day: 6, title: "Spa & Wellness", desc: "Full body treatment using local monoi oil and vanilla." },
      { day: 7, title: "Private Motu Picnic", desc: "Boat trip to a tiny uninhabited islet for a romantic lunch." },
      { day: 8, title: "Departure", desc: "Last boat ride to the airport with lei farewell." }
    ],
    accommodation: {
      name: "Four Seasons Bora Bora",
      rating: 5.0,
      reviews: 580,
      location: "Motu Tehotu, Bora Bora",
      description: "Surrounded by sand-fringed islets and an outer coral reef that encloses a turquoise lagoon, this resort offers overwater bungalows with views of Mount Otemanu.",
      image: "https://picsum.photos/seed/hotel_borabora/1200/800",
      amenities: ["Private Beach", "Lagoon Sanctuary", "Spa", "Tennis Courts", "Water Sports", "Kids For All Seasons"],
      roomTypes: [
        { name: "Beach View Overwater", description: "Views of the beach and lagoon.", price: "+$0", image: "https://picsum.photos/seed/room_bora_beach/600/400" },
        { name: "Mountain View Overwater", description: "Unobstructed views of Mt. Otemanu.", price: "+$1,200", image: "https://picsum.photos/seed/room_bora_mountain/600/400" },
        { name: "Beachfront Villa Estate", description: "Private stretch of white sand beach.", price: "+$3,500", image: "https://picsum.photos/seed/room_bora_estate/600/400" }
      ]
    },
    travelTips: {
        customs: ["Tipping is not standard practice in French Polynesia.", "Remove hats and sunglasses when speaking to someone.", "French and Tahitian are the main languages."],
        bestTime: "May to October is the dry season with lower humidity.",
        packing: ["Reef shoes for coral protection.", "High-quality snorkel gear.", "Lightweight rain jacket (tropical showers happen).", "Plenty of swimwear."]
    }
  },
  {
    id: 7,
    name: "Machu Picchu",
    location: "Cusco Region, Peru",
    country: "Peru",
    image: "https://picsum.photos/seed/machupicchu/800/1200",
    description: "An Incan citadel set high in the Andes Mountains in Peru.",
    longDescription: "Machu Picchu is an Incan citadel set high in the Andes Mountains in Peru, above the Urubamba River valley. Built in the 15th century and later abandoned, it’s renowned for its sophisticated dry-stone walls that fuse huge blocks without the use of mortar, intriguing buildings that play on astronomical alignments and panoramic views. Its exact former use remains a mystery.",
    tags: ["history", "adventure", "hiking", "wonders"],
    price: "$2,900",
    rating: 4.9,
    reviews: 410,
    duration: "8 Days",
    itinerary: [
      { day: 1, title: "Acclimatization in Cusco", desc: "Explore the historic capital of the Inca Empire." },
      { day: 2, title: "Sacred Valley", desc: "Visit Pisac market and Ollantaytambo fortress." },
      { day: 3, title: "Hiram Bingham Train", desc: "Luxury train ride to Aguas Calientes with gourmet lunch." },
      { day: 4, title: "Machu Picchu Sunrise", desc: "Private guided tour of the citadel at dawn before the crowds." },
      { day: 5, title: "Huayna Picchu Hike", desc: "Challenging hike for a bird's eye view of the ruins." },
      { day: 6, title: "Maras & Moray", desc: "Visit the stunning salt mines and agricultural terraces." },
      { day: 7, title: "Cusco City Tour", desc: "Visit San Pedro Market and the Qorikancha Temple." },
      { day: 8, title: "Departure", desc: "Transfer to Cusco airport for your flight home." }
    ],
    accommodation: {
      name: "Sanctuary Lodge",
      rating: 4.8,
      reviews: 230,
      location: "Machu Picchu, Peru",
      description: "The only hotel located right at the entrance to Machu Picchu, giving you unrivaled access to the ancient citadel from early morning to late afternoon.",
      image: "https://picsum.photos/seed/hotel_machu/1200/800",
      amenities: ["Unrivaled Access", "Orchid Garden", "Fine Dining", "Relaxation Area", "Cultural Classes", "Mountain Views"],
      roomTypes: [
        { name: "Standard Room", description: "Cozy room with eco-friendly design.", price: "+$0", image: "https://picsum.photos/seed/room_machu_std/600/400" },
        { name: "Mountain View", description: "Views of the surrounding Huayna Picchu.", price: "+$400", image: "https://picsum.photos/seed/room_machu_mtn/600/400" },
        { name: "Suite with Terrace", description: "Private terrace for stargazing.", price: "+$900", image: "https://picsum.photos/seed/room_machu_suite/600/400" }
      ]
    },
    travelTips: {
        customs: ["Ask permission before photographing locals, especially those in traditional dress.", "Coca tea is legal and helps with altitude sickness.", "Haggling is common in markets."],
        bestTime: "May to September (Dry Season) for the best trekking conditions.",
        packing: ["Layers for changing temperatures.", "Sturdy hiking boots.", "Rain poncho.", "Sun hat and strong sunscreen (high altitude sun is strong)."]
    }
  },
  {
    id: 8,
    name: "Reykjavik",
    location: "Reykjavik, Iceland",
    country: "Iceland",
    image: "https://picsum.photos/seed/iceland/800/1200",
    description: "Land of fire and ice, featuring geysers, waterfalls, and the northern lights.",
    longDescription: "Reykjavik, on the coast of Iceland, is the country's capital and largest city. It bears the distinction of being the world's northernmost capital of a sovereign state. Nearby is the Blue Lagoon geothermal spa, and the city is a base for tours to the Golden Circle's geysers and waterfalls. It is home to the National and Saga museums, tracing Iceland’s Viking history.",
    tags: ["nature", "adventure", "aurora", "wellness"],
    price: "$3,600",
    rating: 4.8,
    reviews: 190,
    duration: "7 Days",
    itinerary: [
      { day: 1, title: "Blue Lagoon", desc: "Relax in the milky blue geothermal waters upon arrival." },
      { day: 2, title: "Golden Circle", desc: "Private super jeep tour of Thingvellir, Geysir, and Gullfoss." },
      { day: 3, title: "South Coast Glaciers", desc: "Snowmobiling on a glacier and visiting black sand beaches." },
      { day: 4, title: "Northern Lights Hunt", desc: "Guided evening tour to spot the Aurora Borealis (seasonal)." },
      { day: 5, title: "Snaefellsnes Peninsula", desc: "Full day tour to the 'Iceland in Miniature' peninsula." },
      { day: 6, title: "Whale Watching", desc: "Luxury yacht cruise from Reykjavik harbor to see humpbacks." },
      { day: 7, title: "Departure", desc: "Explore Reykjavik's Hallgrímskirkja before airport transfer." }
    ],
    accommodation: {
      name: "The Retreat at Blue Lagoon",
      rating: 5.0,
      reviews: 310,
      location: "Grindavík, Iceland",
      description: "Built into the volcanic earth and surrounded by the mineral-rich waters of the Blue Lagoon, this luxury resort offers a transformative spa experience.",
      image: "https://picsum.photos/seed/hotel_iceland/1200/800",
      amenities: ["Private Lagoon", "Subterranean Spa", "Moss Restaurant", "Yoga", "Morning Hike", "Geothermal Water"],
      roomTypes: [
        { name: "Moss Junior Suite", description: "Views of the volcanic horizon covered in moss.", price: "+$0", image: "https://picsum.photos/seed/room_iceland_moss/600/400" },
        { name: "Lagoon Suite", description: "Private access to the lagoon from your terrace.", price: "+$1,500", image: "https://picsum.photos/seed/room_iceland_lagoon/600/400" },
        { name: "Blue Lagoon Suite", description: "Expansive suite with private spa.", price: "+$3,000", image: "https://picsum.photos/seed/room_iceland_suite/600/400" }
      ]
    },
    travelTips: {
        customs: ["Always shower naked before entering public pools (strict rule).", "Tap water is some of the purest in the world; don't buy bottled.", "Tipping is not expected."],
        bestTime: "September to March for Northern Lights; June to August for Midnight Sun.",
        packing: ["Thermal base layers.", "Waterproof and windproof outer shell.", "Swimsuit (for hot springs).", "Sleep mask (if visiting in summer)."]
    }
  }
];
