export interface ProductItem {
  id: string;
  name: string;
  multilingual: string;
  category: 'Grains & Cereals' | 'Spices & Herbs' | 'Produce & Tubers' | 'Nuts & Oils';
  channel: string;
  image: string;
  origin: string;
  grading: string;
  packaging: string;
  summary: string;
}

export interface GroupCompany {
  index: string;
  name: string;
  logo: string;
  focus: string;
  role: string;
  description: string;
}

export interface LeaderMember {
  name: string;
  title: string;
  affiliations: string[];
  image?: string;
  initials: string;
}

export interface JobRole {
  id: string;
  title: string;
  location: string;
  department: string;
  overview: string;
  qualifications: string[];
}

export const SITE_INFO = {
  brandName: 'Spazeo Group of Companies',
  shortName: 'Spazeo Groups',
  recognition: 'Government-Recognised Export House',
  tagline: 'Bridging Harvests to Markets with Quality and Trust',
  heroLead:
    'With over 25 years of expertise in agricultural exports, we connect global and domestic markets with graded Indian harvests—direct from farms and our dedicated warehousing network.',
  aboutSummary:
    'We are a recognised export house dealing with yellow maize, fresh produce, spices, grains, and edible commodities to Vietnam, Taiwan, Singapore, Malaysia, China, Thailand, Sri Lanka, Dubai, and Indonesia.',
  mobile: '+91 93448 03113',
  mobileHref: 'tel:+919344803113',
  email: 'enquiry@spazeo.com',
  addressLines: [
    '2nd Floor, Office No. 321, Ten Square Building',
    '100 Feet Road, Koyambedu',
    'Chennai, Tamil Nadu, India - 600107',
  ],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ten+Square+Building,+100+Feet+Road,+Koyambedu,+Chennai,+Tamil+Nadu+600107',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Ten%20Square%20Building%2C%20100%20Feet%20Road%2C%20Koyambedu%2C%20Chennai%2C%20Tamil%20Nadu%20600107&t=&z=16&ie=UTF8&iwloc=&output=embed',
  hours: 'Monday – Saturday, 10:00 AM – 6:00 PM',
};

export const KEY_METRICS = [
  { value: '25+', label: 'Years in Agricultural Exports' },
  { value: '300+', label: 'Global & Domestic Clients' },
  { value: '400+', label: 'Completed Export Projects' },
  { value: '10+', label: 'Destination Countries' },
];

export const EXPORT_CORRIDORS = [
  'Vietnam',
  'Taiwan',
  'Singapore',
  'Malaysia',
  'China',
  'Thailand',
  'Sri Lanka',
  'Dubai (UAE)',
  'Indonesia',
  'Domestic India',
];

export const CORE_PILLARS = [
  {
    number: '01',
    title: 'Quality',
    quote:
      'Quality in a service or product is not what you put into it. It is what the customer gets out of it.',
    detail:
      'We procure directly from farmers and primary manufacturers, maintaining dedicated warehouse facilities to preserve moisture, grade, and shelf integrity.',
  },
  {
    number: '02',
    title: 'Performance',
    quote:
      "Don't lower your expectations to meet your performance. Raise your level of performance to meet your expectations.",
    detail:
      'Disciplined inspection protocols, container-load consistency, and responsive trade coordination ensure every consignment clears port schedules on time.',
  },
  {
    number: '03',
    title: 'Services',
    quote:
      'The key is when a customer walks away thinking, "I love doing business with them, and I want to tell others about the experience."',
    detail:
      'End-to-end commercial support—from harvest sourcing and customs documentation to port dispatch and destination delivery.',
  },
];

export const REGISTERED_BODIES = [
  {
    name: 'Spices Board India',
    subtitle: 'Ministry of Commerce & Industry',
    logo: '/images/badges/spices-board.png',
  },
  {
    name: 'IOPEPC',
    subtitle: 'Indian Oilseeds & Produce Export Promotion Council',
    logo: '/images/badges/iopepc.png',
  },
  {
    name: 'FIEO',
    subtitle: 'Federation of Indian Export Organisations',
    logo: '/images/badges/fieo.png',
  },
  {
    name: 'Coir Board India',
    subtitle: 'Government of India',
    logo: '/images/badges/coir-board.png',
  },
  {
    name: 'IEC',
    subtitle: 'Importer-Exporter Code',
    logo: '/images/badges/iec.svg',
  },
  {
    name: 'APEDA',
    subtitle: 'Agricultural & Processed Food Products Export Development Authority',
    logo: '/images/badges/apeda.svg',
  },
  {
    name: 'ISO',
    subtitle: 'International Organization for Standardization',
    logo: '/images/badges/iso.svg',
  },
  {
    name: 'GST',
    subtitle: 'Goods & Services Tax, Government of India',
    logo: '/images/badges/gst.svg',
  },
  {
    name: 'FSSAI',
    subtitle: 'Food Safety & Standards Authority of India',
    logo: '/images/badges/fssai.svg',
  },
  {
    name: 'Indian Railways',
    subtitle: 'Registered Vendor & Freight Partner',
    logo: '/images/badges/indian-railways.svg',
  },
  {
    name: 'DGFT',
    subtitle: 'Directorate General of Foreign Trade',
    logo: '/images/badges/dgft.svg',
  },
  {
    name: 'TRANS',
    subtitle: 'Registered Logistics & Transport',
    logo: '/images/badges/trans.svg',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'maize',
    name: 'Maize',
    multilingual: 'சோளம் · maïs · mielies · मक्का · බඩ ඉරිඟු',
    category: 'Grains & Cereals',
    channel: 'Exports & Domestic',
    image: '/images/products/maize.png',
    origin: 'Tamil Nadu, Karnataka & Andhra Pradesh',
    grading: 'Feed & Food Grade Yellow Maize, low moisture (<14%), machine cleaned',
    packaging: '25 kg / 50 kg PP woven bags or bulk container liner',
    summary:
      'Flagship yellow maize sourced straight from regional harvest belts for Southeast Asian, Middle Eastern, and domestic commercial buyers.',
  },
  {
    id: 'onion',
    name: 'Onion',
    multilingual: 'வெங்காயம் · oignon · ui · प्याज · ලූනු',
    category: 'Produce & Tubers',
    channel: 'Exports & Domestic',
    image: '/images/products/onion.webp',
    origin: 'Maharashtra, Karnataka & Tamil Nadu',
    grading: 'Red, Rose & White varieties; cured skins, 45mm–65mm export calibre',
    packaging: '5 kg, 10 kg, 20 kg mesh bags & vacuum-sealed peeled retail packs',
    summary:
      'Carefully cured, graded, and ventilated for long-haul maritime transit as well as processed vacuum-sealed packs.',
  },
  {
    id: 'rice',
    name: 'Rice',
    multilingual: 'அரிசி · riz · rys · चावल · සහල්',
    category: 'Grains & Cereals',
    channel: 'Exports & Domestic',
    image: '/images/products/rice.jpg',
    origin: 'Tamil Nadu, Andhra Pradesh & Punjab',
    grading: 'Ponni, Sona Masoori, IR64, Parboiled & Basmati varieties; Sortex cleaned',
    packaging: '10 kg, 25 kg, 50 kg BOPP / jute / PP bags',
    summary:
      'Uniform grain length, zero-admixture Sortex milling, and export-compliant fumigation for international food distributors.',
  },
  {
    id: 'chilli',
    name: 'Chilli',
    multilingual: 'மிளகாய் · piment · brandrissie · मिर्च · මිරිස්',
    category: 'Spices & Herbs',
    channel: 'Exports & Domestic',
    image: '/images/products/chilli.webp',
    origin: 'Guntur, Ramnad & Byadgi',
    grading: 'Teja, Sannam S4, Byadgi & Mundu; stemless or with stem, ASTA tested',
    packaging: '10 kg / 25 kg compressed bales & moisture-barrier cartons',
    summary:
      'High-pungency and rich-colour Indian dry red chillies verified under Spices Board export quality benchmarks.',
  },
  {
    id: 'coconut',
    name: 'Coconut',
    multilingual: 'தேங்காய் · noix de coco · klapper · नारियल · පොල්',
    category: 'Produce & Tubers',
    channel: 'Exports & Domestic',
    image: '/images/products/coconut.jpg',
    origin: 'Pollachi & Coastal Tamil Nadu',
    grading: 'Semi-husked & fully husked mature coconuts; 500g–650g per nut',
    packaging: '25-nut & 30-nut ventilated PP mesh bags',
    summary:
      'Hand-selected mature Pollachi coconuts prized for thick kernel, high oil content, and extended transit longevity.',
  },
  {
    id: 'groundnut',
    name: 'Groundnut',
    multilingual: 'நிலக்கடலை · arachide · grondboon · मूंगफली · රටකජු',
    category: 'Nuts & Oils',
    channel: 'Exports & Domestic',
    image: '/images/products/groundnut.jpg',
    origin: 'Gujarat, Tamil Nadu & Telangana',
    grading: 'Bold & Java kernels (40/50, 50/60, 60/70 counts); aflatoxin screened',
    packaging: '25 kg / 50 kg vacuum-packed or jute sacks',
    summary:
      'Uniformly sized raw and blanched groundnut kernels supplied under IOPEPC-aligned quality documentation.',
  },
  {
    id: 'potato',
    name: 'Potato',
    multilingual: 'உருளைக்கிழங்கு · pomme de terre · aartappel · आलू · අල',
    category: 'Produce & Tubers',
    channel: 'Exports & Domestic',
    image: '/images/products/potato.avif',
    origin: 'Uttar Pradesh, West Bengal & Nilgiris',
    grading: '45mm+ clean-skinned table & processing grades; soil-brushed',
    packaging: '10 kg / 25 kg breathable leno mesh bags',
    summary:
      'Firm-flesh table and chipping potatoes sorted for uniform sizing and cold-chain readiness.',
  },
  {
    id: 'sugar',
    name: 'Sugar',
    multilingual: 'சர்க்கரை · sucre · suiker · चीनी · සීනි',
    category: 'Grains & Cereals',
    channel: 'Exports & Domestic',
    image: '/images/products/sugar.webp',
    origin: 'Maharashtra, Karnataka & Tamil Nadu',
    grading: 'ICUMSA 45, S-30 & M-30 white refined and plantation white crystal',
    packaging: '50 kg PP bags with poly inner liner',
    summary:
      'Free-flowing cane sugar grades packaged for wholesale food manufacturing and regional export consignments.',
  },
  {
    id: 'millets',
    name: 'Millets',
    multilingual: 'தினை · Millets · giers · बाजरा · මෙනේරි',
    category: 'Grains & Cereals',
    channel: 'Exports & Domestic',
    image: '/images/products/millets.webp',
    origin: 'Tamil Nadu, Karnataka & Rajasthan',
    grading: 'Pearl (Bajra), Finger (Ragi), Foxtail & Sorghum; de-stoned & cleaned',
    packaging: '25 kg / 50 kg laminated multi-wall or PP sacks',
    summary:
      'Nutrient-dense ancient Indian millets cleaned to food-grade purity for global health-food and grain markets.',
  },
  {
    id: 'cashew',
    name: 'Cashew',
    multilingual: 'முந்திரி · anacardier · कश्यु · කජු',
    category: 'Nuts & Oils',
    channel: 'Exports & Domestic',
    image: '/images/products/cashew.webp',
    origin: 'Panruti, Kollam & Mangalore',
    grading: 'W180, W240, W320 whole white kernels & splits; vacuum tin / flexi-pouch',
    packaging: '10 kg / 22.68 kg (50 lb) nitrogen-flushed cartons',
    summary:
      'Crisp, sweet-profile cashew kernels graded by international size standards for retail and confectionery buyers.',
  },
  {
    id: 'macadamia',
    name: 'Macadamia',
    multilingual: 'Macadamia · Premium Whole & Halves',
    category: 'Nuts & Oils',
    channel: 'Exports & Domestic',
    image: '/images/products/macadamia.webp',
    origin: 'Certified Global & Regional Estates',
    grading: 'Style 0, Style 1 & Style 4L raw kernels; <1.5% moisture',
    packaging: '11.34 kg (25 lb) vacuum-sealed foil pouches in master cartons',
    summary:
      'Rich, buttery macadamia kernels procured and stored in climate-controlled warehousing for gourmet trade.',
  },
  {
    id: 'cinnamon',
    name: 'Cinnamon',
    multilingual: 'Cinnamon · Quills, Broken & Cassia',
    category: 'Spices & Herbs',
    channel: 'Exports & Domestic',
    image: '/images/products/cinnamon.jpg',
    origin: 'South India & Sri Lankan Trade Corridors',
    grading: 'Alba, C5, M4 quills and split bark; high volatile oil retention',
    packaging: '10 kg / 25 kg moisture-sealed corrugated cartons & bales',
    summary:
      'Aromatic rolled cinnamon quills and spice-grade bark curated for food processors and culinary wholesalers.',
  },
  {
    id: 'edible-oils',
    name: 'Edible Oils',
    multilingual: 'சமையல் எண்ணெய் · huile comestible · eetbare olie · खाने योग्य तेल · ආහාරයට ගත හැකි තෙල්',
    category: 'Nuts & Oils',
    channel: 'Exports & Domestic',
    image: '/images/products/edible-oils.jpg',
    origin: 'Refined & Cold-Pressed Milling Partners',
    grading: 'Refined Sunflower, Groundnut, Coconut & Sesame oils; food-safe tested',
    packaging: '15 L tins, 200 L food-grade drums & flexi-tanks',
    summary:
      'Bulk and commercial edible oils meeting stringent purity, peroxide-value, and export bottling standards.',
  },
  {
    id: 'almond',
    name: 'Almond',
    multilingual: 'பாதாம் · Amande · Amandel · बादाम · ආමන්ඩ්',
    category: 'Nuts & Oils',
    channel: 'Exports & Domestic',
    image: '/images/products/almond.jpg',
    origin: 'Verified Orchard & Import-Export Partners',
    grading: 'Nonpareil & Carmel grades (23/25, 27/30 counts); shelled & in-shell',
    packaging: '10 kg / 22.68 kg vacuum cartons',
    summary:
      'Uniform-kernel sweet almonds distributed across domestic wholesale networks and regional re-export lanes.',
  },
  {
    id: 'herbs',
    name: 'Herbs',
    multilingual: 'Botanical Leaves, Roots & Culinary Herbs',
    category: 'Spices & Herbs',
    channel: 'Exports & Domestic',
    image: '/images/products/herbs.webp',
    origin: 'Western Ghats & Tamil Nadu Botanical Growers',
    grading: 'Shade-dried culinary & medicinal herbs; low ash, clean-leaf sorting',
    packaging: '10 kg / 25 kg kraft lined bags & export cartons',
    summary:
      'Carefully dehydrated herbs and botanicals preserving natural aroma, essential oils, and colour.',
  },
  {
    id: 'cardamom',
    name: 'Cardamom',
    multilingual: 'Green Cardamom · Whole Pods & Bold Grades',
    category: 'Spices & Herbs',
    channel: 'Exports & Domestic',
    image: '/images/products/cardamom.webp',
    origin: 'Idukki & Western Ghats',
    grading: '6mm, 7mm & 8mm+ bold green pods; high density and vibrant hue',
    packaging: '5 kg / 10 kg aroma-lock poly-lined cartons',
    summary:
      'Aromatic Alleppey Green Extra Bold cardamom sorted by sieve diameter for export spice houses.',
  },
];

export const COMPANIES: GroupCompany[] = [
  {
    index: '01',
    name: 'Spazeo Impex Pvt Ltd',
    logo: '/images/companies/spazeo-impex.png',
    focus: 'Founding Legacy & Market Intelligence',
    role: 'Group Origin Venture',
    description:
      'The cornerstone of our legacy, Spazeo Impex was the founding venture that launched our journey into international exports and imports. As the origin of every group entity, it established our standards for market intelligence and global trade discipline.',
  },
  {
    index: '02',
    name: 'Spazeo Exim India',
    logo: '/images/companies/spazeo-exim.png',
    focus: 'Cross-Border Agricultural Exports & Imports',
    role: 'International Trade Arm',
    description:
      'Carrying forward the vision of Spazeo Impex, Spazeo Exim India connects global markets through seamless agricultural exports and imports, serving as a primary engine of our international trade operations across Asia and the Middle East.',
  },
  {
    index: '03',
    name: 'Spazeo Merchandise Pvt Ltd',
    logo: '/images/companies/spazeo-merchandise.png',
    focus: 'Domestic Distribution & Global Merchandising',
    role: 'Omnichannel Trade Division',
    description:
      'Spazeo Merchandise Pvt Ltd bridges global and domestic markets, excelling in exports, imports, and structured local trade. With strong supply-chain reach and direct farmer procurement, it delivers reliable commercial trade solutions.',
  },
  {
    index: '04',
    name: 'Mozasu Multi Products and Services Pvt Ltd',
    logo: '/images/companies/mozasu.png',
    focus: 'Railway & State Institutional Tenders',
    role: 'Public-Sector & Tender Supply',
    description:
      'Where ambition meets execution. Driven by young, visionary entrepreneurs, Mozasu leads the group in securing and fulfilling railway and state tenders, bringing agility and reliability to public-sector procurement.',
  },
  {
    index: '05',
    name: 'Rikasun Energies Pvt Ltd',
    logo: '/images/companies/rikasun.png',
    focus: 'Solar Engineering & Clean Energy',
    role: 'Renewable Energy Division',
    description:
      'Our commitment to a greener tomorrow, delivering end-to-end solar panel installations from engineering design to commissioning—powering sustainable commercial and agricultural infrastructure.',
  },
  {
    index: '06',
    name: 'Watts Logistics Pvt Ltd',
    logo: '/images/companies/watts-logistics.png',
    focus: 'Freight Forwarding, Warehousing & Port Dispatch',
    role: 'Logistics Backbone',
    description:
      'The logistics backbone of the Spazeo Group, ensuring swift, traceable movement of agricultural and commercial cargo across domestic highways, customs clearances, and international shipping lanes.',
  },
];

export const LEADERSHIP: LeaderMember[] = [
  {
    name: 'Mr. Sukumar',
    title: 'Chairman',
    affiliations: ['Spazeo Group of Companies'],
    image: '/images/leadership/sukumar.png',
    initials: 'S',
  },
  {
    name: 'Mr. Mokeshwaran Sukumar',
    title: 'Managing Director',
    affiliations: ['Spazeo Merchandise Pvt Ltd', 'Mozasu Multi Products & Services'],
    image: '/images/leadership/mokeshwaran.png',
    initials: 'MS',
  },
];

export const GALLERY_ITEMS = [
  { src: '/images/gallery/gal-01.png', caption: 'Export warehouse grading and dispatch' },
  { src: '/images/gallery/gal-02.jpg', caption: 'Port container handling and vessel operations' },
  { src: '/images/gallery/gal-03.jpg', caption: 'Direct agricultural produce inspection' },
  { src: '/images/gallery/gal-04.png', caption: 'Quality assurance and commodity sorting' },
  { src: '/images/gallery/gal-05.png', caption: 'Bulk grain storage and bagging line' },
  { src: '/images/gallery/gal-06.png', caption: 'Export-grade packaging preparation' },
  { src: '/images/gallery/gal-07.jpg', caption: 'Freight coordination and highway transport' },
  { src: '/images/gallery/gal-08.png', caption: 'Regional harvest procurement operations' },
  { src: '/images/gallery/gal-09.jpg', caption: 'Field inspection and crop verification' },
  { src: '/images/gallery/gal-10.jpg', caption: 'Container loading for Southeast Asian corridors' },
  { src: '/images/gallery/gal-11.jpg', caption: 'Warehouse inventory and moisture testing' },
  { src: '/images/gallery/gal-12.jpg', caption: 'Commercial consignment staging' },
];

export const CAREERS: JobRole[] = [
  {
    id: 'accountant',
    title: 'Accountant',
    location: 'Chennai',
    department: 'Finance & Compliance',
    overview:
      'Spazeo Group of Companies is seeking a skilled Accountant who quickly grasps firm dynamics, holds strong accounting fundamentals, and is well versed in final accounts and export documentation.',
    qualifications: [
      'Advanced Tally proficiency',
      'Advanced Microsoft Excel',
      'Professional business mailing',
      'Banking and client coordination',
    ],
  },
  {
    id: 'hrm',
    title: 'Human Resource Manager',
    location: 'Chennai',
    department: 'People & Culture',
    overview:
      'We are looking for a proactive Human Resource Manager to lead talent acquisition, employee engagement, and HR strategy across our growing ventures in agricultural trade, logistics, and exports.',
    qualifications: [
      'Strong leadership and team-building skills',
      'Exceptional communication and interpersonal abilities',
      'Proactive problem-solving and decision-making mindset',
      'Strategic focus on fostering a growth-driven workplace culture',
    ],
  },
  {
    id: 'onsite-personnel',
    title: 'On-Site Personnel',
    location: 'Chennai',
    department: 'Field & Port Operations',
    overview:
      'We are seeking dependable On-Site Personnel to handle diverse outdoor assignments, warehouse and port coordination, and supporting office duties with willingness to travel where operations require.',
    qualifications: [
      'Flexibility and adaptability across field locations',
      'Strong work ethic and operational reliability',
      'Proactive, solution-oriented execution',
      'Willingness to travel for procurement and dispatch checks',
    ],
  },
  {
    id: 'intern',
    title: 'Operations & Trade Intern',
    location: 'Chennai',
    department: 'Trade & Logistics',
    overview:
      'We invite enthusiastic interns to support daily trade operations, assist with office workflows and outdoor field assignments, and gain hands-on exposure to international agricultural exports.',
    qualifications: [
      'Eagerness to learn global trade and logistics',
      'Adaptability and strong organizational habits',
      'Clear communication skills',
      'Proactive, task-oriented mindset',
    ],
  },
];
