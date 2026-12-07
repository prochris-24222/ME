export const GLOBAL_TRAVEL_PORTALS = [
  {
    name: 'Drive & Listen',
    tagline: 'Cruise through big world cities while listening to their local FM radio',
    url: 'https://drivenlisten.com/'
  },
  {
    name: 'WindowSwap',
    tagline: 'Look out of someone’s real balcony or apartment window across the globe',
    url: 'https://www.window-swap.com/'
  },
  {
    name: 'Google Earth 3D',
    tagline: 'Spin the globe together and swoop down into any street on Earth',
    url: 'https://earth.google.com/web/'
  },
  {
    name: 'AirPano 360° Cities',
    tagline: 'High-altitude 360° aerial photography over iconic skylines at dusk',
    url: 'https://www.airpano.com/'
  },
  {
    name: 'Radio Garden',
    tagline: 'Tune into live late-night music playing right now in any city',
    url: 'https://radio.garden/'
  }
];

export const WORLD_CITIES = [
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    region: 'Europe',
    epithet: 'Lanterns Along the Seine',
    coordinates: '48.8584° N, 2.2945° E',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    atmosphere: 'Wrought-iron balconies, warm corner bistros, bookstalls by the river, and golden streetlights reflecting on cobblestones.',
    dateQuestion: 'If we stepped off a midnight walk by Pont Alexandre III right now, which corner table are we taking and what pastry are we sharing?',
    landmarks: ['Pont Alexandre III & Seine', 'Montmartre Cobblestones', 'Palais-Royal Gardens'],
    links: {
      earth3d: 'https://earth.google.com/web/@48.8583701,2.2944813,65a,820d,35y,40h,60t,0r',
      streetView: 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=48.8638,2.3135',
      nightWalk4k: 'https://www.youtube.com/results?search_query=Paris+evening+rain+walking+tour+4K',
      aerialOrRadio: 'https://radio.garden/visit/paris/B7DS4V1m'
    }
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    region: 'Asia',
    epithet: 'Velvet Rain & Neon Alleys',
    coordinates: '35.6762° N, 139.6503° E',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80',
    atmosphere: 'Towering skylines melting into quiet lantern-lit ramen alleys, vinyl jazz kissaten bars, and cherry-blossom river walks.',
    dateQuestion: 'Are we starting at a 50th-floor skyline lounge overlooking Tokyo Tower, or ducking into a six-seat vinyl jazz bar in Shibuya?',
    landmarks: ['Shibuya Sky & Crossing', 'Meguro River Promenade', 'Tokyo Tower at Dusk'],
    links: {
      earth3d: 'https://earth.google.com/web/@35.6585805,139.7454329,55a,900d,35y,120h,62t,0r',
      streetView: 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=35.6595,139.7005',
      nightWalk4k: 'https://www.youtube.com/results?search_query=Tokyo+night+walk+4K+Shibuya+Shinjuku',
      aerialOrRadio: 'https://radio.garden/visit/tokyo/eP9fbM3c'
    }
  },
  {
    id: 'venice',
    name: 'Venice',
    country: 'Italy',
    region: 'Europe',
    epithet: 'Marble Bridges Over Quiet Water',
    coordinates: '45.4408° N, 12.3155° E',
    image: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=1200&q=80',
    atmosphere: 'No cars, only footsteps echoing across tiny stone footbridges, candlelit windows shimmering on emerald canals, and distant violin notes.',
    dateQuestion: 'If we purposefully got lost down Venice’s quietest back canals with gelato, how long before we ever checked a map?',
    landmarks: ['Grand Canal from Accademia Bridge', 'Piazza San Marco at Twilight', 'Dorsoduro Hidden Canals'],
    links: {
      earth3d: 'https://earth.google.com/web/@45.4317,12.3288,15a,650d,35y,68h,60t,0r',
      streetView: 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=45.4316,12.3289',
      nightWalk4k: 'https://www.youtube.com/results?search_query=Venice+evening+sunset+walking+tour+4K',
      aerialOrRadio: 'https://www.airpano.com/360photo/Venice-Italy/'
    }
  },
  {
    id: 'new-york',
    name: 'New York City',
    country: 'United States',
    region: 'Americas',
    epithet: 'Penthouse Lights & Brownstone Autumn',
    coordinates: '40.7128° N, 74.0060° W',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80',
    atmosphere: 'Tree-lined West Village brownstones, Bow Bridge in Central Park, and the glittering Art Deco spires of Manhattan after dark.',
    dateQuestion: 'Classic NYC date night: sunset walk across Brooklyn Bridge into DUMBO, or late-night comedy cellar followed by Greenwich Village pizza?',
    landmarks: ['Bow Bridge in Central Park', 'DUMBO Manhattan Skyline View', 'West Village Brownstones'],
    links: {
      earth3d: 'https://earth.google.com/web/@40.7484405,-73.9856644,180a,1200d,35y,25h,64t,0r',
      streetView: 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.7756,-73.9718',
      nightWalk4k: 'https://www.youtube.com/results?search_query=New+York+City+evening+walk+4K+Manhattan+West+Village',
      aerialOrRadio: 'https://radio.garden/visit/new-york-ny/bd2782wO'
    }
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    region: 'Mediterranean',
    epithet: 'Whitewashed Cliffs Over the Aegean',
    coordinates: '36.4618° N, 25.3753° E',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
    atmosphere: 'Terraced cliffside steps painted warm apricot by the setting sun, bougainvillea arches, and endless deep-blue sea below.',
    dateQuestion: 'Imagine our terrace overlooking the caldera at golden hour — what music is playing while dinner is set on the balcony?',
    landmarks: ['Oia Cliffside Footpath', 'Imerovigli Caldera Rim', 'Amoudi Bay Harbour'],
    links: {
      earth3d: 'https://earth.google.com/web/@36.4614,25.3755,130a,750d,35y,240h,60t,0r',
      streetView: 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=36.4613,25.3752',
      nightWalk4k: 'https://www.youtube.com/results?search_query=Santorini+Oia+sunset+walking+tour+4K',
      aerialOrRadio: 'https://www.airpano.com/360photo/Santorini-Greece/'
    }
  },
  {
    id: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    region: 'Asia',
    epithet: 'Wooden Teahouses & Bamboo Whispers',
    coordinates: '35.0116° N, 135.7681° E',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    atmosphere: 'Paper lanterns glowing along narrow stone lanes in Gion, vermilion pagodas framed by maple leaves, and quiet riverside tatami rooms.',
    dateQuestion: 'Morning matcha in a quiet moss garden or an evening lantern stroll down Ninenzaka after everyone else has gone home?',
    landmarks: ['Yasaka Pagoda & Ninenzaka Lane', 'Arashiyama Bamboo Grove', 'Kamo River Stepping Stones'],
    links: {
      earth3d: 'https://earth.google.com/web/@34.9986,135.7793,95a,520d,35y,95h,58t,0r',
      streetView: 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=34.9985,135.7808',
      nightWalk4k: 'https://www.youtube.com/results?search_query=Kyoto+Gion+evening+walking+tour+4K',
      aerialOrRadio: 'https://www.google.com/maps/@35.0169,135.6713,3a,75y,90t/data=!3m6!1e1'
    }
  },
  {
    id: 'rome',
    name: 'Rome',
    country: 'Italy',
    region: 'Europe',
    epithet: 'Fountains, Ivy & Midnight Gelato',
    coordinates: '41.9028° N, 12.4964° E',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80',
    atmosphere: 'Ochre walls draped in jasmine in Trastevere, baroque fountains roaring under warm floodlights, and scooters parked beside 2,000-year-old columns.',
    dateQuestion: 'What wish are we tossing over our shoulders into the Trevi Fountain when the square goes quiet after midnight?',
    landmarks: ['Trevi Fountain by Night', 'Trastevere Ivy Piazzas', 'Pincio Terrace Over Piazza del Popolo'],
    links: {
      earth3d: 'https://earth.google.com/web/@41.8902102,12.4922309,50a,750d,35y,315h,60t,0r',
      streetView: 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.9009,12.4833',
      nightWalk4k: 'https://www.youtube.com/results?search_query=Rome+night+walking+tour+4K+Trastevere+Trevi',
      aerialOrRadio: 'https://radio.garden/visit/rome/5x6xZ4kG'
    }
  },
  {
    id: 'barcelona',
    name: 'Barcelona',
    country: 'Spain',
    region: 'Europe',
    epithet: 'Mosaic Rooftops & Mediterranean Breeze',
    coordinates: '41.3874° N, 2.1686° E',
    image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80',
    atmosphere: 'Dreamlike Gaudí curves, candlelit tapas courtyards in El Born, Spanish guitar drifting through Gothic arches, and sea air at dusk.',
    dateQuestion: 'Tapas-hopping through three tiny spots in El Born, or watching the whole city light up from high above at Bunkers del Carmel?',
    landmarks: ['Sagrada Família & Eixample', 'Gothic Quarter Courtyards', 'Park Güell Terrace'],
    links: {
      earth3d: 'https://earth.google.com/web/@41.4036299,2.1743558,110a,700d,35y,45h,60t,0r',
      streetView: 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.4145,2.1527',
      nightWalk4k: 'https://www.youtube.com/results?search_query=Barcelona+evening+walk+4K+Gothic+Quarter+El+Born',
      aerialOrRadio: 'https://www.airpano.com/360photo/Barcelona-Spain/'
    }
  },
  {
    id: 'istanbul',
    name: 'Istanbul',
    country: 'Türkiye',
    region: 'Mediterranean',
    epithet: 'Where Two Continents Meet at Sunset',
    coordinates: '41.0082° N, 28.9784° E',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80',
    atmosphere: 'Ferries crossing the glittering Bosphorus between Europe and Asia, rooftop tea glasses steaming beside domed silhouettes, and mosaic lamps.',
    dateQuestion: 'Would you rather sip Turkish tea on a ferry crossing from Europe to Asia at sunset, or browse antique lantern shops in Galata?',
    landmarks: ['Galata Tower & Karaköy', 'Ortaköy Mosque on the Bosphorus', 'Sultanahmet Rooftops'],
    links: {
      earth3d: 'https://earth.google.com/web/@41.0256,28.9741,90a,850d,35y,160h,60t,0r',
      streetView: 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.0472,29.0269',
      nightWalk4k: 'https://www.youtube.com/results?search_query=Istanbul+Bosphorus+evening+walking+tour+4K',
      aerialOrRadio: 'https://radio.garden/visit/istanbul/3kL8wN2p'
    }
  },
  {
    id: 'rio',
    name: 'Rio de Janeiro',
    country: 'Brazil',
    region: 'Americas',
    epithet: 'Emerald Peaks & Bossa Nova Nights',
    coordinates: '22.9068° S, 43.1729° W',
    image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200&q=80',
    atmosphere: 'Dramatic velvet-green mountains rising straight out of golden bays, black-and-white mosaic promenades in Ipanema, and warm bossa nova rhythms.',
    dateQuestion: 'Sunset from Sugarloaf cable car watching the bay turn gold, or barefoot evening walk along Ipanema listening to live acoustic guitar?',
    landmarks: ['Sugarloaf Mountain Bay View', 'Ipanema Mosaic Promenade', 'Christ the Redeemer Panorama'],
    links: {
      earth3d: 'https://earth.google.com/web/@-22.951916,-43.2104872,710a,1100d,35y,70h,62t,0r',
      streetView: 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=-22.9866,-43.2045',
      nightWalk4k: 'https://www.youtube.com/results?search_query=Rio+de+Janeiro+Ipanema+sunset+walk+4K',
      aerialOrRadio: 'https://www.airpano.com/360photo/Rio-de-Janeiro-Brazil/'
    }
  },
  {
    id: 'prague',
    name: 'Prague',
    country: 'Czechia',
    region: 'Europe',
    epithet: 'Storybook Spires & Gaslit Bridges',
    coordinates: '50.0755° N, 14.4378° E',
    image: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=1200&q=80',
    atmosphere: 'Real gas streetlamps hand-lit along Charles Bridge, copper spires reflected in the Vltava River, and cosy vaulted-cellar cafés.',
    dateQuestion: 'If we walked across Charles Bridge in a light winter mist, where are we ducking inside to warm our hands over hot chocolate?',
    landmarks: ['Charles Bridge Gaslamps', 'Old Town Astronomical Clock', 'Vltava Swan Bank View'],
    links: {
      earth3d: 'https://earth.google.com/web/@50.0865,14.4114,45a,680d,35y,285h,60t,0r',
      streetView: 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=50.0865,14.4114',
      nightWalk4k: 'https://www.youtube.com/results?search_query=Prague+evening+walking+tour+4K+Charles+Bridge',
      aerialOrRadio: 'https://www.airpano.com/360photo/Prague-Czech-Republic/'
    }
  },
  {
    id: 'cape-town',
    name: 'Cape Town',
    country: 'South Africa',
    region: 'Africa',
    epithet: 'Ocean Cliffs Between Two Seas',
    coordinates: '33.9249° S, 18.4241° E',
    image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1200&q=80',
    atmosphere: 'Table Mountain draped in a soft cloud tablecloth, Chapman’s Peak coastal cliffs glowing crimson over the Atlantic, and vineyard valleys.',
    dateQuestion: 'Coastal drive along Chapman’s Peak with our favourite playlist, or a picnic watching the sun sink into the Atlantic at Camps Bay?',
    landmarks: ['Table Mountain Summit View', 'Camps Bay & Twelve Apostles', 'Chapman’s Peak Coastal Road'],
    links: {
      earth3d: 'https://earth.google.com/web/@-33.9573,18.4031,950a,1800d,35y,10h,62t,0r',
      streetView: 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=-33.9512,18.3774',
      nightWalk4k: 'https://www.youtube.com/results?search_query=Cape+Town+Camps+Bay+sunset+walk+4K',
      aerialOrRadio: 'https://www.airpano.com/360photo/Cape-Town-South-Africa/'
    }
  }
];
