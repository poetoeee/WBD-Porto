/* ==================================================================
   CONTENT: everything you will want to edit lives in this file.
   No build step. Save the file and refresh the browser.

   IMAGES
   - Photos:   assets/images/photos/01.jpg … 12.jpg
   - Projects: assets/images/projects/<slug>.jpg   (slug is set per project)
   - Logos:    assets/images/logos/<file>.png       (set per experience row)
   Missing photos/screenshots show a random placeholder, and missing
   logos show the initials in `short`, so files can be added one by one.
   Photos: long edge ~2000px, JPG or WebP, under ~500 KB each.
   Logos: square-ish PNG or SVG with transparent background.

   SIGNATURE
   - See SIGNATURE at the bottom.
   ================================================================== */

const LINKS = {
  email: 'muhammadedo017@gmail.com',
  linkedin: 'https://linkedin.com/in/muhammadedo',
  github: 'https://github.com/poetoeee',
  instagram: 'https://www.instagram.com/edoaprima/',
};

/* Personal page: period, organisation and role only.
   Hovering a row shows `logo` (or the `short` initials if the file is missing). */
const EXPERIENCE = [
  { group: 'Work', items: [
    { period: 'Mar 2025 – Present', org: 'Nakayama ITB de Labo', role: 'Research Software Engineer Intern', short: 'Nakayama', logo: 'assets/images/logos/nakayama.png', logoFill: true },
    { period: 'Aug 2026 – Present', org: 'XLSMART', role: 'Fullstack Developer Intern', short: 'XLSMART', logo: 'assets/images/logos/xlsmart.svg' },
    { period: 'Oct – Dec 2024', org: 'Comlabs-USDI ITB', role: 'Computational Lab Practical Assistant', short: 'Comlabs', logo: 'assets/images/logos/comlabs.png' },
  ]},
  { group: 'Organizations', items: [
    { period: 'Jan 2025 – Apr 2026', org: 'HMIF ITB', role: 'Staff of Career Development', short: 'HMIF', logo: 'assets/images/logos/hmif.png' },
    { period: 'Jan – Dec 2025', org: 'Unit Robotika ITB', role: 'Head of Programming, Dago Hoogeschool', short: 'URO', logo: 'assets/images/logos/robotika.png' },
    { period: 'Apr 2024 – Apr 2025', org: 'Unit Bulutangkis ITB', role: 'Staff of Intracampus', short: 'UBT', logo: 'assets/images/logos/bulutangkis.jpg' },
    { period: 'May – Dec 2024', org: 'GAMAIS ITB', role: 'Staff of Internal Control Unit', short: 'GMS', logo: 'assets/images/logos/gamais.png' },
  ]},
  { group: 'Education', items: [
    { period: '2023 – Present', org: 'Institut Teknologi Bandung', role: 'B.Eng. Informatics Engineering', short: 'ITB', logo: 'assets/images/logos/itb.svg' },
  ]},
];

/* Photos field. shape: 'portrait' | 'landscape' | 'square' (crop of the tile).
   caption is optional and only shows in the full-screen viewer. */
const PHOTOS = [
  { src: 'assets/images/photos/01.jpg', shape: 'square', alt: 'Campus building with layered red roofs under a blue sky' },
  { src: 'assets/images/photos/02.jpg', shape: 'landscape', alt: 'Silhouettes of people walking outside a stadium at dusk' },
  { src: 'assets/images/photos/03.jpg', shape: 'portrait', alt: 'Tall trees on a lawn in front of a traditional-roofed hall' },
  { src: 'assets/images/photos/04.jpg', shape: 'landscape', alt: 'Lake with floating plants below forested hills' },
  { src: 'assets/images/photos/05.jpg', shape: 'portrait', alt: 'Beach and waves framed by tree branches' },
  { src: 'assets/images/photos/06.jpg', shape: 'portrait', alt: 'Swing carousel spinning against a blue sky' },
  { src: 'assets/images/photos/07.jpg', shape: 'square', alt: 'People in the sea at golden sunset' },
  { src: 'assets/images/photos/08.jpg', shape: 'portrait', alt: 'Stone gateway covered in pink bougainvillea' },
];

/* One line shown on the series card above the project list. */
const SERIES = {
  'Smart Presentation': "Nakayama's interactive 3D product showcase, rebuilt for exhibitions in Jakarta, the Czech Republic and Uzbekistan.",
};

/* Portfolio > Projects. Newest first. cat is used for the filter chips.
   img defaults to assets/images/projects/<slug>.jpg when left out.
   Projects with the same `series` are shown together as a stack of prints
   at the top of the list; `edition` is the label on each print. */
const PROJECTS = [
  { slug: 'sp-uzexpo', series: 'Smart Presentation', edition: 'Uzbekistan', title: 'Smart Presentation: UzExpo', year: '2026', cat: '3D',
    summary: "Exhibition edition of Nakayama's interactive 3D showcase for an energy expo in Uzbekistan, built around the company's container micro-hydro unit.",
    highlights: ['Guided tour through the inside of the container, with the camera kept from clipping into the machine.', 'Site intro scene and a revamped micro-hydro map.', 'Annotated parts list: every hotspot opens a card with details and media.', 'Auto-rotate that stays on across idle time and model switches.'],
    tech: ['Three.js', 'GSAP', 'JavaScript', 'PHP'], links: [{ label: 'GitHub', url: 'https://github.com/itbdelaboprogramming/Smart_Presentation_Exhibition_UzExpo_2026-' }] },
  { slug: 'sp-czech', series: 'Smart Presentation', edition: 'Czech Republic', title: 'Smart Presentation: Czech Republic', year: '2026', cat: '3D',
    summary: "Exhibition edition for the Czech Republic showing Nakayama's NE100JP and NAS1200T together, with a parts list you can filter by unit and an autoplay tour.",
    highlights: ['Autoplay tour that flies the camera through every annotated part.', 'Several catalogs and videos per product, with a custom video player and a fit-to-width PDF viewer.', 'Music and voice-over resume where they left off after a video closes.', 'Smoother animation mode after removing label occlusion raycasts.'],
    tech: ['Three.js', 'GSAP', 'JavaScript', 'PHP'], links: [{ label: 'GitHub', url: 'https://github.com/itbdelaboprogramming/Smart_Presentation_Exhibition_Czech_2026' }] },
  { slug: 'sp-jakarta', series: 'Smart Presentation', edition: 'Jakarta', title: 'Smart Presentation: Jakarta', year: '2026', cat: '3D',
    summary: "Exhibition edition for Jakarta featuring Nakayama's ZNS plant. Visitors explore the machine part by part, and the whole build runs offline on the venue machine.",
    highlights: ['Annotation layer with GSAP camera flights and an outline highlight that keeps the part\'s surface visible.', 'Tagging tool for mapping raw CAD meshes to product parts in bulk.', 'Every dependency bundled locally, so it runs without internet.', 'Per-part voice-over, product PDF and plant video, in English and Japanese.'],
    tech: ['Three.js', 'GSAP', 'JavaScript', 'PHP'], links: [{ label: 'GitHub', url: 'https://github.com/itbdelaboprogramming/Smart_Presentation_Exhibition_Jakarta_2026' }] },
  { slug: 'nimons360', title: 'Nimons360', year: '2026', cat: 'Mobile',
    summary: 'Kotlin-native Android family safety app with real-time location sharing, live WebSocket presence, FCM push notifications, and offline-capable local storage.',
    highlights: ['Real-time location on an interactive map via WebSocket with live presence.', 'Background location upload while the app is closed.', 'FCM push: manual messages and time-based greetings.', 'OWASP Mobile security analysis and mitigations.'],
    tech: ['Kotlin', 'Jetpack Compose', 'WebSocket', 'Firebase FCM', 'Room', 'Retrofit'], links: [] },
  { slug: 'cnn-rnn-from-scratch', title: 'CNN & RNN/LSTM from scratch', year: '2026', cat: 'AI/ML',
    summary: 'CNN and RNN/LSTM forward propagation implemented from scratch in NumPy: image classification across 16 architectures, plus an encoder-decoder captioning pipeline on Flickr8k.',
    highlights: ['Conv2D, LocallyConnected2D, pooling and activations using only NumPy.', 'Show-and-Tell style captioning with teacher forcing.', '12 RNN/LSTM variants evaluated with BLEU-4 and METEOR.'],
    tech: ['Python', 'NumPy', 'TensorFlow', 'Keras'], links: [] },
  { slug: 'ffnn', title: 'Feedforward Neural Network', year: '2026', cat: 'AI/ML',
    summary: 'FFNN module built from scratch with full forward/backward propagation, batch training, multiple activations and losses, L1/L2 regularization, and weight-distribution visualization.',
    highlights: ['Arbitrary depth and per-layer activation functions.', 'MSE, BCE and CCE losses; L1/L2 regularization.', 'Benchmarked against scikit-learn MLPClassifier.'],
    tech: ['Python', 'NumPy', 'scikit-learn', 'Matplotlib'], links: [] },
  { slug: 'raft-kv', title: 'Raft Consensus KV Store', year: '2025', cat: 'Systems',
    summary: 'Distributed key-value store on a full Raft implementation: leader election, log replication, and dynamic membership change with CP guarantees.',
    highlights: ['Randomized election timeouts to resolve split votes.', 'Majority-quorum commit (⌊N/2⌋ + 1).', 'Add and remove nodes from a live cluster.', 'Rejects writes when quorum is unavailable.'],
    tech: ['TypeScript', 'Node.js', 'JSON-RPC', 'Docker'], links: [] },
  { slug: 'nimonspedia', title: 'Nimonspedia', year: '2025', cat: 'Web',
    summary: 'Full-stack multi-role marketplace: PHP e-commerce core extended with a React SPA and a Node.js WebSocket server for real-time auctions, chat and push notifications, behind Nginx in Docker Compose.',
    highlights: ['Live auctions with 15-second countdown reset on each bid.', 'Real-time chat with typing indicators and read receipts.', 'Web Push via Service Worker and VAPID.', 'Runtime feature flags from an admin dashboard.'],
    tech: ['PHP', 'React', 'Node.js', 'Socket.io', 'MySQL', 'Nginx', 'Docker'], links: [] },
  { slug: 'mdbms-storage', title: 'mDBMS Storage Manager', year: '2025', cat: 'Systems',
    summary: 'Storage layer of a from-scratch relational DBMS: block-based binary storage, B+ Tree and hash indexing, buffer pool, and statistics for the cost-based optimizer.',
    highlights: ['read_block / write_block on fixed-size disk blocks.', 'B+ Tree and hash indexes per column.', 'Buffer pool with dirty-block flush on checkpoint.'],
    tech: ['Python', 'Binary I/O', 'B+ Tree'], links: [] },
  { slug: '3d-catalog', title: '3D Catalog Model Viewer', year: '2025', cat: '3D',
    summary: 'Browser-based 3D model catalog and viewer built at Nakayama de Labo: upload, inspect, and annotate models directly in the browser.',
    highlights: ['Auto-generated thumbnails and object hierarchy tree.', 'Annotation system with CRUD and drag & drop.', 'Runtime mesh optimization for faster loading.'],
    tech: ['PHP', 'Three.js', 'SQLite', 'JavaScript'], links: [{ label: 'GitHub', url: 'https://github.com/itbdelaboprogramming/Mockup_Threejs_Php' }] },
  { slug: 'ats', title: 'Applicant Tracking System', year: '2025', cat: 'Algorithms',
    summary: 'CV parsing engine using KMP, Boyer-Moore and Aho-Corasick for exact matching, Levenshtein distance for fuzzy matching, and regex for structured extraction.',
    highlights: ['Exact keyword matching with three string algorithms.', 'Fuzzy matching via Levenshtein distance.'],
    tech: ['Python', 'Flet', 'Docker', 'MySQL'], links: [{ label: 'GitHub', url: 'https://github.com/Fariz36/Tubes3_10Internship0Job' }] },
  { slug: 'logistics', title: 'Logistics Management System', year: '2025', cat: 'Apps',
    summary: 'Logistics app grounded in SOLID and design patterns (Factory, Singleton, Repository, Adapter), with a user-extensible plugin system for analytics.',
    highlights: ['Courier, shipment and parcel management.', 'Plugin system for custom data analysis views.'],
    tech: ['Java', 'JavaFX', 'Design Patterns'], links: [{ label: 'GitHub', url: 'https://github.com/Labpro-21/if2010-tubes-2-2425-owo' }] },
  { slug: 'rush-hour', title: 'Rush Hour Puzzle Solver', year: '2025', cat: 'Algorithms',
    summary: 'Solves the Rush Hour sliding-block puzzle in minimum moves with uninformed and informed search.',
    highlights: ['UCS, IDS, A* and IDA*.', 'Blocking-pieces and Manhattan-distance heuristics.'],
    tech: ['Java', 'Swing'], links: [{ label: 'GitHub', url: 'https://github.com/poetoeee/Tucil3_13523096' }] },
  { slug: 'little-alchemy', title: 'Little Alchemy 2 Solver', year: '2025', cat: 'Web',
    summary: 'Go backend modelling recipes as a directed graph, running BFS/DFS to find solution paths, with a Next.js frontend.',
    highlights: ['Graph-based recipe modelling.', 'Selectable BFS/DFS with configurable recipe count.'],
    tech: ['Go', 'Next.js', 'Docker'], links: [{ label: 'GitHub (FE)', url: 'https://github.com/rafifrs/Tubes2_FE_SayMyName' }, { label: 'GitHub (BE)', url: 'https://github.com/Starath/Tubes2_BE_SayMyName' }] },
  { slug: 'retrieval', title: 'Audio & Image Retrieval', year: '2024', cat: 'Web',
    summary: 'Similarity search for MIDI audio and images: Flask backend with Mido and Pillow/SciPy, served to a Next.js client.',
    highlights: ['MIDI query-by-example.', 'Image retrieval ranked by similarity percentage.'],
    tech: ['Python', 'Flask', 'Next.js'], links: [{ label: 'GitHub', url: 'https://github.com/poetoeee/Algeo02-23024' }] },
  { slug: 'renovation-tracker', title: 'Renovation Tracker', year: '2024', cat: 'Apps',
    summary: 'Desktop tool for tracking tasks, budgets and timelines of home renovation projects.',
    highlights: ['Project and task tracking with status filters.', 'Per-task budget management.'],
    tech: ['Python', 'Tkinter', 'MySQL'], links: [{ label: 'GitHub', url: 'https://github.com/poetoeee/IF2150-2024-K02-G09-Rebuilt' }] },
];

/* Portfolio > Awards. Shown as cards: `rank` is the big text, `suffix` sits
   next to it (2 + nd). The first entry is drawn as the wide featured card with
   the Space Apps orbit scene (its logo is never tilted, per their brand guide).
   `coins`: 3D medallions on the other cards. `c` is the coin colour. */
const AWARDS = [
  { year: '2025', kind: 'Hackathon', rank: 'Global Nominee', title: 'Best Innovation Award', org: 'NASA International Space Apps Challenge',
    logo: 'assets/images/awards/spaceapps.svg' },
  { year: '2025', kind: 'Competitive programming', rank: '32', suffix: 'nd', title: 'Global leaderboard, top 100', org: 'IYCL · Mekari × Money Forward',
    coins: [{ src: 'assets/images/awards/mekari.png', alt: 'Mekari', c: '#6D3CF5' }, { src: 'assets/images/awards/moneyforward.svg', alt: 'Money Forward', c: '#EE7A1C' }] },
  { year: '2024', kind: 'Competitive programming', rank: '2', suffix: 'nd', title: 'National Competitive Programming', org: 'Universitas Muhammadiyah Surakarta',
    coins: [{ src: 'assets/images/awards/ums.png', alt: 'UMS', c: '#2A3790' }] },
  { year: '2024', kind: 'Competitive programming', rank: '3', suffix: 'rd', title: 'CODE Competitive Programming', org: 'Universitas Amikom Yogyakarta',
    coins: [{ src: 'assets/images/awards/amikom.png', alt: 'Amikom', c: '#6E1F8C' }] },
];

/* Portfolio > Tech Stack (same groups as the CV) */
const STACK = {
  Languages: ['C/C++', 'Java', 'Python', 'PHP', 'JavaScript/TypeScript', 'Go', 'SQL', 'Kotlin'],
  Frontend: ['React', 'Next.js', 'Three.js', 'Tailwind CSS', 'HTML/CSS'],
  'Backend & Databases': ['Node.js', 'Flask', 'MySQL', 'SQLite', 'PostgreSQL'],
  'AI & ML': ['PyTorch', 'scikit-learn', 'Hugging Face', 'Pandas'],
  Other: ['Git', 'Docker', 'Nginx', 'Linux', 'Figma'],
};

/* SIGNATURE (placeholder): strokes are drawn in order, one after another.
   To swap in the real one: export your signature as an SVG with stroked
   (not filled) paths, copy viewBox and each path's d="" here.
   dur = seconds to draw that stroke (optional, default 1.9). */
const SIGNATURE = {
  viewBox: '0 0 280 140',
  strokes: [
    { dur: 1.9, transform: 'translate(14 0) skewX(-10)',
      d: 'M76 34C68 18 34 20 34 38C34 50 50 56 62 53C68 51 62 45 54 49C40 55 26 64 25 82C24 100 38 108 54 106C72 104 86 96 98 86C106 74 120 66 128 74C118 64 98 72 98 90C98 106 120 108 130 90C138 64 144 30 150 14C154 6 146 6 144 20C140 50 136 84 140 104C142 110 152 106 160 96C162 84 176 76 184 84C192 94 182 108 170 104C160 100 164 84 178 82C188 80 198 84 214 78' },
    { dur: 0.7, d: 'M22 124C90 114 180 110 262 92' },
  ],
};
