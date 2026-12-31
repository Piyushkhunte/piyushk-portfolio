// Public contact details and links used throughout the website and résumé.
export const contact = {
  email: 'piyushkhunte82@gmail.com',
  phone: '+91 8767342441',
  github: 'https://github.com/Piyushkhunte',
  linkedin: 'https://www.linkedin.com/in/piyush-b-khunte-9a7857269/',
  instagram: 'https://www.instagram.com/piyushhhhh.19/',
  whatsapp: 'https://wa.me/918767342441',
  leetcode: 'https://leetcode.com/u/Piyush1992004/',
  council: 'https://www.instagram.com/i2ioc.tpo.vit/',
};

export const links = {
  bakery: 'https://bakrey.vercel.app/',
  krishi: contact.github + '/KrishiMitra',
  finance: contact.github + '/AI-Based-Finance',
  sensai: contact.github + '/sensaifinal',
  quake: 'https://public.tableau.com/views/EarthquakeIndepthAnalysis/EarthquakeFrom1900-2014',
  sih:
    contact.linkedin +
    'details/certifications/1752758669445/single-media-viewer?profileId=ACoAAEHMuc8BenYVtDPoUHqUWj_6Bhm5USr5dYA',
  devops: 'https://www.coursera.org/account/accomplishments/verify/H6JKI5U14A51',
  aws:
    contact.linkedin +
    'overlay/Certifications/1860172234/treasury/?profileId=ACoAAEHMuc8BenYVtDPoUHqUWj_6Bhm5USr5dYA',
  python:
    contact.linkedin +
    'details/certifications/1740046429052/single-media-viewer?profileId=ACoAAEHMuc8BenYVtDPoUHqUWj_6Bhm5USr5dYA',
};

export const resumePath = '/Piyush_Khunte_Resume.pdf';

export const projects = [
  {
    id: 'fleet',
    title: 'Treel Mobility',
    type: 'Client work · IoT & commerce',
    summary: 'A storefront and operations dashboard for a JK Tyre company.',
    imageAlt: 'Treel’s fleet monitoring graphic showing a digital twin of a truck',
    body: 'At Magicworks, I built the Treel Mobility Solutions website across three product lines. The customer site and admin dashboard share 35+ REST APIs across 180+ pages.',
    notes: [
      'Built the cart, coupons and checkout with Razorpay and cash on delivery. The server checks prices before accepting an order.',
      'Connected Shiprocket to sync orders and show shipment tracking.',
      'Built 15+ admin modules for orders, payments, inventory and leads.',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Razorpay', 'Shiprocket'],
    actions: [
      {
        label: 'Discuss this project',
        url: 'mailto:' + contact.email + '?subject=Treel%20Mobility%20project',
      },
    ],
  },
  {
    id: 'bakery',
    title: 'Piyush’s Bakery',
    type: 'E-commerce · CMS',
    summary: 'An online bakery with a catalog the team can update on its own.',
    imageAlt: 'Fresh bread, croissants and pastries from the bakery storefront',
    body: 'I built a bakery storefront that separates product updates from code releases. Staff can edit the menu in Sanity Studio while customers browse products and place orders.',
    notes: [
      'Connected the storefront to Sanity for product and category management.',
      'Stored orders in Supabase and integrated Razorpay checkout in test mode.',
    ],
    stack: ['Next.js', 'Supabase', 'Sanity Studio', 'Razorpay'],
    actions: [
      { label: 'Visit website', url: links.bakery },
      { label: 'GitHub', url: contact.github + '/Bakrey' },
    ],
  },
  {
    id: 'krishi',
    title: 'Krishi-Mitra',
    type: 'Agriculture · AI',
    summary: 'Crop recommendations and equipment rentals in three languages.',
    imageAlt: 'Krishi Mitra farmer portal with crop prediction and equipment rental navigation',
    body: 'Our team built Krishi-Mitra for farmers who use Marathi, Hindi or English. We placed third in the Smart India Hackathon intercollege round.',
    notes: [
      'Combined crop prediction and equipment rentals in one portal.',
      'Integrated Gemini to answer farming questions and surface information about government schemes.',
    ],
    stack: ['React', 'Python', 'Gemini API', 'MongoDB'],
    actions: [{ label: 'View on GitHub', url: links.krishi }],
  },
  {
    id: 'finance',
    title: 'AI Finance Manager',
    type: 'Personal finance · AI',
    summary: 'Expense tracking, budget planning and automated financial reports.',
    imageAlt: 'The finance app landing page',
    body: 'I built a personal finance app that brings transactions, budgets and reports into one place.',
    notes: [
      'Organized spending records and budget planning around the same transaction data.',
      'Added AI-assisted analysis and automated reports to summarize spending.',
    ],
    stack: ['React', 'Node.js', 'Tailwind CSS', 'SQL'],
    actions: [{ label: 'View on GitHub', url: links.finance }],
  },
  {
    id: 'sensai',
    title: 'SensAI Career Coach',
    type: 'Career tools · AI',
    summary: 'A career coach for résumé feedback and practice interviews.',
    imageAlt: 'SensAI interface with interview, career and résumé tools',
    body: 'I built a career coaching app that guides users from preparing a résumé to practicing for interviews.',
    notes: [
      'Implemented personalized career roadmaps and job recommendations.',
      'Added cover letter generation, résumé analysis and an interview simulator.',
    ],
    stack: ['Next.js', 'Neon', 'Prisma', 'Tailwind CSS', 'shadcn/ui'],
    actions: [{ label: 'View on GitHub', url: links.sensai }],
  },
  {
    id: 'quake',
    title: 'Earthquake Analysis',
    type: 'Data visualization',
    summary: 'An interactive look at global earthquake records from 1900 to 2014.',
    imageAlt: 'Tableau dashboard with a global earthquake map and time series',
    body: 'I built a Tableau dashboard to explore historical earthquake data by location and time.',
    notes: [
      'Paired a world map with charts to show where earthquakes occurred and how the recorded counts changed over time.',
    ],
    stack: ['Tableau', 'SQL'],
    actions: [{ label: 'Open Tableau', url: links.quake }],
  },
];

export const skills = [
  ['Languages', 'JavaScript (ES6+), TypeScript, Java, Python, SQL'],
  ['Frontend', 'HTML5, CSS3, React, Redux, Next.js, Tailwind CSS, Bootstrap, shadcn/ui'],
  ['Backend & APIs', 'Node.js, Express, FastAPI, REST APIs, Prisma, Clerk, Razorpay, Shiprocket'],
  ['Data & deployment', 'PostgreSQL, Supabase, MongoDB, MySQL, Sanity Studio, Vercel'],
  ['AI & tools', 'Gemini API, Claude, Codex, Antigravity, Git, GitHub, Figma, Tableau'],
  [
    'Fundamentals',
    'Data structures and algorithms, object-oriented programming, database management systems',
  ],
];

export const education = [
  [
    'June 2026',
    'B.Tech in Computer Engineering',
    'Vishwakarma Institute of Information Technology, Pune',
    'CGPA 7.78',
  ],
  ['2022', 'Higher Secondary · Class XII', 'Muktangan Jr College, Parvati, Pune', '72%'],
  ['2020', 'Secondary · Class X', 'Sarhad School, Katraj, Pune', '76.50%'],
];

export const certificates = [
  ['Introduction to DevOps', links.devops],
  ['AWS Academy Cloud Foundations', links.aws],
  ['Python for Data Science, AI & Development', links.python],
];

export const activities = [
  {
    title: 'Smart India Hackathon',
    tag: '3rd place · Intercollege round',
    body: 'Our team placed third for Krishi-Mitra, a multilingual platform for farmers.',
    url: links.sih,
    label: 'View certificate',
  },
  {
    title: 'Techathon 2.0',
    tag: '2025 · National hackathon',
    body: 'My team reached the tie-breaker round of this 24-hour competition.',
    url: contact.linkedin,
    label: 'View on LinkedIn',
  },
  {
    title: 'I2IC-TPO Student Council',
    tag: '2024–25 · Event manager',
    body: 'I helped organize Nirmaan, a 30-hour hybrid hackathon, along with alumni meetups, departmental hackathons and guidance sessions.',
    url: contact.council,
    label: 'View council',
  },
  {
    title: 'LeetCode',
    tag: '50+ problems solved',
    body: 'I practice data structures and algorithms through coding problems on LeetCode.',
    url: contact.leetcode,
    label: 'View profile',
  },
];
