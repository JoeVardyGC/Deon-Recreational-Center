import { Activity, PricingPackage, MenuItem, GalleryItem } from './types';

export const ACTIVITIES: Activity[] = [
  {
    id: 'doublegokart',
    name: 'Double Go Kart',
    category: 'racing',
    description: 'Share the high-octane racing thrills with a passenger on Accra’s elite asphalt go-kart track.',
    fullDescription: 'Experience our high-speed drift curves and technical chicanes on the main 400m asphalt circuit driving a two-seater French racing kart. Great for parent-child bonding, romantic couples, or racing team strategies.',
    priceGHS: 180,
    duration: '6 Laps',
    minAge: 12,
    safetyLevel: 'High Adrenaline',
    intensity: 'High',
    image: 'https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536794/494181429_1507099967334935_4959040313481158770_n_igvuvk.jpg',
    additionalImages: [
      'https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536794/493072647_1503081904403408_5638854421907170646_n_hhyrkw.jpg',
      'https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536824/486191295_1470291211015811_8053451996806941600_n_jubhis.jpg'
    ]
  },
  {
    id: 'gokart',
    name: 'New Go Kart',
    category: 'racing',
    description: 'Our newest, premium precision-engineered single-seater karts for experienced drivers on professional timing tracks.',
    fullDescription: 'Unleash your inner speed demon. Master the high-intensity hairpins, professional timing gears, and sweeping curves of Accra’s top asphalt go-karting track behind the wheel of a state-of-the-art sport kart.',
    priceGHS: 100,
    duration: '6 Laps',
    minAge: 12,
    safetyLevel: 'High Adrenaline',
    intensity: 'High',
    image: 'https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536824/486191295_1470291211015811_8053451996806941600_n_jubhis.jpg',
    additionalImages: [
      'https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536794/494181429_1507099967334935_4959040313481158770_n_igvuvk.jpg'
    ]
  },
  {
    id: 'oldgokart',
    name: 'Old Go Kart',
    category: 'racing',
    description: 'Fun, traditional track-ready single-rider go-karts. A classic, reliable high-speed drift experience.',
    fullDescription: 'Affordable, traditional go-kart racing. Excellent for general practice runs, recreational friendly tournaments, and building initial confidence on the track.',
    priceGHS: 70,
    duration: '6 Laps',
    minAge: 12,
    safetyLevel: 'High Adrenaline',
    intensity: 'High',
    image: 'https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536794/493072647_1503081904403408_5638854421907170646_n_hhyrkw.jpg',
    additionalImages: [
      'https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536824/486191295_1470291211015811_8053451996806941600_n_jubhis.jpg'
    ]
  },
  {
    id: 'quadbiking',
    name: 'Quad Bike',
    category: 'adventure',
    description: 'Conquer Accra’s premier rugged dirt terrain with powerful, high-traction 4x4 trail-ready ATVs.',
    fullDescription: 'Unleash your inner adventurer on our professionally designed dirty-trail off-road track. Equipped with high-torque, fully automatic 250cc ATVs, you will barrel through mud dips, gravel mounds, and technical turns under the supervision of trail veterans.',
    priceGHS: 250,
    duration: '25 Mins',
    minAge: 16,
    safetyLevel: 'High Adrenaline',
    intensity: 'High',
    image: 'https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536791/487511970_1476680240376908_9120543940825400459_n_gi6sws.jpg',
    additionalImages: [
      'https://images.unsplash.com/photo-1549488344-cbb6c34cf087?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'kidsmaster',
    name: 'Trailmaster',
    category: 'racing',
    description: 'Safe, restricted mini karting experience on a dedicated soft-barrier course for younger champions.',
    fullDescription: 'Specially engineered for kids aged 5 to 11, the Trailmaster circuit offers child-safe mini-electric karts with auto-brake assistance, full roll cages, and remote shut-off safety systems, allowing youth to safely build racing confidence.',
    priceGHS: 80,
    duration: '8 Laps',
    minAge: 5,
    safetyLevel: 'All Ages',
    intensity: 'Medium',
    image: 'https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536794/494312016_1507105994000999_8500935200660103963_n_dnt1q7.jpg',
    additionalImages: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1471286174240-e67940b2b490?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'bumpercars',
    name: 'Bumper Cars',
    category: 'leisure',
    description: 'Safe and exciting bumper car crashes in our specialized indoor action pavilion.',
    fullDescription: 'Spin, bump, and glide across our high-impact indoor bumper car ring. Featuring vibrant LED neon bumpers, dynamic surround audio, and responsive dual-joystick karts. Exceptionally fun for both children and competitive adults!',
    priceGHS: 50,
    duration: '5 Mins',
    minAge: 4,
    safetyLevel: 'All Ages',
    intensity: 'Low',
    image: 'https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536795/494601489_1507901713921427_210937364320222054_n_vu8qf0.jpg',
    additionalImages: [
      'https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1496568818309-53d7c7753022?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'vipswimming',
    name: 'VIP Swimming',
    category: 'water',
    description: 'Exclusive luxury pool access with premium sun beds, dedicated towel service and tranquil waters.',
    fullDescription: 'Escape the heat in our ultra-luxurious, premier water zone. Suitable for relaxed sunbathing, family poolside days, and prime swimming access close to the Sahara Gold Bistro lounge.',
    priceGHS: 70,
    duration: '12pm - 6pm',
    minAge: 4,
    safetyLevel: 'All Ages',
    intensity: 'Low',
    image: 'https://res.cloudinary.com/dtwjyqmep/image/upload/v1781536793/488652289_1483688449676087_4598272398674714259_n_axssnk.jpg',
    additionalImages: [
      'https://images.unsplash.com/photo-1519766304817-4f37bda74a27?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'regularpool',
    name: 'Regular Pool',
    category: 'water',
    description: 'Enjoy refreshing open swims in our beautifully maintained central resort pools with active lifeguards.',
    fullDescription: 'Plunge into our main pool basin under the warm African sun. Featuring pristine crystalline water filtration, friendly lifeguards, and delightful shade umbrellas.',
    priceGHS: 50,
    duration: '12pm - 6pm',
    minAge: 4,
    safetyLevel: 'All Ages',
    intensity: 'Low',
    image: 'https://res.cloudinary.com/dtwjyqmep/image/upload/v1781536790/475300990_1772983370188190_2527297396918574752_n_wj9xvb.jpg',
    additionalImages: [
      'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'kidspool',
    name: "Kid's Pool",
    category: 'water',
    description: 'Specially constructed shallow splash fun pool designed entirely for children under 12.',
    fullDescription: 'Safe, beautiful, low-depth waterpark zone custom engineered for younger children to play, splash, and float under constant active supervision.',
    priceGHS: 40,
    duration: '12pm - 6pm',
    minAge: 2,
    safetyLevel: 'All Ages',
    intensity: 'Low',
    image: 'https://res.cloudinary.com/dtwjyqmep/image/upload/v1781536793/499933685_1528714488506816_5776564800519584068_n_yczkro.jpg',
    additionalImages: [
      'https://images.unsplash.com/photo-1519766304817-4f37bda74a27?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'kayaking',
    name: 'Kayaking',
    category: 'water',
    description: 'Learn paddling and kayak maneuvers on our crystal clear premium water park basin.',
    fullDescription: 'Perfect for beginners, families, and couples! Guided pool kayaking offers dynamic single and tandem lightweight kayaks on our specialized, safe resort-style pool basin. Master navigation, timing, and posture under perfect, secure conditions.',
    priceGHS: 50,
    duration: '4 Laps',
    minAge: 6,
    safetyLevel: 'All Ages',
    intensity: 'Low',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'horseback',
    name: 'Horse Riding',
    category: 'leisure',
    description: 'Embark on peaceful trail rides led by skilled equestrian handlers on beautiful green turf.',
    fullDescription: 'Meet our noble, gentle-tempered horses. Perfect for kids and romantic couples, equestrian riding packages offer fully assisted, tranquil trail pathways guiding you around the perimeter of the Deon Recreational park landscape.',
    priceGHS: 30,
    duration: '3 Mins',
    minAge: 6,
    safetyLevel: 'All Ages',
    intensity: 'Low',
    image: 'https://res.cloudinary.com/dtwjyqmep/image/upload/v1781536794/490115285_1492656118779320_914993371715840028_n_srdndi.jpg',
    additionalImages: [
      'https://images.unsplash.com/photo-1598974357801-ae4140f804e5?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'archery',
    name: 'Archery',
    category: 'sports',
    description: 'Test your focus, precision, and hand-eye coordination with authentic bows.',
    fullDescription: 'Step up to our state-of-the-art archery range. Guided by certified instructors, you will learn the mechanics of high-tension recurve bows, correct postures, and target release to consistently nail the bullseye.',
    priceGHS: 30,
    duration: '10 Shots',
    minAge: 10,
    safetyLevel: 'Moderate',
    intensity: 'Medium',
    image: 'https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536793/488259842_1483614936350105_7312916134344523880_n_e0ug1b.jpg',
    additionalImages: [
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'bouncycastle',
    name: 'Bouncy Castle',
    category: 'leisure',
    description: 'Dynamic, colorful giant inflatable playground with secure fun slides for children.',
    fullDescription: 'Jump and bounce inside our mega bouncy castle! It features thick auto-inflated cushions, safety enclosures, soft-impact foam, and a thrilling slide zone that children adore.',
    priceGHS: 30,
    duration: '10 Mins',
    minAge: 3,
    safetyLevel: 'All Ages',
    intensity: 'Low',
    image: 'https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536791/499871697_1528715671840031_8172721181560859524_n_lywoxu.jpg',
    additionalImages: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'trampoline',
    name: 'Trampoline',
    category: 'leisure',
    description: 'Bounce your worries away in our fully padded high-spring recreational flight arenas.',
    fullDescription: 'Our indoor-outdoor hybrid action trampoline zone boasts professional safety netting, heavy-duty anti-impact foam pillars, and massive high-airflow spring trampolines, helping kids and adults safely execute jumps.',
    priceGHS: 10,
    duration: '10 Mins',
    minAge: 4,
    safetyLevel: 'All Ages',
    intensity: 'Medium',
    image: 'https://images.unsplash.com/photo-1560942485-b2a11cc13456?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'zipline',
    name: 'Zipline',
    category: 'adventure',
    description: 'Fly high above DRC park grounds and take in spectacular sweeping views of Sakumono.',
    fullDescription: 'Ascend our dual-launch adventure towers and slide across a heavy-duty, double-cabled zipline harness. Our advanced magnetic-braking system and full-body safety harnesses guarantee a safe, heart-pounding flight with panoramic views.',
    priceGHS: 20,
    duration: 'In and Out',
    minAge: 8,
    safetyLevel: 'Moderate',
    intensity: 'Medium',
    image: 'https://res.cloudinary.com/dtwjyqmep/image/upload/v1781536813/560417961_18148497505418787_209813476186089804_n_ukcbey.jpg',
    additionalImages: [
      'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'skating',
    name: 'Skating',
    category: 'leisure',
    description: 'Glide and slide with vibrant background music on Accra’s smoothest polished outdoor concrete rink.',
    fullDescription: 'Lace up our top-quality hire rollerblades, quads, and heavy-duty safety gear. Our custom lit rink is perfect for dynamic trick-sessions, family glide-arounds, or couples holding hands to upbeat global rhythms.',
    priceGHS: 30,
    duration: 'Per Hour',
    minAge: 6,
    safetyLevel: 'All Ages',
    intensity: 'Medium',
    image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1520038410233-7141be7e6f97?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'cycling',
    name: 'Cycling',
    category: 'leisure',
    description: 'Pedal and explore our safe, custom marked cycling lanes on modern high-quality gear bicycles.',
    fullDescription: 'An awesome, active cardio session for people of all ages! Explore the scenic boundaries of Deon Recreational Centre on our single-rider smooth pedal steel frame bicycles. Helmets are provided and mandatory.',
    priceGHS: 10,
    duration: '10 Mins',
    minAge: 6,
    safetyLevel: 'All Ages',
    intensity: 'Medium',
    image: 'https://images.unsplash.com/photo-1544190717-d07baef0c7db?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'videogame',
    name: 'Video Game',
    category: 'leisure',
    description: 'High-speed multiplayer and cooperative matches in our dedicated air-conditioned lounge.',
    fullDescription: 'Step into the cool zone! Equipped with high-refresh screens, comfortable ergonomic racing gaming chairs, and the absolute latest premium sports, fighting, and adventure simulation video games.',
    priceGHS: 10,
    duration: '10 Mins',
    minAge: 6,
    safetyLevel: 'All Ages',
    intensity: 'Low',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'tennis',
    name: 'Lawn Tennis',
    category: 'sports',
    description: 'Play a technical singles match or recreational doubles on our clean, beautifully marked court.',
    fullDescription: 'A gorgeous, tournament-lit outdoor court with high premium fencing, perfect nets, and professional clay-hybrid underlayment. Rackets, brand new tennis balls, and expert ball boys are available upon booking.',
    priceGHS: 30,
    duration: 'Per Hour',
    minAge: 8,
    safetyLevel: 'All Ages',
    intensity: 'Medium',
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a4b1ec?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'basketball',
    name: 'Basketball',
    category: 'sports',
    description: 'Shoot hoops or organize full-court tournaments on premium FIBA-standard high-impact turf.',
    fullDescription: 'Boasting breakaway professional spring hoops, non-slick high-impact turf styling, and heavy stadium lighting for evening sessions, our basketball court is ready for pick-up matches and full multi-team outdoor tournaments.',
    priceGHS: 20,
    duration: '1 Hour',
    minAge: 8,
    safetyLevel: 'All Ages',
    intensity: 'Medium',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1519766304817-4f37bda74a27?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'golf',
    name: 'Golf',
    category: 'sports',
    description: 'Beautifully green PUTTING mini-golf with complex contours to challenge the whole family.',
    fullDescription: 'Perfect your putting stroke on our premium outdoor mini-golf turf. Offers exciting angles, multiple difficulty layers, custom colored golf balls and professional steel putters for all ages.',
    priceGHS: 20,
    duration: '30 Mins',
    minAge: 6,
    safetyLevel: 'All Ages',
    intensity: 'Low',
    image: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'chess',
    name: 'Chess',
    category: 'sports',
    description: 'Engage in classic table-top battles of tactical strategy using heavy, hand-carved luxury pieces.',
    fullDescription: 'Set up in our shaded tree-lined relaxation zones adjacent to the bistro. A deeply satisfying and peaceful game of minds suited perfectly for calm weekend afternoons.',
    priceGHS: 30,
    duration: '1 Hour',
    minAge: 6,
    safetyLevel: 'All Ages',
    intensity: 'Low',
    image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'snooker',
    name: 'Snooker',
    category: 'sports',
    description: 'A dedicated premium slate snooker table with flawless velvet lines in the lounge.',
    fullDescription: 'Settle friendly scores and hone your angles using custom weighted ash-wood cues on our absolute tournament grade snooker setups. Food & cocktail delivery service is fully available directly from Sahara Bistro.',
    priceGHS: 20,
    duration: '2 Sets',
    minAge: 12,
    safetyLevel: 'All Ages',
    intensity: 'Low',
    image: 'https://images.unsplash.com/photo-1542137145620-8352123bd5a0?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=600'
    ]
  },
  {
    id: 'tabletennis',
    name: 'Table Tennis',
    category: 'sports',
    description: 'Engaging, fast-paced ping pong rallies with high-tension rackets and lightweight balls.',
    fullDescription: 'Unpack dynamic spins, backhands, and smashes on our tournament table tennis tables. Our setup is sheltered and perfectly leveled to yield beautiful professional physics feedback.',
    priceGHS: 20,
    duration: '2 Sets',
    minAge: 6,
    safetyLevel: 'All Ages',
    intensity: 'Low',
    image: 'https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?auto=format&fit=crop&q=80&w=800',
    additionalImages: [
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=600'
    ]
  }
];

export const PACKAGES: PricingPackage[] = [
  // ADULT ENTRY PACKAGES
  {
    id: 'chill30',
    name: 'Chill Package (Adult)',
    priceGHS: 30,
    badge: 'Adult Entry',
    description: 'Basic adult lounge pass offering tranquil park exploration and board list card games.',
    includedActivities: ['chess'],
    features: [
      'General entry access to park grounds',
      'Unlimited access to Board Games (Chess, Ludo, draft, cards)',
      'Secure parking and lounge seating'
    ],
    targetAudience: 'Adult'
  },
  {
    id: 'chill40',
    name: 'Chill 2 Package (Adult)',
    priceGHS: 40,
    badge: 'Popular Entry',
    description: 'Elevate your entry experience with your choice of flying flight zipline OR tennis matches.',
    includedActivities: ['zipline', 'tabletennis', 'chess'],
    features: [
      'General entry access to park grounds',
      '1x Zipline Ride (In & Out) OR Table Tennis (2 sets)',
      'Unlimited access to Board Games',
      '10% off drinks at Sahara Gold Bistro'
    ],
    targetAudience: 'Adult'
  },
  {
    id: 'chill50',
    name: 'Chill 3 Package (Adult)',
    priceGHS: 50,
    badge: 'Active Entry',
    description: 'Dynamic mix of strategy and adventure with Archery target lines OR Equestrian Horseback riding.',
    includedActivities: ['archery', 'horseback', 'chess'],
    features: [
      'General entry access to park grounds',
      'Combat Archery (10 shots) OR Equestrian Horse Riding (3 mins)',
      'Unlimited access to Board Games',
      'Spectator stand access'
    ],
    targetAudience: 'Adult'
  },
  {
    id: 'chill70',
    name: 'Chill Pool Pass (Adult)',
    priceGHS: 70,
    badge: 'Resort Cool Down',
    description: 'Gain full day swimming permissions in our clean, safe regular resort-style pool basin.',
    includedActivities: ['regularpool'],
    features: [
      'General entry access to park grounds',
      'Full swimming access to the Regular Pool (12pm - 6pm)',
      'Full lifeguard active survival coverage',
      'Showers & change-room usage'
    ],
    targetAudience: 'Adult'
  },
  {
    id: 'ontrack120',
    name: 'OnTrack Kart Special (Adult)',
    priceGHS: 120,
    badge: 'Speed Ticket',
    description: 'Step onto Deon’s premier high-octane asphalt track with our flagship single-rider karts.',
    includedActivities: ['gokart'],
    features: [
      'General entry access to park grounds',
      '1x New Go Kart session (6 Laps)',
      'Professional racing helmet and safety briefing',
      'Race timing log file metadata'
    ],
    targetAudience: 'Adult'
  },

  // KIDS ENTRY PACKAGES
  {
    id: 'kids20',
    name: 'Kids Basic Entry',
    priceGHS: 20,
    badge: 'Kids Entry',
    description: 'Perfect introductory package for small champions featuring high flight trampoline zone.',
    includedActivities: ['trampoline'],
    features: [
      'General child entry access to park grounds',
      '1x Trampoline Zone session (10 mins)',
      'Soft-padded safety barriers',
      'Dedicated safety supervisor'
    ],
    targetAudience: 'Kids (Under 12)'
  },
  {
    id: 'kids50',
    name: 'Kids Pool Day Pass',
    priceGHS: 50,
    badge: 'Kids Cool Down',
    description: 'Give them access to play, splash and slide inside their dedicated safe shallow water basin.',
    includedActivities: ['kidspool'],
    features: [
      'General child entry access to park grounds',
      'Full swimming access to Kid’s Pool (12pm - 6pm)',
      'Active water-park slide permissions',
      'Full-time active Lifeguard oversight'
    ],
    targetAudience: 'Kids (Under 12)'
  },
  {
    id: 'kids100',
    name: 'Kids Play Ultimate Pass',
    priceGHS: 100,
    badge: 'Kids Best Value',
    description: 'Supreme triple-threat pass combining Bouncy Castle, Bumper Cars and Trampoline action.',
    includedActivities: ['bouncycastle', 'bumpercars', 'trampoline'],
    features: [
      'General child entry access to park grounds',
      'Bouncy Castle access (10 mins)',
      '1x Action Bumper Cars session (5 mins)',
      '1x Trampoline Zone session (10 mins)'
    ],
    targetAudience: 'Kids (Under 12)'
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
  { id: 'g1', category: 'racing', title: 'High-speed Go Kart Drift', imageUrl: 'https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536794/494181429_1507099967334935_4959040313481158770_n_igvuvk.jpg' },
  { id: 'g2', category: 'zipline', title: 'Zipline Takeoff over DRC', imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=800' },
  { id: 'g3', category: 'pool', title: 'Pool Kayaking Training', imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800' },
  { id: 'g4', category: 'events', title: 'Luxury Team Building Setup', imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800' },
  { id: 'g5', category: 'dining', title: 'Wood-fired Pizza Masterpiece', imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800' },
  { id: 'g6', category: 'family', title: 'Parent-Child Kart Bonding', imageUrl: 'https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536794/493072647_1503081904403408_5638854421907170646_n_hhyrkw.jpg' },
  { id: 'g7', category: 'horse riding', title: 'Afternoon Equestrian Walk', imageUrl: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&q=80&w=800' },
  { id: 'g8', category: 'racing', title: 'Lined up on the Start Grid', imageUrl: 'https://res.cloudinary.com/dtwjyqmep/image/upload/q_auto/f_auto/v1781536824/486191295_1470291211015811_8053451996806941600_n_jubhis.jpg' },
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
