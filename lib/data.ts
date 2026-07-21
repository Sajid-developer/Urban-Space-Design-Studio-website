export interface Service {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  icon: string;
  image: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  size: string;
  client: string;
  description: string;
  overview: string;
  image: string;
  gallery: string[];
  beforeImage?: string;
  afterImage?: string;
  highlights: string[];
  mepHighlights?: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  image: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  projectType: string;
  avatar: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  social: {
    linkedin?: string;
    instagram?: string;
  };
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const servicesData: Service[] = [
  {
    id: 'architecture',
    title: 'Architectural Design',
    category: 'Core Service',
    description: 'Comprehensive architectural solutions from master planning, concept generation to full-scale building structural design.',
    longDescription: 'Our architectural practice is rooted in innovation, technical precision, and modern aesthetics. We craft structural systems for ultra-luxury residential mansions, state-of-the-art office towers, and spacious institutional campuses. Every blueprint undergoes thorough environmental, solar path, and structural stress modeling to ensure longevity, carbon efficiency, and breathtaking visual form.',
    icon: 'Compass',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'interior-design',
    title: 'Luxury Interior Design',
    category: 'Core Service',
    description: 'Bespoke high-end spatial curation focusing on material harmonization, custom acoustics, and lighting layout.',
    longDescription: 'We craft interiors that speak the language of understated luxury. We focus on natural Italian stones, custom hand-brushed brass details, textured plaster walls, and custom acoustic integration. Our interior team orchestrates scale, circulation, color theory, and material properties to reflect your unique personal identity or corporate culture.',
    icon: 'Layers',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'residential-design',
    title: 'Luxury Home & Villa Design',
    category: 'Residential',
    description: 'Bespoke layouts for mansions, farmhouses, and modern penthouses matching international design standards.',
    longDescription: 'From high-end flats in Pathankot to sprawling suburban villas, we curate intimate, functional, and visually magnificent sanctuaries. Our designs incorporate smart-home automation pathways, custom modular kitchens, and premium finishes.',
    icon: 'Home',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'commercial-interiors',
    title: 'Commercial & Office Interiors',
    category: 'Commercial',
    description: 'Optimized workspace environments engineered to drive productivity, high collaboration, and powerful corporate branding.',
    longDescription: 'We design corporate offices, retail stores, and commercial zones that drive user connection. Our workspaces utilize biophilic design principles, modern acoustic damping, and grand client-facing lounges.',
    icon: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'mep-services',
    title: 'MEP Services & Engineering',
    category: 'Engineering',
    description: 'Advanced Mechanical, Electrical, Plumbing and HVAC coordination utilizing state-of-the-art integrated engineering tools.',
    longDescription: 'As a full-service firm, we coordinate the complete invisible backbone of your building. Our MEP service covers VRV/VRF central cooling design, electrical distribution systems, and greywater reclamation plumbing.',
    icon: 'Cpu',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'product-designing',
    title: 'Product & Custom Furniture',
    category: 'Curation',
    description: 'Bespoke furniture prototyping, industrial lighting curation, and custom luxury item styling.',
    longDescription: 'When standard retail items fall short of our design standards, we custom-design them. We operate an exclusive workshop fabricating custom sofas, lighting pendants, and seamless dining tables tailored to fit Urban Space properties.',
    icon: 'PenTool',
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80',
  },
];

export const projectsData: Project[] = [
  {
    id: 'proj-1',
    slug: 'the-monolith-villa',
    title: 'The Monolith Luxury Residence',
    category: 'Residential',
    location: 'Dalhousie Bye Pass Road, Pathankot',
    year: '2025',
    size: '8,500 Sq. Ft.',
    client: 'Private Residence',
    description: 'A striking structural masterpiece using hand-finished textures, solid travertine, and expansive glass facades.',
    overview: 'Located in Pathankot\'s premium residential neighborhood on Dalhousie Bye Pass Road, this residence stands as a masterclass in modern architecture. Urban Space led the complete interior renovation, spatial layout, custom furniture, and landscaping.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=800&q=80',
    ],
    beforeImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    highlights: [
      'Double-height statement fireplace lobby',
      'Floating wooden staircase hanging on tensioned stainless-steel rods',
      'Hidden automated modular kitchen with Dekton worktops',
      'Geothermal climate regulation loop integrated in foundations',
    ],
    mepHighlights: [
      'Integrated air-conditioning with concealed linear slot diffusers',
      'Centralized water purification and softening system',
      'Smart lighting control system with customized occupancy profiles',
    ],
  },
  {
    id: 'proj-2',
    slug: 'vertex-corporate-hq',
    title: 'Vertex Commercial Workspace',
    category: 'Commercial',
    location: 'Bye Pass Road, Pathankot',
    year: '2024',
    size: '15,000 Sq. Ft.',
    client: 'Commercial Client',
    description: 'An advanced workspace combining smart biophilic interior design with high-capacity engineering systems.',
    overview: 'Vertex HQ is Urban Space\'s flagship commercial workspace on Dalhousie Bye Pass Road. Built to optimize employee cognitive wellness, the office centers around a massive biophilic plant wall coupled with specialized acoustic baffles that minimize office distraction.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
    ],
    beforeImage: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    highlights: [
      'Acoustic felt-clad pods for focused individual tasks',
      'Dynamic circuited smart glass that tint-adjusts depending on solar heat levels',
      'State-of-the-art interactive executive boardroom with triple motorized displays',
    ],
    mepHighlights: [
      'Fully automated building management system (BMS) with energy analysis dashboard',
      'Redundant HVAC chiller configuration supporting 24/7 server environments',
    ],
  },
  {
    id: 'proj-3',
    slug: 'amber-boutique-restaurant',
    title: 'Amber Bistro & Lounge',
    category: 'Restaurants',
    location: 'Pathankot, Punjab',
    year: '2025',
    size: '4,800 Sq. Ft.',
    client: 'Culinary Craft India',
    description: 'A moody, amber-lit fine-dining experience with customized solid-oak cabinetry and fluted glass partitions.',
    overview: 'Amber Bistro balances intimacy and theatrical dining. The centerpiece is a magnificent circular bar crafted from backlit golden onyx stone, surrounded by bespoke velvet booths designed and manufactured at Urban Space\'s product workshop.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    ],
    highlights: [
      'Backlit golden onyx structural bar countertop',
      'Fluted hand-blown amber glass structural partitions',
      'Custom spatial scent diffusion and integrated sound system',
    ],
  },
  {
    id: 'proj-4',
    slug: 'luminary-academic-wing',
    title: 'The Luminary Design School',
    category: 'Schools',
    location: 'Pathankot, Punjab',
    year: '2024',
    size: '18,200 Sq. Ft.',
    client: 'EduBuild Foundation',
    description: 'A contemporary learning facility with wide-span open concrete roofs, dynamic day-lighting, and ergonomic student clusters.',
    overview: 'Commissioned to design an inspiring facility for education, Urban Space integrated natural warm finishes with vibrant wood paneling. Wide light corridors allow students to collaborate in comfortable, naturally ventilated social pockets.',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
    ],
    highlights: [
      'Spatially acoustic ceilings utilizing recycled pet fiber panels',
      'Wide-opening glass doors that merge indoor classrooms with courtyard greenery',
      'Fully interactive multi-directional auditorium design',
    ],
  },
];

export const testimonialsData: Testimonial[] = [
  {
    id: 'review-1',
    name: 'Sheetal Thakur',
    role: 'Homeowner',
    rating: 5,
    comment: 'Had a really good experience with Urban Space during our home renovation. They were very helpful throughout, easy to communicate with, and understood exactly what we wanted. Their work is great, charges are quite reasonable, and genuinely lovely people to work with. Highly recommend!',
    projectType: 'Home Renovation',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'review-2',
    name: 'Esha Pahuja',
    role: 'Client',
    rating: 5,
    comment: 'Urban Space set a remarkable performance! First they understand the styles, space, and budget, then give tons of brilliant ideas. Professional execution like a true pro, communicated and discussed every detail thoroughly.',
    projectType: 'Interior Styling',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'review-3',
    name: 'Asha Manhas',
    role: 'Homeowner',
    rating: 5,
    comment: 'If I could give 6 stars I would! The team at Urban Space is amazing and worked with me to get exactly what I needed. Thanks so much for capturing my vision and bringing my ordinary space to a level of brilliance. Every detail looks absolutely amazing! 👍✨',
    projectType: 'Residential Renovation',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'review-4',
    name: 'Komal Kaushal',
    role: 'Homeowner in Pathankot',
    rating: 5,
    comment: 'They are excellent interior designers in Pathankot and incredibly cooperative. From the very beginning, they understood our vision and brought it to life with creativity and expertise. Designed our home so beautifully that I highly recommend Urban Space to everyone!',
    projectType: 'Home Interiors',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'review-5',
    name: 'Sonali Rajput',
    role: 'Flat Owner',
    rating: 5,
    comment: 'I got my flat interiors renovated by Urban Space. I had a great experience with them from start to finish which included helpful suggestions, availability of workers at all times and timely completion. 100% recommended to anyone who wants home/flat renovation in Pathankot!',
    projectType: 'Flat Interiors',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'review-6',
    name: 'Vikram Singh',
    role: 'Commercial Office Owner',
    rating: 5,
    comment: 'Urban Space turned our commercial office on Dalhousie Bye Pass Road into an absolute masterpiece. Their spatial planning, lighting design, and material selection are top tier in Pathankot.',
    projectType: 'Commercial Interior',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'review-7',
    name: 'Gurpreet Kaur',
    role: 'Villa Owner',
    rating: 5,
    comment: 'Best interior design studio in Pathankot! Located conveniently at SCO 31 Baba Shree Chand Complex. Their team designed our modular kitchen and living room within budget and delivered ahead of schedule.',
    projectType: 'Villa Renovation',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'review-8',
    name: 'Rajesh Sharma',
    role: 'Residential Client',
    rating: 5,
    comment: 'Superb experience with Urban Space! They transformed our villa interior seamlessly. Professional execution, transparent pricing, and 5-star service throughout.',
    projectType: 'Residential Design',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'review-9',
    name: 'Meenakshi Mahajan',
    role: 'Apartment Owner',
    rating: 5,
    comment: 'Highly impressed by Urban Space! The attention to detail in our apartment renovation was phenomenal. Everyone who visits our home compliments the modern aesthetic and quality craftsmanship.',
    projectType: 'Apartment Renovation',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80',
  },
];

export const teamData: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Urban Space Design Team',
    role: 'Lead Interior Architects & Spatial Designers',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80',
    social: {
      instagram: 'https://instagram.com',
    },
  },
  {
    id: 'team-2',
    name: 'Urban Space Atelier Craftsmen',
    role: 'Senior Project Coordinators & Artisans',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80',
    social: {
      instagram: 'https://instagram.com',
    },
  },
  {
    id: 'team-3',
    name: 'Aarav Sharma',
    role: '3D Spatial Visualizer & Architectural Stylist',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80',
    social: {
      instagram: 'https://instagram.com',
    },
  },
];

export const blogData: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'the-art-of-sustainable-luxury',
    title: 'The Art of Home Renovation & Luxury Interiors',
    excerpt: 'How we marry carbon-efficient structural materials with high-end travertine and custom oak detailing without losing premium aesthetic value.',
    content: `<p>For decades, "luxury" and "renovation" were seen as overwhelming tasks. High budget demands, unpredictable timelines, and complex choices. At <strong>Urban Space</strong>, we believe the highest form of interior design lies in understanding client vision, space, and budget.</p>

<h3>1. Understanding Style, Space & Budget</h3>
<p>Every home renovation starts with listening. We analyze physical dimensions, natural lighting, and lifestyle requirements to curate custom solutions tailored specifically for your flat or home.</p>

<h3>2. Quality Material Selection</h3>
<p>Instead of relying on standard retail choices, we hand-select high-grade veneers, textured plasters, and ambient lighting elements to elevate ordinary spaces into brilliant realities.</p>

<h3>3. Timely Execution & Dedicated Work Force</h3>
<p>Our experienced workforce ensures smooth project execution from start to finish, maintaining strict quality controls and timely delivery.</p>
`,
    category: 'Interiors',
    date: 'June 12, 2026',
    readTime: '5 Min Read',
    author: {
      name: 'Urban Space Team',
      role: 'Lead Design Atelier',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80',
    },
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    tags: ['Home Renovation', 'Flat Interiors', 'Pathankot', 'Urban Space'],
  },
  {
    id: 'blog-2',
    slug: 'mep-the-invisible-backbone',
    title: 'Transforming Ordinary Flat Interiors into Masterpieces',
    excerpt: 'Why hidden electrical, HVAC, and spatial planning are critical to long-term interior comfort.',
    content: `<p>A beautifully styled apartment or villa is immediately ruined if lighting and storage aren't planned properly. Great interior design is multi-sensory, combining aesthetic beauty with everyday functionality.</p>

<h3>1. High-Performance Storage & Space Optimization</h3>
<p>At Urban Space, we optimize every square foot of your flat or house, creating seamless modular wardrobes, concealed storage, and open fluid layouts.</p>

<h3>2. Ambient & Task Lighting</h3>
<p>By coordinating electrical planning early with interior elevations, we integrate warm recessed lighting and statement pendants that set the perfect mood.</p>
`,
    category: 'Renovation',
    date: 'July 2, 2026',
    readTime: '6 Min Read',
    author: {
      name: 'Urban Space Team',
      role: 'Lead Design Atelier',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80',
    },
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    tags: ['Flat Interiors', 'Space Optimization', 'Pathankot'],
  },
  {
    id: 'blog-3',
    slug: 'pathankot-interior-trends-2026',
    title: 'Top Interior Curation Trends in Pathankot for 2026',
    excerpt: 'Explore the rise of textured micro-cement walls, fluted amber glass, biophilic light pockets, and custom lounge seating.',
    content: `<p>As we advance into 2026, the interior design landscape in Pathankot is seeing a pivot away from flat minimalist surfaces toward rich, highly tactile textures and warm organic palettes.</p>

<h3>1. Textured Walls & Lime Plasters</h3>
<p>Drywalls are being upgraded with hand-layered lime plaster and soft neutral tones that catch natural sunlight throughout the day.</p>

<h3>2. Fluted Glass & Custom Furniture</h3>
<p>Instead of stark partitions, fluted glass and custom cabinetry define functional zones while maintaining spatial transparency and luxury feel.</p>
`,
    category: 'Interiors',
    date: 'July 15, 2026',
    readTime: '4 Min Read',
    author: {
      name: 'Urban Space Team',
      role: 'Lead Design Atelier',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80',
    },
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80',
    tags: ['Interior Design', 'Pathankot', 'Urban Space'],
  },
];

export const faqData: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is the standard timeline for a home or flat renovation project with Urban Space?',
    answer: 'Timeline varies based on scale. A typical flat or residential home renovation project takes 4 to 8 weeks for detailed 3D design and material planning, followed by timely execution on site with our dedicated team of workers.',
    category: 'Timeline',
  },
  {
    id: 'faq-2',
    question: 'Do you work within specific budget ranges in Pathankot?',
    answer: 'Yes! The Urban Space team specializes in understanding your style, space, and budget upfront. We offer a tons of ideas and custom solutions with reasonable charges to match your exact financial preferences.',
    category: 'Pricing',
  },
  {
    id: 'faq-3',
    question: 'How do you handle client communication during home renovation?',
    answer: 'We prioritize easy, open communication and availability at all times. From initial concept meetings to final site handover, you receive regular updates, material samples, and direct guidance.',
    category: 'Consultation',
  },
  {
    id: 'faq-4',
    question: 'What separates Urban Space from other interior designers in Pathankot?',
    answer: 'Urban Space has earned a perfect 5.0-star rating across all 9 Google client reviews. We offer complete cooperative service, deep creative understanding, available workforce, reasonable charges, and timely completion to turn ordinary spaces into brilliant realities.',
    category: 'Consultation',
  },
];
