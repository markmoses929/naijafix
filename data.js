    // ==================== DATA ====================
    const PROBLEMS = [
      {
        id: 'power',
        name: 'Power Outages',
        icon: '⚡',
        badge: 'Hot',
        desc: 'Report outages, see area status, and get backup power tips.'
      },
      {
        id: 'safety',
        name: 'Safe Travel',
        icon: '🛡️',
        badge: 'Alert',
        desc: 'Crowdsourced road conditions, traffic & insecurity alerts.'
      },
      {
        id: 'prices',
        name: 'Price Watch',
        icon: '🛒',
        desc: 'Track food & fuel prices across markets. Find cheaper options.'
      },
      {
        id: 'jobs',
        name: 'Jobs & Gigs',
        icon: '💼',
        badge: 'New',
        desc: 'Local jobs, freelance gigs, and skill-based opportunities.'
      },
      {
        id: 'data',
        name: 'Data & Network',
        icon: '📶',
        desc: 'Compare networks, find best data plans, offline tips.'
      },
      {
        id: 'scam',
        name: 'Scam Shield',
        icon: '🕵️',
        badge: 'Hot',
        desc: 'Check numbers & links. Learn common Nigerian scams.'
      },
      {
        id: 'health',
        name: 'Health Finder',
        icon: '🏥',
        desc: 'Nearby clinics, pharmacies, emergency numbers & tips.'
      },
      {
        id: 'services',
        name: 'Find Artisan',
        icon: '🔧',
        desc: 'Verified plumbers, electricians, mechanics near you.'
      },
      {
        id: 'waste',
        name: 'Waste & Water',
        icon: '🗑️',
        desc: 'Report waste, find collection points, flood & water alerts.'
      }
    ];

    // Mock data for modules
    const MOCK = {
      power: {
        areas: [
          { name: 'Ikeja', status: 'bad', note: 'No light since 6am' },
          { name: 'Lekki Phase 1', status: 'ok', note: 'Stable since yesterday' },
          { name: 'Surulere', status: 'warn', note: 'On & off every 2hrs' },
          { name: 'Yaba', status: 'bad', note: 'Complete blackout' },
          { name: 'Ikorodu', status: 'warn', note: 'Light expected by evening' }
        ],
        tips: [
          'Invest in a good inverter + solar panel combo for long-term savings.',
          'Keep a charged power bank and LED lantern for essentials.',
          'Report persistent outages to your Disco via their official channels.'
        ]
      },
      safety: {
        routes: [
          { from: 'Lagos', to: 'Ibadan', risk: 'Medium', note: 'Potholes on both sides, ok during day' },
          { from: 'Abuja', to: 'Kaduna', risk: 'High', note: 'Avoid night travel. Use convoy if possible' },
          { from: 'Port Harcourt', to: 'Aba', risk: 'Medium', note: 'Traffic heavy, some road works' },
          { from: 'Kano', to: 'Kaduna', risk: 'High', note: 'Recent incidents reported' }
        ]
      },
      prices: {
        items: [
          { name: 'Rice (50kg)', price: '₦78,000', change: '+4%', up: true },
          { name: 'Garri (paint bucket)', price: '₦4,800', change: '-2%', up: false },
          { name: 'Beans (1 measure)', price: '₦1,200', change: '+8%', up: true },
          { name: 'Petrol (1L)', price: '₦1,050', change: '0%', up: false },
          { name: 'Bread (Agege)', price: '₦900', change: '+5%', up: true },
          { name: 'Tomatoes (paint)', price: '₦6,500', change: '-3%', up: false }
        ]
      },
      jobs: [
        { title: 'Sales Representative', company: 'FMCG Distributor', loc: 'Lagos', type: 'Full-time', pay: '₦80k–120k' },
        { title: 'Graphic Designer (Freelance)', company: 'Remote', loc: 'Anywhere', type: 'Gig', pay: '₦15k–40k/project' },
        { title: 'Delivery Rider', company: 'Logistics Co.', loc: 'Abuja', type: 'Full-time', pay: '₦70k + fuel' },
        { title: 'Teacher (Primary)', company: 'Private School', loc: 'Port Harcourt', type: 'Full-time', pay: '₦60k–90k' },
        { title: 'Social Media Manager', company: 'Startup', loc: 'Remote', type: 'Part-time', pay: '₦50k–80k' }
      ],
      networks: [
        { name: 'MTN', strength: 'Good', data: 'Best for coverage', plan: '1GB = ₦500 (night)' },
        { name: 'Airtel', strength: 'Very Good', data: 'Fastest in cities', plan: '2GB = ₦1,000' },
        { name: 'Glo', strength: 'Fair', data: 'Cheap night plans', plan: '1.5GB = ₦500' },
        { name: '9mobile', strength: 'Fair', data: 'Good for calls', plan: '1GB = ₦500' }
      ],
      scams: [
        { type: 'Fake Job Offer', desc: 'Messages claiming Dangote, NNPC or bank jobs asking for "processing fee"' },
        { type: 'OTP / Bank Alert', desc: 'Someone calls saying they need your OTP to "reverse a transaction"' },
        { type: 'WhatsApp Investment', desc: 'Groups promising 50–100% returns in days. Always a scam.' },
        { type: 'Delivery Ransom', desc: 'Fake courier calls saying package is held and needs payment' },
        { type: 'Romance / Yahoo', desc: 'Long-distance "love" that eventually asks for money or gifts' }
      ],
      health: {
        emergency: [
          { name: 'Police Emergency', num: '199' },
          { name: 'Ambulance / FRSC', num: '122' },
          { name: 'Fire Service', num: '112' },
          { name: 'NEMA', num: '0800-2255-6362' }
        ],
        facilities: [
          { name: 'Lagos University Teaching Hospital', type: 'Hospital', area: 'Idi-Araba' },
          { name: 'National Hospital Abuja', type: 'Hospital', area: 'Central Area' },
          { name: 'HealthPlus Pharmacy', type: 'Pharmacy', area: 'Multiple locations' },
          { name: 'MedPlus', type: 'Pharmacy', area: 'Major cities' }
        ]
      },
      services: [
        { name: 'Chinedu Okeke', skill: 'Electrician', rating: 4.8, area: 'Surulere', verified: true },
        { name: 'Amina Yusuf', skill: 'Plumber', rating: 4.6, area: 'Ikeja', verified: true },
        { name: 'Tunde Bakare', skill: 'Generator Repair', rating: 4.9, area: 'Yaba', verified: true },
        { name: 'Grace Eze', skill: 'AC Technician', rating: 4.7, area: 'Lekki', verified: false },
        { name: 'Ibrahim Musa', skill: 'Mechanic', rating: 4.5, area: 'Ikorodu', verified: true }
      ],
      waste: {
        tips: [
          'Separate plastics and bottles — many recyclers pay for them.',
          'Report blocked drainages early to avoid flood during rainy season.',
          'Boil or filter water from unknown sources. Use waterguard when possible.'
        ]
      }
    };
