import { Activity, PricingPackage, MenuItem, GalleryItem } from './types';

export const ACTIVITIES: Activity[] = [
  {
    id: 'gokart',
    name: 'Go Kart Racing',
    category: 'racing',
    description: 'Accra’s most intense, high-octane asphalt karting track. Race your friends on tight hairpins!',
    fullDescription: 'Our flagship 400-meter asphalt racing track features professional timing gears, high-grip barriers, and high-performance French karts. Whether you are a beginner or a seasoned pro, the adrenaline rush is unmatched. Challenge yourself with complex chicanes and high-speed straights!',
    priceGHS: 140,
    duration: '15 Mins',
    minAge: 12,
    safetyLevel: 'High Adrenaline',
    intensity: 'High',
    image: 'https://images.unsplash.com/photo-1605548230624-8d2d0419c517?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'quadbiking',
    name: 'Off-Road Quad Biking',
    category: 'adventure',
    description: 'Conquer Accra’s premier rugged terrain with powerful, high-traction 4x4 trail-ready ATVs.',
    fullDescription: 'Unleash your inner adventurer on our professionally designed dirty-trail off-road track. Equipped with high-torque, fully automatic 250cc ATVs, you will barrel through mud dips, gravel mounds, and technical turns under the supervision of trail veterans.',
    priceGHS: 330,
    duration: '20 Mins',
    minAge: 16,
    safetyLevel: 'High Adrenaline',
    intensity: 'High',
    image: 'https://images.unsplash.com/photo-1531145100785-1d3710204787?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1549488344-cbb6c34cf087?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'kidsmaster',
    name: 'Kids Kart Racing',
    category: 'racing',
    description: 'Safe, restricted mini karting experience on a dedicated soft-barrier course for younger champions.',
    fullDescription: 'Specially engineered for kids aged 5 to 11, the Trail Master circuit offers child-safe mini-electric karts with auto-brake assistance, full roll cages, and remote shut-off safety systems, allowing youth to safely build racing confidence.',
    priceGHS: 105,
    duration: '15 Mins',
    minAge: 5,
    safetyLevel: 'All Ages',
    intensity: 'Medium',
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1471286174240-e67940b2b490?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'zipline',
    name: 'Sky-High Zipline',
    category: 'adventure',
    description: 'Fly high above DRC park grounds and take in spectacular sweeping views of Sakumono.',
    fullDescription: 'Ascend our dual-launch adventure towers and slide across a heavy-duty, double-cabled 160-meter zipline harness. Our advanced magnetic-braking system and full-body safety harnesses guarantee a safe, heart-pounding flight with panoramic views.',
    priceGHS: 50,
    duration: 'Per Flight',
    minAge: 8,
    safetyLevel: 'Moderate',
    intensity: 'Medium',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'kayaking',
    name: 'Pool Kayaking',
    category: 'water',
    description: 'Learn paddling and kayak maneuvers on our crystal clear premium water park basin.',
    fullDescription: 'Perfect for beginners, families, and couples! Guided pool kayaking offers dynamic single and tandem lightweight kayaks on our specialized, safe resort-style pool basin. Master navigation, timing, and posture under perfect, secure conditions.',
    priceGHS: 70,
    duration: '30 Mins',
    minAge: 6,
    safetyLevel: 'All Ages',
    intensity: 'Low',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'bumpercars',
    name: 'Bumper Cars',
    category: 'leisure',
    description: 'Safe and exciting bumper car crashes in our specialized indoor action pavilion.',
    fullDescription: 'Spin, bump, and glide across our high-impact indoor bumper car ring. Featuring vibrant LED neon bumpers, dynamic surround audio, and responsive dual-joystick karts. Exceptionally fun for both children and competitive adults!',
    priceGHS: 70,
    duration: '15 Mins',
    minAge: 4,
    safetyLevel: 'All Ages',
    intensity: 'Low',
    image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1496568818309-53d7c7753022?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'archery',
    name: 'Combat Archery',
    category: 'sports',
    description: 'Test your focus, precision, and hand-eye coordination with authentic compound bows.',
    fullDescription: 'Step up to our state-of-the-art archery range. Guided by certified instructors, you will learn the mechanics of high-tension recurve and compound bows, correct postures, and target release to consistently nail the bullseye.',
    priceGHS: 40,
    duration: '20 Arrows',
    minAge: 10,
    safetyLevel: 'Moderate',
    intensity: 'Medium',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1608138278545-3641bfb88881?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'skating',
    name: 'Roller Skating Rink',
    category: 'leisure',
    description: 'Glide and slide with vibrant background music on Accra’s smoothest polished outdoor concrete rink.',
    fullDescription: 'Lace up our top-quality hire rollerblades, quads, and heavy-duty safety gear. Our custom lit rink is perfect for dynamic trick-sessions, family glide-arounds, or couples holding hands to upbeat, energetic global rhythms.',
    priceGHS: 40,
    duration: '1 Hour',
    minAge: 6,
    safetyLevel: 'All Ages',
    intensity: 'Medium',
    image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1520038410233-7141be7e6f97?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1533604107144-8dc87192af9b?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'horseback',
    name: 'Horseback Riding',
    category: 'leisure',
    description: 'Embark on peaceful trail rides led by skilled equestrian handlers on beautiful turf.',
    fullDescription: 'Meet our noble, gentle-tempered horses. Perfect for kids and romantic couples, equestrian riding packages offer fully assisted, tranquil trail pathways guiding you around the perimeter of the Deon Recreational park landscape.',
    priceGHS: 40,
    duration: '2 Rounds',
    minAge: 6,
    safetyLevel: 'All Ages',
    intensity: 'Low',
    image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1598974357801-ae4140f804e5?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'basketball',
    name: 'Premium Basketball',
    category: 'sports',
    description: 'Shoot hoops or organize full-court tournaments on premium FIBA-standard high-impact turf.',
    fullDescription: 'Boasting breakaway professional spring hoops, non-slick high-impact turf styling, and heavy stadium lighting for evening sessions, our basketball court is ready for pick-up matches and full multi-team outdoor tournaments.',
    priceGHS: 30,
    duration: '1 Hour',
    minAge: 8,
    safetyLevel: 'All Ages',
    intensity: 'Medium',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1519766304817-4f37bda74a27?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'tennis',
    name: 'Tennis & Badminton',
    category: 'sports',
    description: 'Play a technical singles match or recreational doubles on our clean, beautifully marked court.',
    fullDescription: 'A gorgeous, tournament-lit outdoor court with high premium fencing, perfect nets, and professional clay-hybrid underlayment. Rackets, brand new tennis balls, and expert ball boys are available upon booking.',
    priceGHS: 35,
    duration: '1 Hour',
    minAge: 8,
    safetyLevel: 'All Ages',
    intensity: 'Medium',
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a4b1ec?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1618083707368-b3823daa2726?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'trampoline',
    name: 'Mega Trampoline Zone',
    category: 'leisure',
    description: 'Bounce your worries away in our fully padded high-spring recreational flight arenas.',
    fullDescription: 'Our indoor-outdoor hybrid action trampoline zone boasts professional safety netting, heavy-duty anti-impact foam pillars, and massive high-airflow spring trampolines, helping kids and adults safely execute jumps and flips.',
    priceGHS: 15,
    duration: '30 Mins',
    minAge: 4,
    safetyLevel: 'All Ages',
    intensity: 'Medium',
    image: 'https://images.unsplash.com/photo-1560942485-b2a11cc13456?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=600'
    ]
  }
];

export const PACKAGES: PricingPackage[] = [
  {
    id: 'thrill',
    name: 'Ultimate Thrill Seeker',
    priceGHS: 450,
    badge: 'Most Popular',
    description: 'Engineered for true adventure junkies seeking high-intensity racing and technical sports.',
    includedActivities: ['gokart', 'quadbiking', 'zipline', 'archery'],
    features: [
      '1x Go Kart Racing (15 Mins)',
      '1x Quad Biking Session (20 Mins)',
      '1x Sky-High Zipline Ride',
      'Combat Archery Target Practice (20 Arrows)',
      'Access to premium safety lockers',
      'Complimentary energy energy drink at the Fuel Station Cafe'
    ],
    targetAudience: 'Adults & Teens (16+)'
  },
  {
    id: 'family',
    name: 'Family Adventure Oasis',
    priceGHS: 750,
    badge: 'Best Value (4 Guests)',
    description: 'Designed to deliver the perfect mix of high adrenaline, child safety, and water park cool-downs.',
    includedActivities: ['kidsmaster', 'pool', 'kayaking', 'horseback', 'trampoline'],
    features: [
      '2x Kids Trail Master sessions (for children)',
      '4x Unlimited Luxury Pool Day Passes',
      '2x Pool Kayaking sessions (30 Mins)',
      '2x Horseback Riding trail rounds',
      '2x Trampoline Zone passes (30 Mins)',
      'Reserved family poolside shaded table'
    ],
    targetAudience: 'Parents with 2 Children'
  },
  {
    id: 'sports',
    name: 'Athletic Squad Pass',
    priceGHS: 220,
    badge: 'Group Sports Pack',
    description: 'A focused sports package designed for friendly court action, skating, and precise shooting.',
    includedActivities: ['basketball', 'tennis', 'skating', 'archery'],
    features: [
      '1x Hour Basketball Court reservation',
      '1x Hour Tennis Court access (includes rackets & balls)',
      '1x Hour Skating Rink pass (includes skates rental)',
      'Combat Archery Target session (10 arrows)',
      'Discounted water bottles & sports drinks voucher'
    ],
    targetAudience: 'Friends & Sports Enthusiasts'
  },
  {
    id: 'corporate',
    name: 'Elite Corporate Builder',
    priceGHS: 980,
    badge: 'Premium Team Experience',
    description: 'High-end team-building, premium activities, VIP dining, and structured tournaments.',
    includedActivities: ['gokart', 'quadbiking', 'zipline', 'tennis', 'pool'],
    features: [
      'Private Go-Kart qualifying tournament (with custom gold medal)',
      'ATV Quad Biking trail challenge',
      'Ziplining dual flights',
      'VIP lounge reservations at Sahara Gold Bistro',
      'Dedicated personal adventure host',
      'Fully catered lunch buffet (Meals & Beverages included)'
    ],
    targetAudience: 'Corporate Teams (Min 10 Pax recommended)'
  }
];

export const RESTAURANTS = [
  {
    id: 'sahara',
    name: 'Sahara Gold Bistro & Grill',
    subtitle: 'Premium Outdoor Dining & Cocktails',
    description: 'Enjoy handcrafted wood-fired pizzas, signature Ghana Jollof, and succulent peri-peri charcoal grills. Unwind with premium cocktails or chill mocktails right by our cabanas.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
    tags: ['Wood-fired Pizza', 'Ghanaian BBQ', 'Cocktails', 'Live Grill']
  },
  {
    id: 'fuelStation',
    name: 'The Fuel Station Cafe',
    subtitle: 'Speedy Refuels, Coffee & Sweet Treats',
    description: 'Keep your energy high! Serving premium brewed Ghanaian single-origin coffee, rich premium gelato, healthy cold-pressed juices, gourmet sliders, and rapid high-energy snacks.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800',
    tags: ['Espresso Bar', 'Burgers', 'Ice Cream & Waffles', 'Healthy Smoothies']
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // Meals
  { id: 'm1', name: 'Legendary Sahara Fire Jollof', category: 'meals', priceGHS: 140, description: 'Charcoal-grilled chicken leg quarter served over premium smoky spicy Jollof with plantain, shito, and salad.', isPopular: true },
  { id: 'm2', name: 'Piri Piri Quad Burger', category: 'meals', priceGHS: 110, description: 'Double flame-broiled beef patties, melted cheddar, crisp onions, lettuce, and secret high-torque spicy sauce with hand-cut fries.' },
  { id: 'm3', name: 'Zipline Margherita Pizza', category: 'meals', priceGHS: 130, description: 'From our wood-fired oven: fresh marinara base, high-grade local mozzarella, fresh basil leaves, and dry-aged virgin olive oil.', isPopular: true },
  { id: 'm4', name: 'DRC Crispy Chicken Sliders', category: 'meals', priceGHS: 90, description: 'Three tender crisp buttermilk sliders, creamy cabbage slaw, pickled sweet honey-mustard on fresh brioche.' },
  
  // Snacks
  { id: 's1', name: 'Sizzling Spicy Chicken Wings (8pcs)', category: 'snacks', priceGHS: 85, description: 'Tossed in dynamic house sauce (choose Sweet Honey Garlic or High-Octane Ghost Pepper).' },
  { id: 's2', name: 'Loaded Karting Nachos', category: 'snacks', priceGHS: 75, description: 'Crisp tortilla chips topped with molten mild cheddar, spicy beef chili, guacamole, tomato salsa, and cool sour cream.', isPopular: true },
  { id: 's3', name: 'Chunky Truffle Hand-Cut Fries', category: 'snacks', priceGHS: 45, description: 'Local potatoes twice-fried, dusted with absolute white truffle dust, parmesan, and fresh chopped parsley.' },

  // Drinks
  { id: 'd1', name: 'Accra Blue Lagoon Mocktail', category: 'drinks', priceGHS: 45, description: 'Premium fresh blue curacao syrup, real lime juice, fresh mint, sprite, and carbonated ocean mist.' },
  { id: 'd2', name: 'High-Torque Passion Fruit Mojito', category: 'drinks', priceGHS: 55, description: 'Dark rum premium, crushed sugar cane, mint leaves, passion fruit syrup, club soda, and fresh lime chunks.', isPopular: true },
  { id: 'd3', name: 'Sakumono Sunrise Juice', category: 'drinks', priceGHS: 40, description: '100% natural cold pressed sweet Ghanaian oranges, sweet pineapples, ginger, and a splash of hibiscus syrup.' },

  // Coffee & Shakes
  { id: 'c1', name: 'Double Shot Coconut Iced Latte', category: 'coffee', priceGHS: 45, description: 'Freshly ground Volta-origin espresso, sweet coconut milk, organic honey, and shaken over ice.' },
  { id: 'c2', name: 'The Monster Chocolate Shake', category: 'coffee', priceGHS: 65, description: 'Deep whole cream vanilla gelato, pure cocoa fudge, whipped cream, chocolate chips, and crisp waffle sticks.', isPopular: true },
  
  // Desserts
  { id: 'e1', name: 'Deon Velvet Fudge Chocolate Cake', category: 'desserts', priceGHS: 75, description: 'Double layer moist chocolate cake layered with rich Belgian fudge, served with a scoop of vanilla bean gelato.' },
  { id: 'e2', name: 'Crisp Trampoline Waffle', category: 'desserts', priceGHS: 60, description: 'Fluffy warm Belgian waffle, topped with fresh field strawberries, vanilla ice cream, and dark maple sauce.' }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g1', category: 'racing', title: 'High-speed Go Kart Drift', imageUrl: 'https://images.unsplash.com/photo-1605548230624-8d2d0419c517?auto=format&fit=crop&q=80&w=800' },
  { id: 'g2', category: 'zipline', title: 'Zipline Takeoff over DRC', imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=800' },
  { id: 'g3', category: 'pool', title: 'Pool Kayaking Training', imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800' },
  { id: 'g4', category: 'events', title: 'Luxury Team Building Setup', imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800' },
  { id: 'g5', category: 'dining', title: 'Wood-fired Pizza Masterpiece', imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800' },
  { id: 'g6', category: 'family', title: 'Parent-Child Kart Bonding', imageUrl: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=800' },
  { id: 'g7', category: 'horse riding', title: 'Afternoon Equestrian Walk', imageUrl: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&q=80&w=800' },
  { id: 'g8', category: 'racing', title: 'Lined up on the Start Grid', imageUrl: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800' },
  { id: 'g9', category: 'dining', title: 'Signature Jollof Presentation', imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800' },
  { id: 'g10', category: 'events', title: 'Birthday Bash on Turf grounds', imageUrl: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800' },
  { id: 'g11', category: 'pool', title: 'Sunsets by the Luxury Pool', imageUrl: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=800' }
];

export const FAQS = [
  {
    q: 'Do I need to book in advance, or can I walk in?',
    a: 'Walk-ins are absolutely welcome for general activities! However, for Go-Karts, Quad Biking, and Horse Riding, booking in advance online or via WhatsApp is highly recommended to secure your preferred timeslot without waiting. Group bookings (over 10 people) and custom events require at least 3 days advance registration.',
    category: 'bookings'
  },
  {
    q: 'What is your operating schedule?',
    a: 'We are Closed on Mondays. Tuesday to Friday we open from 12:00 PM to 7:30 PM. Saturdays from 12:00 PM to 8:00 PM, and Sundays from 10:00 AM to 8:00 PM. We also open on most Ghanaian national holidays!',
    category: 'general'
  },
  {
    q: 'Are there age and weight restrictions for activities?',
    a: 'Yes, for safety: Quad Biking requires age 16+ with general coordination. Go Karts require age 12+ (younger children can use the Kids Trail Master Karting circuit—ages 5-11). The Zipline requires a minimum age of 8 and a maximum weight of 110kg.',
    category: 'safety'
  },
  {
    q: 'Do you charge a general entry fee?',
    a: 'No! There is absolutely no general entry fee to access Deon Recreational Centre, our restaurants, grounds, or spectator seats. You only pay for the individual attractions or packages you choose to ride!',
    category: 'general'
  },
  {
    q: 'Can we bring our own outside food and beverages?',
    a: 'Outside food, coolers, and beverages are not allowed on the premises as we operate 2 fully loaded on-site restaurants (Sahara Gold Bistro & The Fuel Station Cafe) which cater wide options from grills and pizzas to coffee and specialized child-friendly snacks. Special exceptions are only granted for customized birthday cakes for private party hires.',
    category: 'dining'
  },
  {
    q: 'What is your cancellation and weather policy?',
    a: 'For outdoor activities (Go Karting, Quad Biking, Ziplining), we may pause operations in the event of heavy tropical rain or thunderstorms. If you pre-booked, we will reschedule your tickets to any slot in the next 30 days or issue a credit voucher. No-show without 24 hours notice are non-refundable.',
    category: 'bookings'
  },
  {
    q: 'Is parking secure and free?',
    a: 'Yes! We offer a very spacious, gated, and secure parking lot with 24/7 designated guard patrols completely free of charge for all DRC guests.',
    category: 'general'
  },
  {
    q: 'How do I download or fill out the safety waiver?',
    a: 'To save time at checkout, you can complete our digital Safety Waiver Form right here on this website. Simply head to the "Plan Your Visit" tab, fill out the digital waiver, and instantly receive your Waiver Code!',
    category: 'safety'
  }
];

export const VISITOR_GUIDELINES = [
  { title: 'Attire & Footwear', content: 'Closed-toed athletic shoes are absolutely MANDATORY for Go Karting, Quad Biking, and Roller Skating. Skirts are discouraged on Go-Karts and the Zipline. Full-body harnesses are provided for climbing.' },
  { title: 'Safety Gear Always On', content: 'Helmets are provided and must be kept securely strapped on at all times on ATVs and Go Karts. Life vests are provided and mandatory for Pool Kayaking.' },
  { title: 'Weather Dynamics', content: 'Sacramento/Lashibi coastal weather is usually warm and perfect. In the event of high wind or rapid rain, high-suspension elements like the Zipline are temporarily suspended until cleared by our Safety Marshals.' },
  { title: 'Supervision', content: 'Children under 12 must be supervised by an adult at all times. Designated children zones and pool sections have full-time Lifeguards and safety marshals on duty.' }
];
