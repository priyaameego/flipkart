import type { Product, CategoryItem, Banner, DealRail, TgifDeal, ShopByCategoryTile } from '../types';
import { CATEGORY_TILES_PRODUCTS } from './categoryProductsData';

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'mobiles',
    name: 'Mobiles & Tablets',
    iconImage: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=150&q=80',
    featuredTag: 'Flagship Fest',
    subcategories: ['Apple', 'Samsung', 'OnePlus', 'Realme', 'Xiaomi', 'Motorola', 'Mobile Accessories'],
    columns: [
      {
        sections: [
          {
            heading: 'Flagship Smartphones',
            items: ['Samsung Galaxy S24 Ultra', 'Apple iPhone 16 Pro', 'Apple iPhone 15', 'Google Pixel 9 Pro', 'OnePlus 12 5G', 'Xiaomi 14 Ultra']
          },
          {
            heading: 'AI-Powered Mobiles',
            items: ['Galaxy AI Studio', 'Gemini Nano Phones', 'Periscope Zoom Beasts']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Performance & 5G',
            items: ['Realme 12 Pro+ 5G', 'Nothing Phone (2a)', 'POCO X6 Pro 5G', 'Motorola Edge 50 Pro', 'Vivo V30 Series', 'iQOO Neo 9 Pro']
          },
          {
            heading: 'Budget 5G Store',
            items: ['Under ₹10,000', 'Under ₹15,000', 'Under ₹20,000']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Tablets & iPads',
            items: ['Apple iPad Air M2', 'Apple iPad 10th Gen', 'Samsung Galaxy Tab S9', 'Xiaomi Pad 6', 'Lenovo Tab P12', 'OnePlus Pad 2']
          },
          {
            heading: 'Tablet Accessories',
            items: ['Apple Pencil & Stylus', 'Smart Keyboard Folios', 'Tempered Glass for Tabs']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Mobile Accessories',
            items: ['Fast GaN Chargers 65W+', '20,000mAh Power Banks', 'Type-C Braided Cables', 'MagSafe Cases & Covers', 'Tempered Glass Protectors', 'Car Mobile Mounts']
          },
          {
            heading: 'Audio Adapters',
            items: ['DAC Type-C Adapters', 'Selfie Sticks & Gimbals']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Smartwatches',
            items: ['Apple Watch Series 10', 'Samsung Galaxy Watch 6', 'Noise ColorFit Ultra', 'boAt Storm Call', 'Fire-Boltt Phoenix', 'Fastrack Reflex']
          },
          {
            heading: 'TrendKart Assured Care',
            items: ['Complete Mobile Protection', 'Screen Damage Warranty', 'Trade-in Exchange Bonus']
          }
        ]
      }
    ]
  },
  {
    id: 'fashion',
    name: 'Fashion',
    iconImage: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=150&q=80',
    featuredTag: 'Min 60% Off',
    subcategories: ["Men's Wear", "Women's Ethnic", "Women's Western", 'Footwear', 'Watches & Bags', 'Kids Fashion'],
    columns: [
      {
        sections: [
          {
            heading: 'Indian & Fusion Wear',
            items: ['Kurtas & Suits', 'Kurtis, Tunics & Tops', 'Sarees & Silk Jacquard', 'Ethnic Wear Sets', 'Leggings, Salwars & Churidars', 'Skirts & Palazzos', 'Dress Materials', 'Lehenga Cholis', 'Dupattas & Shawls', 'Jackets & Shrugs']
          },
          {
            heading: 'Belts, Scarves & More',
            items: ['Embroidered Dupattas', 'Silk Scarves', 'Ethnic Waist Belts']
          },
          {
            heading: 'Watches & Wearables',
            items: ['Rose Gold Analog Watches', 'Smart Bands for Women']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Western Wear',
            items: ['Dresses & Gowns', 'Tops & Blouses', 'T-shirts & Polos', 'Denim Jeans', 'Trousers & Capris', 'Shorts & Skirts', 'Co-ord Sets', 'Playsuits & Dungarees', 'Jumpsuits', 'Sweaters & Sweatshirts', 'Jackets & Winter Coats', 'Blazers & Waistcoats']
          },
          {
            heading: 'Plus Size & Maternity',
            items: ['Plus Size Kurtas & Tops', 'Maternity Dresses', 'Feeding Kurtis']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Footwear & Shoes',
            items: ['Flats & Kolhapuris', 'Casual Sneakers', 'Heels & Wedges', 'Boots & Ankle Boots', 'Sports Shoes & Trainers', 'Floaters & Slides', 'Leather Formal Shoes']
          },
          {
            heading: 'Sports & Active Wear',
            items: ['Gym Tights & Leggings', 'Track Pants', 'Sports Bras', 'Quick-Dry T-Shirts']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Lingerie & Sleepwear',
            items: ['T-shirt & Bralette Bras', 'Cotton Briefs & Panties', 'Shapewear Bodysuits', 'Sleepwear & Loungewear', 'Swimwear & Beachwear', 'Camisoles & Thermals']
          },
          {
            heading: 'Beauty & Personal Care',
            items: ['Matte Lipsticks', 'Foundation & Compact', 'Skincare Serums', 'Luxury Perfumes']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Jewellery & Luggage',
            items: ['Fashion Jewellery', 'Fine Gold Plated Sets', 'Earrings & Jhumkas', 'Handbags & Sling Bags', 'Totes & Wallets', 'Cabin & Check-in Trolleys']
          },
          {
            heading: 'Top Fashion Brands',
            items: ["Levi's", 'Puma', 'Allen Solly', 'Biba', 'W for Woman', 'Manyavar', 'Nike']
          }
        ]
      }
    ]
  },
  {
    id: 'electronics',
    name: 'Electronics',
    iconImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=150&q=80',
    featuredTag: 'Best Deals',
    subcategories: ['Audio & Headphones', 'Cameras', 'Laptops', 'Gaming', 'Smart Wearables', 'Storage Devices'],
    columns: [
      {
        sections: [
          {
            heading: 'Audio & Sound',
            items: ['Sony Active Noise Cancelling', 'boAt True Wireless Airdopes', 'JBL Portable Bluetooth Speakers', 'Dolby Atmos Soundbars', 'Apple AirPods Pro', 'Studio Monitor Headphones']
          },
          {
            heading: 'Party Speakers',
            items: ['RGB Party Speakers', 'Karaoke Microphones', 'Home Audio Towers']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Laptops & Computing',
            items: ['Apple MacBook Air M3/M2', 'ASUS ROG & TUF Gaming', 'HP Pavilion Thin & Light', 'Lenovo IdeaPad Slim', 'Dell Inspiron 15', 'Intel Core Ultra AI Laptops']
          },
          {
            heading: 'Peripherals',
            items: ['Wireless Mouse & Keyboards', 'Monitors 144Hz - 240Hz', 'All-in-One Ink Tank Printers']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Cameras & Drones',
            items: ['Sony Alpha Full Frame Mirrorless', 'Canon EOS Digital SLRs', 'GoPro HERO 12 Action Camera', 'DJI Osmo Pocket & Gimbals', 'Studio Ring Lights & Softboxes', 'Carbon Fiber Tripods']
          },
          {
            heading: 'Lenses & Filters',
            items: ['50mm Prime Lenses', 'Zoom Telephoto', 'UV Filters & Cleaning Kits']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Gaming & Consoles',
            items: ['Sony PlayStation 5 Slim', 'Xbox Series X & Series S', 'Nintendo Switch OLED', 'Mechanical RGB Keyboards', 'Wireless Pro Gaming Mice', 'Ergonomic Gaming Chairs']
          },
          {
            heading: 'Gaming Accessories',
            items: ['DualSense Controllers', 'VR Headsets', 'High Speed HDMI 2.1 Cables']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Storage & Networking',
            items: ['Portable SSDs 1TB - 2TB', 'SanDisk Dual Drive Pen Drives', 'High Speed MicroSDXC Cards', 'Wi-Fi 6 Gigabit Routers', 'USB-C Multiport Hubs', 'External Hard Drives 4TB']
          },
          {
            heading: 'Smart Home Gadgets',
            items: ['Smart Security Cameras', 'Smart Plugs & Sockets', 'Mesh Wi-Fi Systems']
          }
        ]
      }
    ]
  },
  {
    id: 'appliances',
    name: 'TV & Appliances',
    iconImage: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=150&q=80',
    featuredTag: 'Summer Special',
    subcategories: ['Air Conditioners', 'Refrigerators', 'Washing Machines', 'Microwaves', 'Kitchen Appliances'],
    columns: [
      {
        sections: [
          {
            heading: 'Televisions',
            items: ['55 & 65-inch 4K Smart TVs', 'OLED & QLED Displays', 'Samsung The Frame TV', 'LG OLED evo Series', 'Sony Bravia Google TVs', 'Budget 43-inch Full HD TVs']
          },
          {
            heading: 'TV Audio & Accessories',
            items: ['Wall Mount Brackets', 'Streaming Sticks 4K', 'Surround Sound Soundbars']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Air Conditioners',
            items: ['1.5 Ton 5-Star Inverter ACs', '1 Ton Compact Bedroom ACs', '2 Ton Heavy Duty Split ACs', 'Hot & Cold All-Weather ACs', 'Voltas, Daikin & LG Dual Inverter', 'Copper Condenser ACs']
          },
          {
            heading: 'Cooling Essentials',
            items: ['Desert Air Coolers', 'Tower Fans & BLDC Ceiling Fans', 'Free Standard Installation Deals']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Refrigerators',
            items: ['Frost Free Double Door', 'Side by Side Multi-Door', 'Single Door Direct Cool', 'Bottom Mount Refrigerators', 'Convertible 5-in-1 Modes', 'LG, Samsung & Godrej Inverter']
          },
          {
            heading: 'Coolers & Freezers',
            items: ['Deep Freezers 200L+', 'Mini Fridges for Bedrooms', 'Voltage Stabilizers']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Washing Machines',
            items: ['Front Load Fully Automatic', 'Top Load Inverter Smart Wash', 'Semi-Automatic Twin Tub', 'Washer Dryer Combos', 'Bosch, IFB & LG Steam Wash', 'In-built Heater Models']
          },
          {
            heading: 'Laundry & Dish care',
            items: ['Dishwashers 14 Place Settings', 'Clothes Dryers', 'Anti-Vibration Machine Stands']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Kitchen Appliances',
            items: ['750W & 1000W Heavy Mixer Grinders', 'Digital Air Fryers 5L+', 'Convection Microwave Ovens', 'Electric Kettles 1.8L', 'Induction Cooktops 2000W', 'RO + UV Water Purifiers']
          },
          {
            heading: 'Appliance Brands',
            items: ['Prestige', 'Philips', 'Bajaj', 'Havells', 'Kent RO', 'Morphy Richards']
          }
        ]
      }
    ]
  },
  {
    id: 'home',
    name: 'Home & Furniture',
    iconImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=150&q=80',
    featuredTag: 'Furniture Bonanza',
    subcategories: ['Living Room', 'Kitchen & Dining', 'Bed & Mattress', 'Home Decor', 'Lighting', 'Tools & Hardware'],
    columns: [
      {
        sections: [
          {
            heading: 'Living Room Furniture',
            items: ['3+2 Fabric & Leatherette Sofas', 'L-Shaped Sectional Couches', 'Solid Sheesham Coffee Tables', 'TV Units with Cable Management', 'Engineered Wood Shoe Racks', 'Display Bookcases & Shelves']
          },
          {
            heading: 'Accent Seating',
            items: ['Lounge Recliners', 'Pouffes & Ottomans', 'Rocking Chairs']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Bedroom & Sleep',
            items: ['Wakefit Memory Foam Mattresses', 'Orthopaedic Spine Care 8-inch', 'Solid Wood King & Queen Beds', 'Hydraulic Storage Beds', 'Wardrobes with Full Mirrors', 'Dressing Tables with Stools']
          },
          {
            heading: 'Bedding Essentials',
            items: ['100% Pure Cotton Bed Sheets', 'Microfiber Comforters', 'Memory Foam Pillows']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Kitchen & Dining',
            items: ['Solid Sheesham 6-Seater Dining Sets', 'Compact 4-Seater Dining Tables', 'Granite Finish Non-Stick Cookware', 'Stainless Steel Tri-Ply Pressure Cookers', 'Opalware Dinner Sets', 'Airtight Glass Storage Jars']
          },
          {
            heading: 'Kitchen Organizers',
            items: ['Multipurpose Spice Racks', 'Cutlery Trays', 'Sink Dish Drainers']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Home Decor & Lighting',
            items: ['Luxury Wall Clocks', 'Blackout Eyelet Curtains', 'Traditional Hand-Tufted Rugs', 'Canvas Wall Paintings & Framed Art', 'Scented Soy Wax Candles', 'Ceramic Planters & Indoor Plants']
          },
          {
            heading: 'Lamps & Fixtures',
            items: ['Modern Arc Floor Lamps', 'LED Pendant Ceiling Lights', 'Warm Ambient Table Lamps']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Home Office & Study',
            items: ['High Back Ergonomic Mesh Chairs', 'Motorized Height Adjustable Desks', 'Spacious Study Desks with Drawers', 'Desk Organizers & Monitor Risers', 'Whiteboards & Bulletin Boards', 'Cable Sleeves & Management']
          },
          {
            heading: 'Tools & Home Utilities',
            items: ['Drill Kits & Tool Sets', 'Aluminum Step Ladders', 'High Pressure Car Washers']
          }
        ]
      }
    ]
  },
  {
    id: 'grocery',
    name: 'Grocery & Staples',
    iconImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=150&q=80',
    featuredTag: 'Super Saver',
    subcategories: ['Daily Staples', 'Snacks & Beverages', 'Dairy & Eggs', 'Personal Care', 'Household Care'],
    columns: [
      {
        sections: [
          {
            heading: 'Daily Staples',
            items: ['Chakki Fresh Whole Wheat Atta', 'Royal Basmati Rice 5kg', 'Toor, Moong & Chana Dals', 'Fortune Refined Sunflower Oil', 'Pure Cow Desi Ghee 1L', 'Tata Iodized Salt & Sugar']
          },
          {
            heading: 'Organic & Millets',
            items: ['Ragi & Jowar Flour', 'Organic Cold Pressed Mustard Oil', 'Brown Rice & Quinoa']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Snacks & Beverages',
            items: ['Tata Tea Gold 1kg Pouch', 'Nescafe Classic Instant Coffee', 'Oat & Digestive Biscuits', 'California Jumbo Almonds', 'Roasted Salted Cashews', 'Dark Cocoa Chocolates']
          },
          {
            heading: 'Breakfast Specials',
            items: ['Rolled Oats & Muesli', 'Peanut Butter Crunchy', 'Honey & Pancake Syrups']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Personal Care & Hygiene',
            items: ['Nourishing Body Wash & Soaps', 'Anti-Hairfall Shampoos', 'Sensodyne & Colgate Toothpastes', 'Hydrating Skin Moisturizers', 'Shaving Foams & Gillette Blades']
          },
          {
            heading: 'Wellness & Nutrition',
            items: ['Chyawanprash & Immunity Boosters', 'Multivitamins & Omega 3', 'Protein Whey Powders']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Household & Cleaning',
            items: ['Surf Excel & Ariel Matic Liquids', 'Comfort Fabric Conditioners', 'Vim Dishwash Gel Lemon', 'Lizol Disinfectant Floor Cleaner', 'Harpic Toilet Cleaner Power Plus', 'Biodegradable Garbage Bags']
          },
          {
            heading: 'Fresheners & Repellents',
            items: ['Godrej Aer Room Sprays', 'Odonil Bathroom Blocks', 'All Out & Good Knight Refills']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Spices & Seasonings',
            items: ['Everest & MDH Blended Masalas', 'Kashmiri Red Chilli Powder', 'Pure Turmeric & Coriander Powders', 'Green Cardamom & Whole Cloves', 'Kasuri Methi & Hing']
          },
          {
            heading: 'Grocery Privileges',
            items: ['SuperCoin 4X Rewards', 'Next Morning 7 AM Delivery', '₹1 Deals on First Order']
          }
        ]
      }
    ]
  },
  {
    id: 'beauty',
    name: 'Beauty & Toys',
    iconImage: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=150&q=80',
    featuredTag: 'Top Brands',
    subcategories: ['Skincare', 'Makeup', 'Fragrances', 'Baby Care', 'Toys & Board Games', 'Sports & Fitness'],
    columns: [
      {
        sections: [
          {
            heading: 'Skincare Essentials',
            items: ['SPF 50+ Matte Sunscreens', '10% Niacinamide & Vitamin C Serums', 'Hyaluronic Acid Gel Moisturizers', 'Gentle Salicylic Face Wash', 'Under Eye Creams', 'Hydrating Sheet Masks']
          },
          {
            heading: 'Dermatologist Brands',
            items: ['Cetaphil', 'The Derma Co', 'Minimalist', 'Neutrogena']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Makeup & Glam',
            items: ['Long Lasting Liquid Matte Lipsticks', 'Full Coverage Weightless Foundation', 'Smudge-proof Intense Black Kajal', 'Volumizing Waterproof Mascara', 'Compact Face Powders', 'Eyeshadow & Highlighter Palettes']
          },
          {
            heading: 'Nail & Lip Care',
            items: ['Gel Shine Nail Enamels', 'Tinted Lip Balms with SPF']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Fragrances & Grooming',
            items: ['Long Lasting Eau De Parfum for Men', 'Floral & Citrus Perfumes for Women', 'Refreshing All-Day Body Deodorants', 'Beard Oils & Trimmer Kits', 'Electric Hair Dryers & Straighteners']
          },
          {
            heading: 'Luxury Scents',
            items: ['Titan Skinn', 'Jaguar', 'Davidoff Cool Water', 'Guess']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Baby Care Essentials',
            items: ['Pampers All Round Protection Diapers', 'Alcohol-Free Soft Baby Wipes', 'Gentle Baby Shampoo & Wash', 'Diaper Rash Creams', 'BPA-Free Feeding Bottles', 'Baby Strollers & Prams']
          },
          {
            heading: 'Moms & Newborn',
            items: ['Stretch Mark Oils', 'Breast Pumps & Nursing Pads']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Toys & Games',
            items: ['Remote Control Racing Cars', 'Lego Building Blocks & STEM Sets', 'Monopoly & Classic Board Games', 'Soft Plush Toys & Teddy Bears', 'Art & Craft Pottery Kits', 'Outdoor Cricket & Badminton Sets']
          },
          {
            heading: 'Kids Learning',
            items: ['Wooden Puzzles', 'Smart Interactive Books', 'Kids Scooters & Tricycles']
          }
        ]
      }
    ]
  },
  {
    id: 'travel',
    name: 'Travel & Flights',
    iconImage: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=150&q=80',
    featuredTag: 'Zero Convenience Fee',
    subcategories: ['Flight Tickets', 'Hotel Bookings', 'Bus Tickets', 'Holiday Packages'],
    columns: [
      {
        sections: [
          {
            heading: 'Flight Bookings',
            items: ['Domestic Flights (IndiGo, Air India)', 'International Flight Deals', 'Zero Convenience Fee on First Booking', 'Student & Senior Citizen Discounts']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Hotels & Stays',
            items: ['Budget & Luxury Hotels', 'Resorts & Villas', 'Free Cancellation Hotels', 'Pay at Hotel Stays']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Bus & Trains',
            items: ['AC Sleeper & Volvo Buses', 'IRCTC Authorized Train Bookings', 'Live Bus Tracking']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Holiday Packages',
            items: ['Goa Weekend Getaways', 'Himachal & Kashmir Tours', 'Kerala Backwaters', 'Dubai & Thailand Packages']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Travel Essentials',
            items: ['Luggage Trolley Sets', 'Neck Pillows & Eye Masks', 'Travel Adapters & Organizers', 'Forex & Travel Insurance']
          }
        ]
      }
    ]
  },
  {
    id: 'two-wheelers',
    name: 'Two Wheelers',
    iconImage: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=150&q=80',
    featuredTag: 'Electric Revolution',
    subcategories: ['Electric Scooters', 'Petrol Scooters', 'Motorcycles', 'Riding Helmets & Gear'],
    columns: [
      {
        sections: [
          {
            heading: 'Electric Scooters',
            items: ['Ola S1 Pro & S1 Air', 'Ather 450X & 450S', 'TVS iQube Electric', 'Bajaj Chetak Electric', 'Hero Vida V1 Pro']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Petrol Scooters & Bikes',
            items: ['Honda Activa 6G', 'TVS Jupiter 125', 'Suzuki Access 125', 'Yamaha FZ-S', 'Royal Enfield Hunter 350', 'Bajaj Pulsar N160']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Riding Safety Gear',
            items: ['DOT & ISI Certified Helmets', 'Armored Riding Jackets', 'All-Weather Riding Gloves', 'Knee & Elbow Guards', 'Reflective Rain Suits']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Vehicle Accessories',
            items: ['Waterproof Bike Covers', 'Mobile Holders with Fast Chargers', 'Disc Brake Alarms & GPS Trackers', 'Tubeless Tyre Inflators', 'Chain Lube & Cleaning Sprays']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Exclusive EV Privileges',
            items: ['State Subsidy Assistance', 'Home Test Ride Booking', 'Instant Loan Approval from 6.99%', 'Exchange Old Two-Wheeler']
          }
        ]
      }
    ]
  }
];

export const HERO_BANNERS: Banner[] = [
  {
    id: 'banner-1',
    title: 'THE BIG BILLION DAYS SALE',
    subtitle: 'India’s Biggest Online Festival',
    tagline: 'Lowest Prices of the Season Guaranteed',
    discount: 'Up to 80% Off + 10% Instant Bank Discount',
    buttonText: 'SHOP THE SALE',
    category: 'electronics',
    bgColor: 'from-blue-700 via-blue-800 to-indigo-950',
    bgGradient: 'bg-gradient-to-r',
    accentColor: '#ff9f00',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'banner-2',
    title: 'FLAGSHIP SMARTPHONE FEST',
    subtitle: 'Next-Gen AI Mobiles & Camera Beasts',
    tagline: 'Samsung S24 Ultra, iPhone 15 & OnePlus 12',
    discount: 'Starting ₹29,999* | Extra ₹12,000 Off on Exchange',
    buttonText: 'EXPLORE MOBILES',
    category: 'mobiles',
    bgColor: 'from-violet-900 via-purple-900 to-slate-900',
    bgGradient: 'bg-gradient-to-r',
    accentColor: '#00d2ff',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02560?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'banner-3',
    title: 'SUMMER COOLING DAYS',
    subtitle: 'Convertible Inverter ACs & Double-Door Fridges',
    tagline: 'Top Brands: LG, Daikin, Voltas, Godrej',
    discount: 'Flat 45% Off + Free Standard Installation',
    buttonText: 'BEAT THE HEAT',
    category: 'appliances',
    bgColor: 'from-sky-700 via-teal-800 to-emerald-950',
    bgGradient: 'bg-gradient-to-r',
    accentColor: '#10b981',
    image: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'banner-4',
    title: 'TRENDS OF BHARAT: FASHION',
    subtitle: 'Authentic Ethnic, Premium Western & Footwear',
    tagline: "Levi's, Biba, Puma, Allen Solly, Manyavar",
    discount: 'Min. 60% Off | Buy 2 Get Extra 15% Off',
    buttonText: 'UPGRADE WARDROBE',
    category: 'fashion',
    bgColor: 'from-rose-800 via-amber-900 to-amber-950',
    bgGradient: 'bg-gradient-to-r',
    accentColor: '#f59e0b',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80'
  }
];

export const PRODUCTS: Product[] = [
  ...CATEGORY_TILES_PRODUCTS,
  // Mobiles
  {
    id: 'mob-1',
    title: 'Samsung Galaxy S24 Ultra 5G (Titanium Gray, 256 GB)',
    brand: 'Samsung',
    category: 'mobiles',
    subCategory: 'Samsung',
    price: 119999,
    originalPrice: 134999,
    discountPercentage: 11,
    rating: 4.6,
    ratingCount: 18450,
    reviewCount: 2310,
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=500&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
    ],
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 11 AM',
    specs: ['12 GB RAM | 256 GB ROM', '17.27 cm (6.8 inch) Dynamic AMOLED 2X', '200MP + 50MP + 12MP + 10MP | 12MP Front', '5000 mAh AI Battery', 'Snapdragon 8 Gen 3 Processor'],
    bankOffer: 'Extra ₹10,000 Off on HDFC Credit Card',
    tag: 'Flagship Beast',
    badge: 'Deal of the Day',
    inStock: true
  },
  {
    id: 'mob-2',
    title: 'Apple iPhone 15 (Blue, 128 GB)',
    brand: 'Apple',
    category: 'mobiles',
    subCategory: 'Apple',
    price: 65999,
    originalPrice: 79900,
    discountPercentage: 17,
    rating: 4.7,
    ratingCount: 65240,
    reviewCount: 4890,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=500&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80'
    ],
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 2 PM',
    specs: ['128 GB ROM', '15.49 cm (6.1 inch) Super Retina XDR Display', '48MP + 12MP | 12MP Front Camera', 'A16 Bionic Chip, 6 Core Processor', 'Dynamic Island & USB-C'],
    bankOffer: '₹4,000 Instant Discount on SBI Cards',
    tag: 'Trending Choice',
    badge: 'Top Rated',
    inStock: true
  },
  {
    id: 'mob-3',
    title: 'OnePlus 12R (Iron Gray, 16GB RAM, 256GB Storage)',
    brand: 'OnePlus',
    category: 'mobiles',
    subCategory: 'OnePlus',
    price: 42999,
    originalPrice: 45999,
    discountPercentage: 7,
    rating: 4.5,
    ratingCount: 32410,
    reviewCount: 3120,
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: '2 Days',
    specs: ['16 GB RAM | 256 GB ROM', '17.22 cm (6.78 inch) 120Hz ProXDR AMOLED', '50MP Sony IMX890 Camera', '5500 mAh Battery with 100W SUPERVOOC', 'Snapdragon 8 Gen 2'],
    bankOffer: '₹2,000 Off on ICICI Credit Cards',
    tag: 'Performance King',
    inStock: true
  },
  {
    id: 'mob-4',
    title: 'Realme 12 Pro+ 5G (Submarine Blue, 256 GB)',
    brand: 'Realme',
    category: 'mobiles',
    subCategory: 'Realme',
    price: 28999,
    originalPrice: 34999,
    discountPercentage: 17,
    rating: 4.4,
    ratingCount: 22100,
    reviewCount: 1980,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 5 PM',
    specs: ['8 GB RAM | 256 GB ROM', '64MP Periscope Portrait Camera', '120Hz Curved AMOLED Display', '67W SUPERVOOC Charge', 'Luxury Watch Design'],
    bankOffer: 'Extra ₹1,500 Off with Axis Bank',
    tag: 'Periscope Camera',
    inStock: true
  },

  // Electronics & Audio
  {
    id: 'elec-1',
    title: 'Sony WH-1000XM5 Wireless Active Noise Cancelling Headphones',
    brand: 'Sony',
    category: 'electronics',
    subCategory: 'Audio & Headphones',
    price: 26990,
    originalPrice: 34990,
    discountPercentage: 23,
    rating: 4.7,
    ratingCount: 14200,
    reviewCount: 1850,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80'
    ],
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 11 AM',
    specs: ['Industry Leading ANC with 8 Microphones', '30 Hours Battery Life with Quick Charge', 'Speak-to-Chat & Multipoint Connection', 'Crystal Clear Hands-Free Calling'],
    bankOffer: 'Flat ₹2,500 Off on All Bank Credit Cards',
    tag: 'Audiophile Grade',
    badge: 'Top Pick',
    inStock: true
  },
  {
    id: 'elec-2',
    title: 'Apple MacBook Air M2 - (8 GB/256 GB SSD/macOS Monterey)',
    brand: 'Apple',
    category: 'electronics',
    subCategory: 'Laptops',
    price: 84990,
    originalPrice: 99900,
    discountPercentage: 15,
    rating: 4.8,
    ratingCount: 9840,
    reviewCount: 1120,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 12 PM',
    specs: ['Apple M2 Chip with 8-core CPU', '34.54 cm (13.6-inch) Liquid Retina Display', 'Up to 18 Hours Battery Life', '1080p FaceTime HD Camera', '1.24 kg Ultra-thin Aluminium Body'],
    bankOffer: 'Extra ₹5,000 Off on HDFC Credit Card',
    tag: 'Bestselling Laptop',
    badge: 'Mega Offer',
    inStock: true
  },
  {
    id: 'elec-3',
    title: 'boAt Airdopes 141 with 42H Playtime & Low Latency Mode',
    brand: 'boAt',
    category: 'electronics',
    subCategory: 'Audio & Headphones',
    price: 999,
    originalPrice: 4490,
    discountPercentage: 78,
    rating: 4.2,
    ratingCount: 489200,
    reviewCount: 42100,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 6 PM',
    specs: ['42 Hours Total Playback', 'ENx Noise Cancellation Technology', 'BEAST Mode for Super Low Latency', 'ASAP Fast Charge: 5 mins = 75 mins'],
    bankOffer: 'Buy 2 Get 5% Off',
    tag: 'Over 5 Lakh Bought',
    badge: 'Super Deal',
    inStock: true
  },
  {
    id: 'elec-4',
    title: 'Samsung 138 cm (55 inch) Ultra HD (4K) Curved Smart Tizen TV',
    brand: 'Samsung',
    category: 'appliances',
    subCategory: 'Air Conditioners',
    price: 43990,
    originalPrice: 68900,
    discountPercentage: 36,
    rating: 4.5,
    ratingCount: 16780,
    reviewCount: 1980,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: '3 Days',
    specs: ['Crystal Processor 4K UHD', 'PurColor Vibrant Display', '20W Dolby Digital Plus Audio', 'Q-Symphony Audio Integration', 'Voice Assistants Built-in'],
    bankOffer: '₹3,000 Off on ICICI & HDFC Cards',
    tag: 'Cinema at Home',
    inStock: true
  },

  // Appliances
  {
    id: 'app-1',
    title: 'LG 242 L Frost Free Double Door 3 Star Refrigerator',
    brand: 'LG',
    category: 'appliances',
    subCategory: 'Refrigerators',
    price: 25990,
    originalPrice: 37990,
    discountPercentage: 32,
    rating: 4.4,
    ratingCount: 19420,
    reviewCount: 2210,
    image: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 4 PM',
    specs: ['Smart Inverter Compressor: 10 Year Warranty', 'Door Cooling+ Technology', 'Auto Smart Connect with Home Inverter', 'Toughened Glass Shelves'],
    bankOffer: 'Extra ₹1,500 Off with SBI Cards',
    tag: 'Energy Saver',
    inStock: true
  },
  {
    id: 'app-2',
    title: 'Voltas 1.5 Ton 5 Star Split Inverter AC - White',
    brand: 'Voltas',
    category: 'appliances',
    subCategory: 'Air Conditioners',
    price: 36990,
    originalPrice: 67990,
    discountPercentage: 46,
    rating: 4.3,
    ratingCount: 38200,
    reviewCount: 4500,
    image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: '2 Days',
    specs: ['1.5 Ton 5 Star Energy Efficient Rating', 'Adjustable 4-in-1 Cooling Modes', '100% Copper Condenser with Anti-Corrosive Blue Fins', 'Cools even at 52°C ambient temp'],
    bankOffer: 'Free Standard Installation worth ₹1,499',
    tag: 'Summer Bestseller',
    badge: 'Hot Deal',
    inStock: true
  },
  {
    id: 'app-3',
    title: 'Prestige Iris 750 Watt Mixer Grinder with 3 Stainless Steel Jars',
    brand: 'Prestige',
    category: 'appliances',
    subCategory: 'Kitchen Appliances',
    price: 2999,
    originalPrice: 6295,
    discountPercentage: 52,
    rating: 4.2,
    ratingCount: 154000,
    reviewCount: 16800,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 8 PM',
    specs: ['750 W Heavy Duty Motor', '3 Stainless Steel Multipurpose Jars + 1 Juicer Jar', 'Overload Protection Switch', 'Ergonomic Handle Grip'],
    bankOffer: '10% Cashback on Axis Bank Credit Card',
    tag: 'Kitchen Essential',
    inStock: true
  },

  // Fashion
  {
    id: 'fash-1',
    title: "Levi's Men Slim Fit Washed Blue Denim Jeans",
    brand: "Levi's",
    category: 'fashion',
    subCategory: "Men's Wear",
    price: 1899,
    originalPrice: 3999,
    discountPercentage: 53,
    rating: 4.3,
    ratingCount: 42100,
    reviewCount: 3200,
    image: 'https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 1 PM',
    specs: ['99% Cotton, 1% Elastane Stretch Fabric', 'Slim Fit with Mid Rise Waist', 'Zip Fly with Button Closure', 'Machine Wash Friendly'],
    bankOffer: 'Buy 2 Get Flat ₹300 Off',
    tag: 'Original Denim',
    inStock: true
  },
  {
    id: 'fash-2',
    title: 'Puma Velocity Nitro 3 Lightweight Running Shoes for Men',
    brand: 'Puma',
    category: 'fashion',
    subCategory: 'Footwear',
    price: 4999,
    originalPrice: 10999,
    discountPercentage: 55,
    rating: 4.5,
    ratingCount: 8900,
    reviewCount: 940,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 11 AM',
    specs: ['NITRO Advanced Foam Midsole', 'PUMAGRIP High-Traction Rubber Outsole', 'Engineered Mesh Breathable Upper', 'Reflective Accents for Night Running'],
    bankOffer: 'Extra 10% Off via UPI Payment',
    tag: 'Pro Marathon',
    badge: 'Popular',
    inStock: true
  },
  {
    id: 'fash-3',
    title: 'Kanjeevaram Pure Zari Soft Silk Saree with Blouse Piece',
    brand: 'Samyakk',
    category: 'fashion',
    subCategory: "Women's Ethnic",
    price: 3299,
    originalPrice: 8999,
    discountPercentage: 63,
    rating: 4.6,
    ratingCount: 14200,
    reviewCount: 1650,
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80'
    ],
    fAssured: true,
    freeDelivery: true,
    deliveryDate: '2 Days',
    specs: ['Pure Soft Silk with Jacquard Weaving', 'Traditional Floral & Paisley Motif Zari Border', 'Saree Length: 5.5 m | Blouse: 0.8 m', 'Ideal for Festive & Wedding Celebrations'],
    bankOffer: 'Flat ₹500 Off with Code: UTSAV500',
    tag: 'Festive Bestseller',
    inStock: true
  },
  {
    id: 'fash-4',
    title: 'Allen Solly Men Solid Casual Slim Fit Cotton Shirt',
    brand: 'Allen Solly',
    category: 'fashion',
    subCategory: "Men's Wear",
    price: 1149,
    originalPrice: 2299,
    discountPercentage: 50,
    rating: 4.2,
    ratingCount: 31200,
    reviewCount: 2840,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 7 PM',
    specs: ['100% Premium Combed Cotton', 'Spread Collar & Curved Hemline', 'Signature Solly Stag Embroidered Crest', 'Regular Pre-washed Comfort'],
    bankOffer: 'Special Price Get at ₹999 on 2+ items',
    tag: 'Smart Casuals',
    inStock: true
  },

  // Home & Furniture
  {
    id: 'home-1',
    title: 'Wakefit Orthopaedic Memory Foam 6-Inch Queen Size Mattress',
    brand: 'Wakefit',
    category: 'home',
    subCategory: 'Bed & Mattress',
    price: 10499,
    originalPrice: 18999,
    discountPercentage: 45,
    rating: 4.6,
    ratingCount: 84200,
    reviewCount: 11300,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: '3 Days',
    specs: ['High Resilience Next-Gen Memory Foam', 'Ergonomic 7-Zone Spine Alignment', 'Breathable Removable Zipper Cover', '10 Years Manufacturer Warranty'],
    bankOffer: '₹1,000 Instant Discount on Debit Cards',
    tag: 'Over 10 Lakh Sleepers',
    badge: 'Best Comfort',
    inStock: true
  },
  {
    id: 'home-2',
    title: 'Solid Sheesham Wood 6 Seater Dining Table with Chairs',
    brand: 'Home Centre',
    category: 'home',
    subCategory: 'Living Room',
    price: 24999,
    originalPrice: 48990,
    discountPercentage: 49,
    rating: 4.4,
    ratingCount: 4620,
    reviewCount: 520,
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=500&q=80',
    fAssured: false,
    freeDelivery: true,
    deliveryDate: '4 Days',
    specs: ['100% Genuine Seasoned Sheesham Wood', 'Warm Honey Teak Lacquer Finish', 'Cushioned Ergonomic Dining Chairs', 'Free Carpentry Assembly by Technician'],
    bankOffer: 'No Cost EMI from ₹2,083/month',
    tag: 'Pure Hardwood',
    inStock: true
  },

  // Beauty & Grocery
  {
    id: 'gro-1',
    title: 'Tata Tea Gold Leaf Tea 1 kg Pouch with Gentle Rolled Leaves',
    brand: 'Tata Tea',
    category: 'grocery',
    subCategory: 'Snacks & Beverages',
    price: 499,
    originalPrice: 650,
    discountPercentage: 23,
    rating: 4.5,
    ratingCount: 96400,
    reviewCount: 8200,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 8 AM',
    specs: ['100% CTC Tea with 15% Long Rolled Leaves', 'Rich Aroma & Golden Appearance', 'Blended by Master Tea Tasters'],
    bankOffer: '5% Cashback on ICICI Bank Credit Card',
    tag: 'Daily Morning Chai',
    inStock: true
  },
  {
    id: 'gro-2',
    title: 'Fortune Sunlite Refined Sunflower Oil 5 L Canister',
    brand: 'Fortune',
    category: 'grocery',
    subCategory: 'Daily Staples',
    price: 685,
    originalPrice: 890,
    discountPercentage: 23,
    rating: 4.4,
    ratingCount: 52300,
    reviewCount: 4100,
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 8 AM',
    specs: ['Enriched with Vitamins A & D', 'Light & Digestible Cooking Oil', 'Good for Heart Health & High Smoke Point'],
    bankOffer: 'Grocery SuperCoin 4X Reward',
    tag: 'Staple Essential',
    inStock: true
  },
  {
    id: 'fash-5',
    title: 'Manyavar Men Embroidered Silk Blend Kurta & Churidar Set',
    brand: 'Manyavar',
    category: 'fashion',
    subCategory: "Men's Ethnic",
    price: 2999,
    originalPrice: 6999,
    discountPercentage: 57,
    rating: 4.6,
    ratingCount: 12400,
    reviewCount: 1420,
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 2 PM',
    specs: ['Silk Blend Fabric with Mandarin Collar', 'Includes Kurta with Churidar Pyjama', 'Ideal for Weddings & Festive Celebrations', 'Dry Clean Only'],
    bankOffer: 'Flat ₹300 Off on HDFC Credit Cards',
    tag: 'Festive Bestseller',
    inStock: true
  },
  {
    id: 'fash-6',
    title: 'Van Heusen Men Navy Blue Slim Fit Formal Trousers',
    brand: 'Van Heusen',
    category: 'fashion',
    subCategory: 'Office Wear',
    price: 1699,
    originalPrice: 2999,
    discountPercentage: 43,
    rating: 4.3,
    ratingCount: 8900,
    reviewCount: 940,
    image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 4 PM',
    specs: ['Poly-Viscose Blend with Stretch', 'Flat Front Slim Fit Profile', 'Wrinkle Resistant Finish', 'Machine Washable'],
    bankOffer: '10% Instant Discount on Axis Cards',
    tag: 'Executive Formal',
    inStock: true
  },
  {
    id: 'fash-7',
    title: 'Nike Dri-FIT Men Running & Active Training T-Shirt',
    brand: 'Nike',
    category: 'fashion',
    subCategory: 'Activewear',
    price: 1295,
    originalPrice: 2195,
    discountPercentage: 41,
    rating: 4.5,
    ratingCount: 24500,
    reviewCount: 2890,
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 11 AM',
    specs: ['Dri-FIT Sweat Wicking Technology', '100% Recycled Polyester Mesh', 'Standard Relaxed Fit', 'Reflective Swoosh Logo'],
    bankOffer: 'Special Combo Deal Buy 2 Get 10% Off',
    tag: 'Pro Athlete',
    inStock: true
  },
  {
    id: 'fash-8',
    title: 'HRX High-Waisted Seamless Gym Leggings & Sports Bra Set',
    brand: 'HRX',
    category: 'fashion',
    subCategory: 'Activewear',
    price: 1399,
    originalPrice: 3499,
    discountPercentage: 60,
    rating: 4.4,
    ratingCount: 16700,
    reviewCount: 1820,
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 3 PM',
    specs: ['Rapid-Dry Moisture Wicking Fabric', '4-Way Stretch Compression Fit', 'Squat-Proof Non-See-Through Knit', 'Removable Padded Cups'],
    bankOffer: 'Extra ₹100 Off with SuperCoins',
    tag: 'Top Rated Fitness',
    inStock: true
  },
  {
    id: 'fash-9',
    title: 'Biba Women Printed Pure Cotton Western Flared Dress',
    brand: 'Biba',
    category: 'fashion',
    subCategory: "Women's Western",
    price: 2199,
    originalPrice: 4999,
    discountPercentage: 56,
    rating: 4.5,
    ratingCount: 11400,
    reviewCount: 1230,
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: '2 Days',
    specs: ['100% Breathable Cambric Cotton', 'V-Neck with Button Placket', 'Tiered Flared Hemline', 'Hand Wash Recommended'],
    bankOffer: 'Flat ₹200 Off on UPI Payments',
    tag: 'Summer Breeze',
    inStock: true
  },
  {
    id: 'fash-10',
    title: 'Marks & Spencer Pure Cotton Striped Loungewear Pyjama Set',
    brand: 'Marks & Spencer',
    category: 'fashion',
    subCategory: 'Loungewear',
    price: 1799,
    originalPrice: 3999,
    discountPercentage: 55,
    rating: 4.6,
    ratingCount: 7800,
    reviewCount: 890,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 1 PM',
    specs: ['100% Super Combed Soft Cotton', 'Elasticated Drawstring Waistband', 'Dual Side Pockets', 'Ultra-Soft Night Comfort'],
    bankOffer: 'Buy 2 Sets Get Flat ₹400 Off',
    tag: 'Luxury Comfort',
    inStock: true
  },
  {
    id: 'fash-11',
    title: 'Jockey Men Combed Cotton Solid Boxers (Pack of 2)',
    brand: 'Jockey',
    category: 'fashion',
    subCategory: 'Innerwear',
    price: 699,
    originalPrice: 999,
    discountPercentage: 30,
    rating: 4.5,
    ratingCount: 135000,
    reviewCount: 14200,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 11 AM',
    specs: ['100% Premium Combed Cotton', 'Comfort Waistband with Soft Brushed Backing', 'Side Pockets for Utility', 'Tagless Comfort'],
    bankOffer: 'Pack of 2 Value Offer',
    tag: 'Everyday Essential',
    inStock: true
  },
  {
    id: 'fash-12',
    title: 'Zivame Padded Wirefree Floral Lace Lingerie Set',
    brand: 'Zivame',
    category: 'fashion',
    subCategory: 'Lingerie',
    price: 999,
    originalPrice: 2499,
    discountPercentage: 60,
    rating: 4.3,
    ratingCount: 22100,
    reviewCount: 2310,
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 5 PM',
    specs: ['Wirefree Seamless Molded Cups', 'Delicate Scalloped Floral Lace', 'Adjustable Shoulder Straps', 'Matching Low-Rise Brief Included'],
    bankOffer: 'Discreet Packaging Guaranteed',
    tag: 'Bestseller Lingerie',
    inStock: true
  },
  {
    id: 'fash-13',
    title: 'Titan Neo Analog Silver Dial Stainless Steel Watch for Men',
    brand: 'Titan',
    category: 'fashion',
    subCategory: 'Watches',
    price: 3495,
    originalPrice: 6995,
    discountPercentage: 50,
    rating: 4.6,
    ratingCount: 41200,
    reviewCount: 4560,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80'
    ],
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 12 PM',
    specs: ['Quartz Movement with Date Display', 'Mineral Glass Scratch-Resistant Crystal', '50m Water Resistance (5 ATM)', '2 Years International Warranty'],
    bankOffer: 'Extra ₹350 Off with SBI Bank Card',
    tag: 'Timeless Classic',
    inStock: true
  },
  {
    id: 'fash-14',
    title: 'Metro Women Metallic Ankle Strap Block Heels',
    brand: 'Metro',
    category: 'fashion',
    subCategory: 'Footwear',
    price: 1890,
    originalPrice: 3790,
    discountPercentage: 50,
    rating: 4.4,
    ratingCount: 9400,
    reviewCount: 1020,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80'
    ],
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 4 PM',
    specs: ['Cushioned Insole for Extended Wear', '2.5 Inch Sturdy Block Heel', 'Adjustable Buckle Ankle Strap', 'Anti-Slip Textured Rubber Sole'],
    bankOffer: 'Special Party Season Price',
    tag: 'Party Footwear',
    inStock: true
  },
  {
    id: 'fash-15',
    title: 'Lavie Betula Women Dual Tone Structured Tote Handbag',
    brand: 'Lavie',
    category: 'fashion',
    subCategory: 'Handbags',
    price: 1499,
    originalPrice: 3990,
    discountPercentage: 62,
    rating: 4.5,
    ratingCount: 38200,
    reviewCount: 4200,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80'
    ],
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 2 PM',
    specs: ['Premium Faux Leather with Textured Grain', 'Spacious Multi-Compartment Interior', 'Detachable Adjustable Sling Strap', 'Golden Metallic Hardware'],
    bankOffer: 'Extra 10% Off on Pre-paid Orders',
    tag: 'Trendy Tote',
    inStock: true
  },
  {
    id: 'fash-16',
    title: 'Tommy Hilfiger Genuine Leather Reversible Belt & Wallet Combo',
    brand: 'Tommy Hilfiger',
    category: 'fashion',
    subCategory: 'Accessories',
    price: 2199,
    originalPrice: 4999,
    discountPercentage: 56,
    rating: 4.6,
    ratingCount: 18700,
    reviewCount: 2100,
    image: 'https://images.unsplash.com/photo-1606503803006-2591b65e0843?auto=format&fit=crop&w=600&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80'
    ],
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 11 AM',
    specs: ['100% Genuine Full Grain Italian Leather', 'Reversible Black & Brown Twist Buckle', 'Bifold Wallet with RFID Protection', 'Packaged in Signature Gift Box'],
    bankOffer: 'Perfect Gift for Him',
    tag: 'Luxury Leather',
    inStock: true
  },
  {
    id: 'fash-17',
    title: 'GIVA 925 Sterling Silver Zircon Heart Pendant Necklace',
    brand: 'GIVA',
    category: 'fashion',
    subCategory: 'Jewellery',
    price: 1799,
    originalPrice: 3999,
    discountPercentage: 55,
    rating: 4.7,
    ratingCount: 28900,
    reviewCount: 3410,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80'
    ],
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 12 PM',
    specs: ['Hallmarked 925 Sterling Silver', 'AAA+ Quality Sparkling Zircon Stones', 'Rhodium E-Coat to Prevent Tarnishing', 'Comes with Authenticity Certificate'],
    bankOffer: 'Free Jewellery Care Kit Included',
    tag: 'Pure Silver',
    inStock: true
  },
  {
    id: 'fash-18',
    title: 'ALL - The Plus Size Store Printed Georgette Maxi Dress',
    brand: 'ALL Plus Size',
    category: 'fashion',
    subCategory: 'Plus Size',
    price: 1899,
    originalPrice: 4299,
    discountPercentage: 56,
    rating: 4.4,
    ratingCount: 6500,
    reviewCount: 720,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: '2 Days',
    specs: ['Tailored Fit for Curvy Silhouettes (2XL - 7XL)', 'Lightweight Flowy Floral Georgette', 'Elasticated Smocked Waistband', 'Full Cotton Inner Lining'],
    bankOffer: 'Size Exchange Free of Cost',
    tag: 'Inclusive Elegance',
    inStock: true
  },
  {
    id: 'fash-19',
    title: 'U.S. Polo Assn. Kids Cotton Denim Shirt & Chino Shorts Combo',
    brand: 'U.S. Polo Assn.',
    category: 'fashion',
    subCategory: 'Kids Fashion',
    price: 1299,
    originalPrice: 2899,
    discountPercentage: 55,
    rating: 4.5,
    ratingCount: 14200,
    reviewCount: 1540,
    image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 6 PM',
    specs: ['100% Breathable Soft Cotton', 'Skin-Friendly Bio-Washed Fabric', 'Adjustable Inner Waist Elastic', 'Durable Double Stitched Seams'],
    bankOffer: 'Buy 2 Kids Outfits Get 15% Off',
    tag: 'Kids Festive',
    inStock: true
  },
  {
    id: 'beauty-1',
    title: 'Minimalist 10% Niacinamide Face Serum with Zinc PCA 30ml',
    brand: 'Minimalist',
    category: 'beauty',
    subCategory: 'Skincare',
    price: 569,
    originalPrice: 599,
    discountPercentage: 5,
    rating: 4.6,
    ratingCount: 148000,
    reviewCount: 18400,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 11 AM',
    specs: ['Pure Fermented Niacinamide (Vitamin B3)', 'Regulates Excess Sebum & Clears Blemishes', 'Fragrance-Free & Non-Comedogenic', 'Suitable for All Skin Types'],
    bankOffer: 'Buy 2 Serums Get Flat ₹100 Off',
    tag: 'Cult Favourite',
    inStock: true
  },
  {
    id: 'beauty-2',
    title: 'Maybelline New York Super Stay Matte Ink Liquid Lipstick',
    brand: 'Maybelline',
    category: 'beauty',
    subCategory: 'Makeup',
    price: 489,
    originalPrice: 699,
    discountPercentage: 30,
    rating: 4.5,
    ratingCount: 215000,
    reviewCount: 26800,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 11 AM',
    specs: ['Up to 16 Hours Transfer-Proof Wear', 'Highly Pigmented Matte Finish', 'Unique Arrow Precision Applicator', 'Non-Drying Liquid Formula'],
    bankOffer: 'Special Beauty Festive Price',
    tag: '16H Transferproof',
    inStock: true
  },
  {
    id: 'beauty-3',
    title: 'Bombay Shaving Company Precision 6-Blade Safety Razor Kit',
    brand: 'Bombay Shaving Co',
    category: 'beauty',
    subCategory: 'Grooming',
    price: 899,
    originalPrice: 1799,
    discountPercentage: 50,
    rating: 4.4,
    ratingCount: 31200,
    reviewCount: 3450,
    image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 1 PM',
    specs: ['Engineered in Germany with Swedish Steel Blades', 'Lubricating Aloe Vera & Vitamin E Strip', 'Ergonomic Weighted Metal Handle', 'Includes 4 Replacement Cartridges'],
    bankOffer: 'Free Shaving Foam worth ₹199',
    tag: 'Barbershop Close',
    inStock: true
  },
  {
    id: 'beauty-4',
    title: 'Titan Skinn Raw Eau De Parfum for Men - 100 ml',
    brand: 'Titan Skinn',
    category: 'beauty',
    subCategory: 'Fragrances',
    price: 2150,
    originalPrice: 2695,
    discountPercentage: 20,
    rating: 4.6,
    ratingCount: 54200,
    reviewCount: 6100,
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 3 PM',
    specs: ['French Fine Fragrance Crafted by Olivier Pescheux', 'Crisp Citrus & Bergamot Top Notes', 'Warm Woody Patchouli & Gaiac Wood Base', 'Long Lasting 12+ Hours Sillage'],
    bankOffer: '10% Cashback on Axis Bank Credit Card',
    tag: 'Signature Scent',
    inStock: true
  },
  {
    id: 'beauty-5',
    title: 'Dove Hair Fall Rescue Shampoo 1L & Conditioner Combo',
    brand: 'Dove',
    category: 'beauty',
    subCategory: 'Haircare',
    price: 649,
    originalPrice: 1199,
    discountPercentage: 46,
    rating: 4.5,
    ratingCount: 178000,
    reviewCount: 19500,
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 8 AM',
    specs: ['Formulated with Nutrilock Actives', 'Deeply Nourishes Damaged Hair Cuticles', 'Reduces Hair Fall by up to 98%', 'Safe for Color Treated Hair'],
    bankOffer: 'TGIF Special Festive Pack',
    tag: 'Daily Nourish',
    inStock: true
  },
  {
    id: 'home-3',
    title: 'Monte Carlo Super Soft Embossed Mink Double Bed Blanket',
    brand: 'Monte Carlo',
    category: 'home',
    subCategory: 'Home Decor',
    price: 2499,
    originalPrice: 5499,
    discountPercentage: 55,
    rating: 4.7,
    ratingCount: 42100,
    reviewCount: 4900,
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 2 PM',
    specs: ['Ultra-Plush Microfiber Mink Fabric', 'Heavy Weight 4.5 kg Winter Blanket', 'Silky Velvet Touch with Embossed Floral Finish', 'Machine Washable & Anti-Pilling'],
    bankOffer: 'TGIF Special Friday Offer',
    tag: 'Winter Cosy',
    inStock: true
  },
  {
    id: 'home-4',
    title: 'Philips Smart Wi-Fi LED Tunable Warm-to-Cool Floor Lamp',
    brand: 'Philips',
    category: 'home',
    subCategory: 'Home Decor',
    price: 3299,
    originalPrice: 6999,
    discountPercentage: 53,
    rating: 4.5,
    ratingCount: 12800,
    reviewCount: 1410,
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 5 PM',
    specs: ['16 Million Colors + Warm to Cool Daylight Tunable', 'Works with Alexa & Google Home via Wi-Fi', 'Solid Tripod Teakwood Legs', 'Fabric Drum Shade for Soft Diffusion'],
    bankOffer: 'Flat ₹300 Off on SBI Cards',
    tag: 'Smart Ambience',
    inStock: true
  },
  {
    id: 'gro-3',
    title: 'Aashirvaad Superior MP Shudh Chakki Whole Wheat Atta 10 kg',
    brand: 'Aashirvaad',
    category: 'grocery',
    subCategory: 'Daily Staples',
    price: 479,
    originalPrice: 520,
    discountPercentage: 8,
    rating: 4.6,
    ratingCount: 245000,
    reviewCount: 22100,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 8 AM',
    specs: ['100% Pure Whole Wheat MP Sharbati Grain', 'Traditional Stone Chakki Process', 'Zero Maida, High Dietary Fibre', 'Rotis Stay Soft for Hours'],
    bankOffer: 'TrendKart Grocery ₹1 Deals on Cart Value ₹1,500',
    tag: 'Kitchen Essential',
    inStock: true
  },
  {
    id: 'gro-4',
    title: 'Happilo 100% Natural California Jumbo Almonds 500 g Value Pack',
    brand: 'Happilo',
    category: 'grocery',
    subCategory: 'Snacks & Beverages',
    price: 419,
    originalPrice: 695,
    discountPercentage: 40,
    rating: 4.6,
    ratingCount: 89400,
    reviewCount: 9540,
    image: 'https://images.unsplash.com/photo-1508061252445-5350f3ab0a55?auto=format&fit=crop&w=500&q=80',
    fAssured: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow by 8 AM',
    specs: ['Premium Non-GMO Jumbo California Almonds', 'High Protein, Vitamin E & Healthy Omega Fats', 'Vacuum Sealed Nitrogen Foil Pack', '100% Raw & Gluten-Free'],
    bankOffer: 'Buy 2 Packs Get Flat 5% Extra Off',
    tag: 'Superfood',
    inStock: true
  }
];

export const DEAL_RAILS: DealRail[] = [
  {
    id: 'best-of-electronics',
    title: 'Best of Electronics',
    subtitle: 'Top Audio, Cameras, Laptops & More',
    bannerBg: 'bg-gradient-to-br from-blue-700 to-indigo-900',
    bannerImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80',
    bannerTitle: 'Best of Electronics',
    bannerSubtitle: 'Audio, Laptops & Smart Tech',
    viewAllLink: '/category/electronics',
    products: [
      PRODUCTS[4], // Sony Headphones
      PRODUCTS[5], // MacBook Air
      PRODUCTS[6], // boAt Airdopes
      PRODUCTS[0], // Samsung S24 Ultra
      PRODUCTS[1], // iPhone 15
      PRODUCTS[2], // OnePlus 12R
    ]
  },
  {
    id: 'beauty-food-toys',
    title: 'Beauty, Food, Grocery & More',
    subtitle: 'Daily Staples, Personal Care & Grooming',
    bannerBg: 'bg-gradient-to-br from-emerald-700 to-teal-900',
    bannerImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
    bannerTitle: 'Daily Super Saver',
    bannerSubtitle: 'Up to 60% Off on Groceries & Essentials',
    viewAllLink: '/category/grocery',
    products: [
      PRODUCTS[17], // Tata Tea
      PRODUCTS[18], // Fortune Oil
      PRODUCTS[10], // Prestige Grinder
      PRODUCTS[11], // Levi's Jeans
      PRODUCTS[12], // Puma Shoes
      PRODUCTS[13], // Silk Saree
    ]
  },
  {
    id: 'home-appliances-deals',
    title: 'Home & Kitchen Bonanza',
    subtitle: 'Smart Refrigerators, ACs & Designer Furniture',
    bannerBg: 'bg-gradient-to-br from-amber-700 to-orange-900',
    bannerImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80',
    bannerTitle: 'Upgrade Your Home',
    bannerSubtitle: 'Inverter Appliances from ₹1,999',
    viewAllLink: '/category/appliances',
    products: [
      PRODUCTS[7],  // Samsung TV
      PRODUCTS[8],  // LG Fridge
      PRODUCTS[9],  // Voltas AC
      PRODUCTS[10], // Prestige Grinder
      PRODUCTS[15], // Wakefit Mattress
      PRODUCTS[16], // Sheesham Dining
    ]
  }
];

export const TGIF_DEALS: TgifDeal[] = [
  {
    id: 'tgif-1',
    title: 'Cosy Blankets',
    discount: 'UP TO 60% OFF',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=500&q=80',
    brands: ['Monte Carlo', 'La Verne'],
    category: 'home'
  },
  {
    id: 'tgif-2',
    title: 'Haircare Shampoo & Conditioners',
    discount: 'MIN. 50% OFF',
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=500&q=80',
    brands: ['Dove', 'TRESemmé'],
    category: 'beauty'
  },
  {
    id: 'tgif-3',
    title: 'Precise Timekeeping',
    discount: '30-50% OFF',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=500&q=80',
    brands: ['GUESS', 'Tommy Hilfiger'],
    category: 'fashion'
  },
  {
    id: 'tgif-4',
    title: 'Chic Carry-Alls',
    discount: 'MIN. 65% OFF',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80',
    brands: ['Van Heusen', 'Allen Solly'],
    category: 'fashion'
  },
  {
    id: 'tgif-5',
    title: 'Ace Accessories',
    discount: 'MIN. 30% OFF',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80',
    brands: ['The Souled Store', 'Daily Objects'],
    category: 'fashion'
  },
  {
    id: 'tgif-6',
    title: 'Graceful Pairs',
    discount: 'FLAT 30% OFF',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=500&q=80',
    brands: ['CAI', 'THEATER'],
    category: 'fashion'
  }
];

export const SHOP_BY_CATEGORY_TILES: ShopByCategoryTile[] = [
  // Row 1 (Image 2)
  {
    id: 'sbc-1',
    title: 'Ethnic Wear',
    discount: '50-80% OFF',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: "Women's Ethnic"
  },
  {
    id: 'sbc-2',
    title: 'Casual Wear',
    discount: '40-80% OFF',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: "Men's Wear"
  },
  {
    id: 'sbc-3',
    title: "Men's Activewear",
    discount: '30-70% OFF',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: 'Activewear'
  },
  {
    id: 'sbc-4',
    title: "Women's Activewear",
    discount: '30-70% OFF',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: 'Activewear'
  },
  {
    id: 'sbc-5',
    title: 'Western Wear',
    discount: '40-80% OFF',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: "Women's Western"
  },
  {
    id: 'sbc-6',
    title: 'Sportswear',
    discount: '30-80% OFF',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: 'Sportswear'
  },

  // Row 2 (Image 2)
  {
    id: 'sbc-7',
    title: 'Loungewear',
    discount: '30-60% OFF',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: 'Loungewear'
  },
  {
    id: 'sbc-8',
    title: 'Innerwear',
    discount: 'UP TO 70% OFF',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: 'Innerwear'
  },
  {
    id: 'sbc-9',
    title: 'Lingerie',
    discount: 'UP TO 70% OFF',
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: 'Lingerie'
  },
  {
    id: 'sbc-10',
    title: 'Watches',
    discount: 'UP TO 80% OFF',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: 'Watches'
  },
  {
    id: 'sbc-11',
    title: 'Grooming',
    discount: 'UP TO 60% OFF',
    image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=600&q=80',
    category: 'beauty',
    subCategory: 'Grooming'
  },
  {
    id: 'sbc-12',
    title: 'Beauty & Makeup',
    discount: 'UP TO 60% OFF',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
    category: 'beauty',
    subCategory: 'Makeup'
  },

  // Row 3 (Image 3)
  {
    id: 'sbc-13',
    title: 'Kids Wear',
    discount: '50-70% OFF',
    image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: 'Kids Fashion'
  },
  {
    id: 'sbc-14',
    title: "Men's Footwear",
    discount: '50-70% OFF',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: 'Footwear'
  },
  {
    id: 'sbc-15',
    title: "Women's Footwear",
    discount: '40-80% OFF',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: 'Footwear'
  },
  {
    id: 'sbc-16',
    title: 'Bags, Belts & Wallets',
    discount: '40-70% OFF',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: 'Accessories'
  },
  {
    id: 'sbc-17',
    title: 'Office Wear',
    discount: '40-70% OFF',
    image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: 'Office Wear'
  },
  {
    id: 'sbc-18',
    title: "Men's Ethnic Wear",
    discount: 'UP TO 60% OFF',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: "Men's Ethnic"
  },

  // Row 4 (Image 3)
  {
    id: 'sbc-19',
    title: 'Home Decor',
    discount: '40-70% OFF',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
    category: 'home',
    subCategory: 'Home Decor'
  },
  {
    id: 'sbc-20',
    title: 'Handbags',
    discount: '40-80% OFF',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: 'Handbags'
  },
  {
    id: 'sbc-21',
    title: 'Headphones & Speakers',
    discount: 'UP TO 70% OFF',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    category: 'electronics',
    subCategory: 'Audio & Headphones'
  },
  {
    id: 'sbc-22',
    title: 'Jewellery',
    discount: 'UP TO 80% OFF',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: 'Jewellery'
  },
  {
    id: 'sbc-23',
    title: 'Size-Inclusive Styles',
    discount: 'UP TO 60% OFF',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: 'Plus Size'
  },
  {
    id: 'sbc-24',
    title: 'Inclusive Styles',
    discount: 'UP TO 60% OFF',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80',
    category: 'fashion',
    subCategory: 'Plus Size'
  }
];

export const BANK_TICKER_ITEMS = [
  '10% Instant Discount on HDFC & SBI Credit Cards on orders above ₹5,000',
  'Free Delivery on TrendKart Assured orders across 19,000+ Indian Pincodes',
  '7 Days Easy Replacement & Hassle-Free Returns Guaranteed',
  'SuperCoin Rewards: Earn up to 50 Coins per order & unlock member privileges',
  '100% Authentic Products directly sourced from certified brand partners'
];

export const PINCODES = [
  { code: '560001', city: 'Bengaluru', state: 'Karnataka', time: 'Tomorrow by 11 AM' },
  { code: '110001', city: 'New Delhi', state: 'Delhi', time: 'Tomorrow by 1 PM' },
  { code: '400001', city: 'Mumbai', state: 'Maharashtra', time: 'Tomorrow by 3 PM' },
  { code: '600001', city: 'Chennai', state: 'Tamil Nadu', time: 'Tomorrow by 2 PM' },
  { code: '500001', city: 'Hyderabad', state: 'Telangana', time: 'Tomorrow by 12 PM' },
  { code: '700001', city: 'Kolkata', state: 'West Bengal', time: 'In 2 Days' },
];
