export const PROJECT_CATEGORIES = [
    { id: 'all', label: 'All Projects' },
    { id: 'food-ordering', label: 'Food & Ordering' },
    { id: 'qr-nfc', label: 'QR & NFC Suites' },
    { id: 'saas-apps', label: 'SaaS & Web Apps' },
    { id: 'lifestyle-retail', label: 'Lifestyle & Retail' }
]

export const PROJECTS = [
    {
        id: 'zaika',
        title: 'PM Zaika Restaurant',
        subtitle: 'Online Ordering Platform & Smart QR Suite',
        category: 'food-ordering',
        categoryLabel: 'Food & Ordering',
        location: 'Patna, Bihar',
        year: '2026',
        featured: true,
        span: 6,
        theme: {
            accent: '#d4a234',
            secondary: '#e8a317',
            surface: '#16120c'
        },
        description:
            'Full-stack online ordering web app ("Taste Bhi Best Bhi") paired with an in-restaurant QR ordering & ReviewPulse feedback system for authentic Mughlai, Biryani, and Tandoor dining.',
        challenge:
            'PM Zaika needed a zero-commission direct ordering storefront plus an instant tabletop QR experience so dine-in guests could browse live dishes, place orders, and share verified Google reviews.',
        solution:
            'Engineered a Next.js 16 + React 19 storefront with GSAP & Framer Motion micro-interactions, real-time Firebase Firestore store settings, floating cart drawer, Web Push notifications, and a companion QR feedback portal.',
        highlights: [
            'Live menu search, veg/non-veg toggles & category filtering',
            'Real-time Firestore store open/closed sync & announcements',
            'Slide-over cart drawer with instant WhatsApp & online checkout',
            'Companion tabletop QR review drafting & loyalty portal'
        ],
        deliverables: ['Ordering Web App', 'Admin & Menu Sync', 'Tabletop QR Suite', 'Web Push Alerts'],
        tags: ['Next.js 16', 'React 19', 'Firebase', 'GSAP', 'Framer Motion', 'QR Suite'],
        logo: '/assets/projects/zaika-logo.png',
        photo: '/assets/projects/zaika-biryani.webp',
        previewType: 'zaika'
    },
    {
        id: 'badshah',
        title: 'Biryani Badshah',
        subtitle: 'Ordering Web App, Android App & ReviewPulse',
        category: 'food-ordering',
        categoryLabel: 'Food & Ordering',
        location: 'Phulwari Sharif, Patna',
        year: '2026',
        featured: true,
        span: 6,
        theme: {
            accent: '#22c55e',
            secondary: '#f59e0b',
            surface: '#0b1911'
        },
        description:
            'Enterprise restaurant ordering system with hybrid MongoDB + Firebase sync, RBAC admin desk, Telegram kitchen alerts, VIP Loyalty Club, and a Capacitor Android order companion app.',
        challenge:
            'High-volume biryani orders required instantaneous kitchen notifications, multi-role admin control, and a repeatable dine-in review loop without relying on third-party aggregator fees.',
        solution:
            'Built a Next.js + MongoDB + Firestore ordering engine with real-time Telegram alerts, Hindi voice/banner announcements, and a native Android Capacitor app alongside a custom-branded ReviewPulse QR system.',
        highlights: [
            'Dual-database sync: MongoDB transactional orders + Firestore live state',
            'Native Android order-alert app packaged with Capacitor',
            'VIP Loyalty Club, dynamic checkout math & Telegram alerts',
            'RBAC admin desk & AI-assisted QR review drafting'
        ],
        deliverables: ['Ordering Platform', 'Android App (APK)', 'RBAC Admin Desk', 'ReviewPulse QR'],
        tags: ['Next.js', 'MongoDB', 'Firebase', 'Capacitor', 'Telegram API', 'Tailwind CSS'],
        logo: '/assets/projects/badshah-logo.png',
        photo: '/assets/projects/zaika-biryani.webp',
        previewType: 'badshah'
    },
    {
        id: 'biryani-station',
        title: 'Biryani Station',
        subtitle: 'Digital Menu, Ordering & Restaurant Brand',
        category: 'food-ordering',
        categoryLabel: 'Food & Ordering',
        location: 'Hospitality & Dining',
        year: '2026',
        featured: false,
        span: 4,
        theme: {
            accent: '#f97316',
            secondary: '#fbbf24',
            surface: '#19100a'
        },
        description:
            'Speed-focused digital menu and mobile-first ordering showcase designed for handi and dum biryani lovers, pairing expressive culinary visuals with frictionless table & takeaway ordering.',
        challenge:
            'Walk-in and takeaway diners needed an instant, clutter-free menu that loads rapidly on mobile networks and converts appetite straight into confirmed orders.',
        solution:
            'Crafted a dark-ember mobile-first menu interface featuring clear portion pricing, combo highlights, quick-add order routing, and tabletop QR integration.',
        highlights: [
            'Mobile-first visual menu spotlighting signature dum & handi biryanis',
            'Instant half/full portion selector & combo upsell cards',
            'Direct WhatsApp & counter QR order handoff',
            'Fast-loading responsive UI built for dine-in & takeaway traffic'
        ],
        deliverables: ['Brand UI/UX', 'Interactive Menu', 'Express Order Flow', 'QR Integration'],
        tags: ['React', 'Next.js', 'Tailwind CSS', 'Mobile-First', 'Smart QR'],
        previewType: 'biryani-station'
    },
    {
        id: 'biryani-charminar',
        title: 'Biryani Charminar',
        subtitle: 'Smart QR & AI Review Intelligence',
        category: 'qr-nfc',
        categoryLabel: 'QR & NFC Suites',
        location: 'Patna, Bihar',
        year: '2026',
        featured: false,
        span: 4,
        theme: {
            accent: '#f59e0b',
            secondary: '#fb7185',
            surface: '#16110a'
        },
        description:
            'Dedicated ReviewPulse QR feedback and AI-assisted Google review platform enabling diners to share 30-second feedback while automatically routing private service recovery.',
        challenge:
            'Happy guests rarely leave Google reviews on their own, while dissatisfied guests often skip talking to staff before posting publicly.',
        solution:
            'Deployed a single-tenant PWA with printable tabletop QR campaigns, AI review draft generation, one-tap Google handoff, and private feedback capture for management.',
        highlights: [
            '30-second mobile QR flow with AI-assisted authentic review drafting',
            'Smart sentiment routing: 5-star Google handoff vs. private feedback',
            'Printable tabletop QR stands, bill inserts & campaign tracking',
            'Offline-resilient PWA + CSV customer portal export'
        ],
        deliverables: ['ReviewPulse PWA', 'AI Review Drafter', 'QR Campaigns', 'Analytics Dashboard'],
        tags: ['Next.js 16', 'Supabase', 'AI Drafting', 'PWA', 'QR Engine'],
        previewType: 'charminar'
    },
    {
        id: 'ladys-era',
        title: "Lady's Era",
        subtitle: 'NFC + Smart QR Brand & Review Experience',
        category: 'lifestyle-retail',
        categoryLabel: 'Lifestyle & Retail',
        location: 'Boutique & Lifestyle',
        year: '2026',
        featured: false,
        span: 4,
        theme: {
            accent: '#ec4899',
            secondary: '#c084fc',
            surface: '#190d16'
        },
        description:
            "Bespoke NFC + Smart QR Google review card and mobile brand touchpoint crafted for Lady's Era, turning every counter checkout and packaging unboxing into verified local trust.",
        challenge:
            "A modern women's lifestyle and retail brand needed an aesthetic, tap-ready customer touchpoint that felt elevated rather than like a generic plastic QR sticker.",
        solution:
            "Designed a custom NFC + QR card system paired with an editorial rose-gold mobile experience that lets shoppers tap or scan to leave authentic reviews and connect effortlessly.",
        highlights: [
            'Custom-designed NFC + QR review cards for counter & packaging',
            'Editorial rose-gold mobile flow tailored to boutique aesthetics',
            'One-tap Google review handoff with zero app install required',
            'Scan & engagement tracking for retail promotions'
        ],
        deliverables: ['NFC + QR Card Suite', 'Brand Touchpoint UI', 'Tap-to-Review Flow', 'Print-Ready Assets'],
        tags: ['NFC + QR', 'ReviewPulse', 'Brand UI', 'Mobile Web', 'Retail'],
        previewType: 'ladys-era'
    },
    {
        id: 'fit-fiber-gym',
        title: 'Fit Fiber Gym',
        subtitle: 'Geo-Verified Attendance & Streak Loyalty PWA',
        category: 'saas-apps',
        categoryLabel: 'SaaS & Web Apps',
        location: 'Phulwari Sharif, Patna',
        year: '2026',
        featured: false,
        span: 4,
        theme: {
            accent: '#00f0ff',
            secondary: '#10b981',
            surface: '#091119'
        },
        description:
            'Static wall-QR gym check-in PWA featuring server-side Haversine GPS geofencing (75m radius), a 30-day inactivity-window streak engine, atomic points ledger, and admin command center.',
        challenge:
            'Preventing proxy check-ins and motivating consistent gym attendance without expensive biometric turnstile hardware.',
        solution:
            'Built a TypeScript Next.js 16 + Firebase PWA where members scan a permanent wall QR code validated server-side against exact Patna gym coordinates and active membership status.',
        highlights: [
            'Server-side Haversine GPS proximity check within 75-meter boundary',
            '30-day inactivity-window streak engine with milestone bonuses (7–100 days)',
            'Atomic points ledger & rewards catalogue (shakes, gear, PT sessions)',
            'Admin command center with audited corrections & wall QR poster print'
        ],
        deliverables: ['Member Check-In PWA', 'GPS Geofence API', 'Streak & Rewards Engine', 'Admin Command Desk'],
        tags: ['Next.js 16', 'TypeScript', 'Firebase', 'Haversine GPS', 'Tailwind v4', 'PWA'],
        previewType: 'gym'
    },
    {
        id: 'motu-seth',
        title: 'Motu Seth (Three Star)',
        subtitle: 'Multi-Campaign QR Feedback & CRM Portal',
        category: 'qr-nfc',
        categoryLabel: 'QR & NFC Suites',
        location: 'Hospitality',
        year: '2026',
        featured: false,
        span: 4,
        theme: {
            accent: '#fbbf24',
            secondary: '#38bdf8',
            surface: '#0f131d'
        },
        description:
            'Smart QR customer feedback, interactive dining quiz, and Upstash rate-limited CRM portal built for Motu Seth Restaurant with offline PWA resilience.',
        challenge:
            'Capturing structured dine-in insights across multiple tables and campaigns while keeping API endpoints fast and protected against spam.',
        solution:
            'Delivered a Next.js + Supabase + Upstash Redis ReviewPulse platform with custom campaign slugs, AI review drafting, and downloadable customer CRM reports.',
        highlights: [
            'Dynamic campaign slugs (/r/[slug]) for tables, bills & takeaway bags',
            'AI-assisted review drafting + private owner escalation',
            'Upstash Redis rate-limiting & Supabase row-level security',
            'Installable PWA with offline fallback indicator'
        ],
        deliverables: ['QR Feedback App', 'Campaign Analytics', 'Rate-Limited API', 'CRM Export'],
        tags: ['Next.js 16', 'Supabase', 'Upstash Redis', 'shadcn/ui', 'PWA'],
        previewType: 'motu'
    },
    {
        id: 'invoice-manager',
        title: 'Invoice Manager',
        subtitle: 'Billing, Receivables & PDFKit Engine',
        category: 'saas-apps',
        categoryLabel: 'SaaS & Web Apps',
        location: 'Business Operations',
        year: '2026',
        featured: false,
        span: 4,
        theme: {
            accent: '#14b8a6',
            secondary: '#2dd4bf',
            surface: '#071716'
        },
        description:
            'Zero-bloat self-hosted invoicing, receivables tracker, and PDFKit document engine powered by Node.js 22 built-in SQLite, JWT auth, audit logs, and automated backups.',
        challenge:
            'Managing client retainers, QR/web project invoices, partial payments, and expenses in a fast, private tool without monthly SaaS lock-in.',
        solution:
            'Engineered an Express + native SQLite web application with instant PDFKit invoice generation, versioned invoice history, expense tracking, and scheduled JSON snapshot backups.',
        highlights: [
            'Instant PDFKit invoice generation with itemized taxes & branding',
            'Native Node 22 SQLite persistence with invoice version history',
            'JWT authentication, Helmet hardening & rate-limited login',
            'Automated 24-hour JSON backup snapshots & mobile bottom-nav UI'
        ],
        deliverables: ['Billing Web App', 'PDFKit Engine', 'SQLite Store & Backups', 'Auth & Audit Logs'],
        tags: ['Node.js 22', 'Express', 'SQLite', 'PDFKit', 'JWT Auth'],
        previewType: 'invoice'
    },
    {
        id: 'pfc-patna',
        title: 'PFC — Patna Fried Chicken',
        subtitle: 'In-Restaurant Ordering & NFC/QR Review System',
        category: 'food-ordering',
        categoryLabel: 'Food & Ordering',
        location: 'Patna, Bihar',
        year: '2026',
        featured: false,
        span: 6,
        theme: {
            accent: '#ef4444',
            secondary: '#f59e0b',
            surface: '#1a0b0b'
        },
        description:
            'In-restaurant digital ordering flow paired with NFC + Google Review QR cards designed to speed up counter queues and boost local search visibility for Patna Fried Chicken.',
        challenge:
            'Busy quick-service diners needed fast self-ordering at tables alongside an effortless way to grow verified Google Maps reviews.',
        solution:
            'Delivered an in-restaurant ordering interface combined with custom NFC + QR tabletop cards for frictionless ordering and post-meal feedback.',
        highlights: [
            'Quick-service digital menu & in-restaurant table ordering flow',
            'NFC + QR tabletop review cards at counter & dining tables',
            'Combo & crispy meal visual categorization for higher ticket size',
            'On-site deployment & staff workflow onboarding'
        ],
        deliverables: ['In-Restaurant Ordering', 'NFC + QR Cards', 'On-Site Setup', 'Menu UI'],
        tags: ['React', 'Ordering System', 'NFC + QR', 'QSR UI'],
        previewType: 'pfc'
    },
    {
        id: 'maa-parvati',
        title: 'Maa Parvati Restaurant',
        subtitle: 'Restaurant Ordering & Smart Review Card Suite',
        category: 'qr-nfc',
        categoryLabel: 'QR & NFC Suites',
        location: 'Patna, Bihar',
        year: '2026',
        featured: false,
        span: 6,
        theme: {
            accent: '#fb923c',
            secondary: '#facc15',
            surface: '#191109'
        },
        description:
            'End-to-end restaurant ordering system and NFC + QR Google Review card deployment helping Maa Parvati Restaurant modernize dine-in operations and customer retention.',
        challenge:
            'Transitioning a traditional family restaurant from paper menus and manual billing to a unified digital ordering and reputation system.',
        solution:
            'Implemented a tailored in-restaurant ordering setup and NFC + QR review card touchpoints for smooth guest ordering and consistent 5-star review growth.',
        highlights: [
            'Streamlined digital menu & in-restaurant order management',
            'NFC + QR review cards integrated into dining tables',
            'Clean bilingual-friendly category navigation for families',
            'Full on-site configuration and staff training'
        ],
        deliverables: ['Ordering System', 'NFC + QR Cards', 'On-Site Integration', 'Staff Onboarding'],
        tags: ['Ordering System', 'NFC + QR', 'Hospitality', 'Web App'],
        previewType: 'maa-parvati'
    }
]

export const ARCHIVE_PROJECTS = [
    {
        title: 'Smart Construction Developers',
        category: 'Corporate Website',
        tags: ['React', 'Corporate'],
        url: 'https://scd.net.in/'
    },
    {
        title: 'Suvidha Travels',
        category: 'Travel & Booking',
        tags: ['Next.js', 'Tourism'],
        url: 'https://suvidhatravels.vercel.app/'
    },
    {
        title: 'MIA Patna',
        category: 'Educational Institution',
        tags: ['React', 'CMS'],
        url: 'https://miapatna.vercel.app/'
    },
    {
        title: 'Apna Swaad',
        category: 'Restaurant & Ordering',
        tags: ['React', 'Food'],
        url: 'https://apnaswaad.vercel.app/'
    },
    {
        title: 'Banquet Lake',
        category: 'Hospitality & Events',
        tags: ['Next.js', 'Events'],
        url: 'https://banquet-lake.vercel.app/'
    }
]
