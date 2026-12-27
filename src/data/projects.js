export const PROJECT_CATEGORIES = [
    { id: 'all', label: 'All Projects' },
    { id: 'food-ordering', label: 'Food & Ordering' },
    { id: 'saas-apps', label: 'SaaS & Web Apps' },
    { id: 'lifestyle-retail', label: 'Lifestyle & Retail' }
]

export const PROJECTS = [
    {
        id: 'zaika',
        title: 'PM Zaika Restaurant',
        subtitle: 'Live Website & Dine-In QR Ordering App',
        category: 'food-ordering',
        categoryLabel: 'Food & Ordering',
        location: 'Patna, Bihar',
        year: '2026',
        featured: true,
        span: 6,
        url: 'https://www.pmzaikarestaurant.in/',
        urlLabel: 'Visit pmzaikarestaurant.in',
        secondaryUrl: 'https://zaika-order.vercel.app/order/default/menu',
        secondaryLabel: 'Open QR Menu App',
        theme: {
            accent: '#d4a234',
            secondary: '#e8a317',
            surface: '#16120c'
        },
        description:
            'Complete digital dining ecosystem for PM Zaika — combining pmzaikarestaurant.in (online delivery & table reservation) with a dedicated Dine-In & Parcel QR ordering web app with live order tracking.',
        challenge:
            'PM Zaika needed both a high-trust public restaurant storefront for online delivery/reservations and a lightning-fast dark-mode QR table ordering menu for dine-in guests.',
        solution:
            'Built two tightly integrated Next.js applications: the flagship restaurant website (10K+ satisfied diners, table booking, gallery) and the zaika-order QR menu app with Dine-In/Parcel switching, loyalty points, and live order tracking.',
        highlights: [
            'Flagship website (pmzaikarestaurant.in) with live kitchen status & table booking',
            'QR Ordering App (zaika-order) with Dine-In (Table) & Parcel (Pack) modes',
            'Real-time order tracking (#ORD), loyalty points & smart search/veg/rating filters',
            'Firebase Firestore live menu sync, floating cart bar & Web Push alerts'
        ],
        deliverables: ['Restaurant Website', 'QR Table Ordering App', 'Live Order Tracker', 'Loyalty & Admin Sync'],
        tags: ['Next.js 16', 'React 19', 'Firebase', 'GSAP', 'Framer Motion', 'Live QR Menu'],
        logo: '/assets/projects/zaika-logo.png',
        photo: '/assets/projects/zaika-biryani.webp',
        desktopShot: '/assets/projects/pmzaika-web.jpg',
        mobileShot: '/assets/projects/zaika-order.jpg',
        previewType: 'zaika'
    },
    {
        id: 'badshah',
        title: 'Biryani Badshah',
        subtitle: 'Guest Feedback Portal, Table Ordering & Android App',
        category: 'food-ordering',
        categoryLabel: 'Food & Ordering',
        location: 'Phulwari Sharif, Patna',
        year: '2026',
        featured: true,
        span: 6,
        url: 'https://biriyani-badshah.vercel.app/r/biryani-badshah-patna-main',
        urlLabel: 'Visit Live Portal',
        theme: {
            accent: '#22c55e',
            secondary: '#f59e0b',
            surface: '#0b1911'
        },
        description:
            'Royal dining feedback & table ordering portal paired with a full-stack online ordering backend, VIP Loyalty Club, Telegram kitchen alerts, and Capacitor Android order companion app.',
        challenge:
            'High-volume biryani orders required instantaneous kitchen notifications, direct helpline/complaint resolution, and a 30-second dine-in review & table-ordering flow.',
        solution:
            'Delivered the live ReviewPulse + Table Ordering portal (biriyani-badshah.vercel.app) backed by MongoDB + Firestore sync, Telegram alerts, and a native Android Capacitor app.',
        highlights: [
            '30-second 5-question guest feedback & AI-assisted Google review flow',
            'Direct "Order Food through Table" & admin-direct complaint escalation',
            'Dual-database sync (MongoDB + Firestore) & native Android Capacitor app',
            'One-tap helpline copy/call, VIP Loyalty Club & Telegram kitchen alerts'
        ],
        deliverables: ['Live Guest & Table Portal', 'Android Order App', 'RBAC Admin Desk', 'VIP Loyalty & QR'],
        tags: ['Next.js', 'MongoDB', 'Firebase', 'Capacitor', 'Telegram API', 'ReviewPulse'],
        logo: '/assets/projects/badshah-logo.png',
        photo: '/assets/projects/zaika-biryani.webp',
        mobileShot: '/assets/projects/badshah-qr.jpg',
        previewType: 'badshah'
    },
    {
        id: 'biryani-station',
        title: 'Biriyani Station',
        subtitle: 'Authentic Dum & Kawabs Ordering Platform',
        category: 'food-ordering',
        categoryLabel: 'Food & Ordering',
        location: 'Phulwari Sharif, Patna',
        year: '2026',
        featured: false,
        span: 6,
        url: 'https://biriyanistation.in/',
        urlLabel: 'Visit biriyanistation.in',
        theme: {
            accent: '#f97316',
            secondary: '#fbbf24',
            surface: '#19100a'
        },
        description:
            'Full mobile-first biryani ordering storefront (biriyanistation.in) celebrating slow-fire clay-oven dum biryani and kawabs with persistent bottom navigation, live cart, and order tracking.',
        challenge:
            "Stand out in Patna's competitive biryani market with an atmospheric, app-like mobile storefront that converts hungry visitors straight into cart orders.",
        solution:
            'Crafted biriyanistation.in with rich editorial typography ("Zaiqa Lazeez · Slow Fire"), instant bottom-bar navigation (Home, Menu, Cart, Orders, Sign In), and fast checkout.',
        highlights: [
            'Live production storefront at biriyanistation.in ("Est. 2026 · Patna")',
            'App-style bottom navigation bar: Home, Menu, Cart badge, Orders & Sign In',
            'Editorial dark culinary hero showcasing hardwood coal dum cooking',
            'Fast mobile cart drawer and direct order management flow'
        ],
        deliverables: ['Production Web App', 'Brand UI/UX', 'Cart & Order Flow', 'Mobile Navigation'],
        tags: ['Next.js', 'React', 'Mobile-First', 'E-Commerce', 'Custom Domain'],
        mobileShot: '/assets/projects/biriyanistation.jpg',
        previewType: 'biryani-station'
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
        span: 6,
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
        span: 6,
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
        id: 'invoice-manager',
        title: 'Invoice Manager',
        subtitle: 'Billing, Receivables & Analytics Dashboard',
        category: 'saas-apps',
        categoryLabel: 'SaaS & Web Apps',
        location: 'Business Operations',
        year: '2026',
        featured: false,
        span: 6,
        theme: {
            accent: '#14b8a6',
            secondary: '#2dd4bf',
            surface: '#071716'
        },
        description:
            'Self-hosted billing, receivables analytics & PDFKit invoice generator with live status breakdown charts, monthly revenue tracking, split payments, staff access, and audit logs.',
        challenge:
            'Managing client retainers, QR/web project invoices, partial payments, and expenses in a fast, private tool without monthly SaaS lock-in.',
        solution:
            'Engineered an Express + native Node 22 SQLite dashboard with real-time KPIs (invoiced, received, outstanding, net profit), status charts, PDFKit generation, and automated backups.',
        highlights: [
            'Interactive KPIs: Total Invoiced, Received, Outstanding, Overdue & Net Profit',
            'Live Status Breakdown donut chart & Revenue by Month bar analytics',
            'Top Customers & Top Products drill-down, Split, Reports & Audit Logs',
            'Native Node 22 SQLite persistence, JWT auth, PDFKit export & auto-backups'
        ],
        deliverables: ['Analytics Dashboard', 'PDFKit Engine', 'SQLite Store & Backups', 'Staff & Audit Logs'],
        tags: ['Node.js 22', 'Express', 'SQLite', 'PDFKit', 'JWT Auth'],
        desktopShot: '/assets/projects/invoice-dashboard.png',
        previewType: 'invoice'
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
