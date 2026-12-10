import { publicImage } from '../utils/assets';

export const STATS = [
  { value: 6000, suffix: '+', label: 'Community members', note: 'across India & beyond' },
  { value: 45, suffix: '+', label: 'Campus chapters', note: 'premier institutions' },
  { value: 13, suffix: '+', label: 'Active initiatives', note: 'skills to startups' },
  { value: 120, suffix: '+', label: 'Speaking showcases', note: 'debates, JAMs & more' },
];

export const AUDIENCES = [
  {
    id: 'students',
    eyebrow: 'For students & young professionals',
    title: 'Find your voice.\nBuild your edge.',
    description: 'Conquer stage fear, master public speaking, crack interviews, and work on real industry projects — in a community that actually shows up for you.',
    perks: ['Free speaking & debate clubs', 'Mock interviews & CV reviews', 'Live projects & internships', 'A network that feels like friends'],
    cta: 'Join the community',
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    color: '#C9F06A',
    icon: 'mic',
  },
  {
    id: 'colleges',
    eyebrow: 'For colleges & institutions',
    title: 'Bring a living\ncampus chapter.',
    description: 'Partner with InteractUp to launch an official chapter — bringing competitions, live projects, internships, research, and international delegation pathways to your students.',
    perks: ['Official campus chapter', 'Campus competitions & R&D', 'Live industry projects on campus', 'International delegation exposure'],
    cta: 'Open a college chapter',
    href: 'https://www.interactup.in/#partner',
    color: '#A9D4E8',
    icon: 'building',
  },
  {
    id: 'companies',
    eyebrow: 'For companies & brands',
    title: 'Reach real talent.\nCreate real impact.',
    description: 'Collaborate on national events, youth engagement, market research, and pan-India live audits — powered by a vetted, multidisciplinary student workforce.',
    perks: ['Pan-India mystery audits', 'Market research & field ops', 'Youth brand engagement', 'National event partnerships'],
    cta: 'Partner with us',
    href: 'https://www.interactup.in/#partner',
    color: '#FF7A5C',
    icon: 'briefcase',
  },
  {
    id: 'community',
    eyebrow: 'For founders & the community',
    title: 'Build what\nonly you can.',
    description: 'From startup summits and pitching arenas to wellness circles and global youth meets — InteractUp is where bold ideas find their people.',
    perks: ['Startup lab & pitching arenas', 'Global youth summits', 'Wellness & connect circles', 'A builder network across India'],
    cta: 'Explore initiatives',
    href: '#initiatives',
    color: '#F0D9A8',
    icon: 'rocket',
  },
];

export const COMPETITIONS = [
  {
    tag: 'Hackathon',
    tagColor: '#C9F06A',
    title: 'InteractUp Nexus National Hackathon',
    description: 'A multi-round, project-based competition where innovation meets technology. Redesign, develop and deploy a functional version of InteractUp\'s website — and push the boundaries of creativity, UI/UX and tech.',
    prize: '₹50,000 prize pool + ₹50K bonus',
    extra: 'Internship opportunity',
    href: 'https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645',
    deadline: 'Round 1 live now',
    featured: true,
  },
  {
    tag: 'Entrepreneurship',
    tagColor: '#F0D9A8',
    title: 'Be a Co-Founder: Build India\'s Next Social Experiences Brand',
    description: 'Move beyond ideas. Build a real, scalable venture in the social experiences industry — with a shot at joining as Co-Founder and an investment opportunity of up to ₹1,00,000.',
    prize: 'Up to ₹1,00,000 investment',
    extra: 'Co-Founder opportunity',
    href: 'https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465',
    deadline: 'Registrations open',
    featured: false,
  },
  {
    tag: 'Debate',
    tagColor: '#A9D4E8',
    title: 'The Great Debate: Delimitation & the Future of Political Representation',
    description: 'A national-level debate on one of India\'s most significant democratic questions. Argue, rebut, and think on your feet through crossfire and surprise motions.',
    prize: 'National recognition',
    extra: 'Certificate & prizes',
    href: 'https://unstop.com/competitions/the-great-debate-delimitation-and-the-future-of-political-representation-interactup-1839490',
    deadline: 'Registrations open',
    featured: false,
  },
  {
    tag: 'Finance',
    tagColor: '#FFD8D0',
    title: 'Valuation Vanguard 2026',
    description: 'A finance-focused challenge with free live mentorship on financial modelling and valuation — from basics to advanced — ending in a real company research report.',
    prize: 'Live mentorship + prizes',
    extra: 'Career guidance',
    href: 'https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496',
    deadline: 'Registrations open',
    featured: false,
  },
];

export const INITIATIVES = [
  {
    category: 'Soft Skills & Stage',
    title: 'Core Student Community',
    description: 'Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.',
    icon: 'users',
  },
  {
    category: 'Soft Skills & Stage',
    title: 'Fluency & Weekend Sessions',
    description: 'Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear — 100% free.',
    icon: 'mic',
  },
  {
    category: 'Soft Skills & Stage',
    title: 'Theatre Group',
    description: 'Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.',
    icon: 'drama',
  },
  {
    category: 'Hard Skills & Careers',
    title: 'Mind Nutrients',
    description: 'Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.',
    icon: 'brain',
  },
  {
    category: 'Hard Skills & Careers',
    title: 'InteractUp Professionals',
    description: 'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.',
    icon: 'briefcase',
  },
  {
    category: 'Hard Skills & Careers',
    title: 'LinkedIn Personal Branding',
    description: 'Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.',
    icon: 'linkedin',
  },
  {
    category: 'Execution & Startups',
    title: 'Live Projects',
    description: 'Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.',
    icon: 'map',
  },
  {
    category: 'Execution & Startups',
    title: 'Blueprint Syndicate',
    description: 'Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.',
    icon: 'lightbulb',
  },
  {
    category: 'Execution & Startups',
    title: 'Start-Up Group',
    description: 'Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.',
    icon: 'rocket',
  },
  {
    category: 'Wellness & Global',
    title: 'Connect Circle',
    description: 'Warm, supportive peer circles where strangers become real friends — helping members beat stress, isolation, and loneliness.',
    icon: 'heart',
  },
  {
    category: 'Wellness & Global',
    title: 'InspireTalk (Leadership)',
    description: 'Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.',
    icon: 'spark',
  },
  {
    category: 'Wellness & Global',
    title: 'InteractUp Social',
    description: 'Grassroots social welfare drives across schools and local communities delivering education support and civic impact.',
    icon: 'globe',
  },
  {
    category: 'Wellness & Global',
    title: 'InteractUp International',
    description: 'Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border exchanges.',
    icon: 'plane',
  },
];

export const INITIATIVE_FILTERS = ['All', 'Soft Skills & Stage', 'Hard Skills & Careers', 'Execution & Startups', 'Wellness & Global'];

export const PARTNER_BENEFITS = [
  { title: 'Campus Competitions', description: 'Structured competitions that cultivate soft skills, leadership, and future-leader readiness across every discipline.', icon: 'trophy' },
  { title: 'Research & Development', description: 'Collaborate on new skill workflows and deploy proven student-support techniques on your campus.', icon: 'flask' },
  { title: 'Campus Live Projects', description: 'Industry live projects brought directly to campus, tailored for measurable student impact and visibility.', icon: 'target' },
  { title: 'Curated Internships', description: 'Internship pathways aligned to campus schedules and specializations across Engineering, Medical, Law, Management, Commerce & Arts.', icon: 'badge' },
  { title: 'International Delegations', description: 'Selected campus students receive exclusive international delegation opportunities through monthly global meets.', icon: 'globe' },
  { title: 'Immersion Programs', description: 'Flagship immersion cohorts like the New Delhi Edition — experiential learning, market sprints, and cultural immersion.', icon: 'compass' },
];

export const GALLERY = [
  { src: publicImage('gallery-agam.png'), alt: 'Inspire Talk with Agam Agarwal, Tech Lead', label: 'Leader Talks', title: 'Inspire Talk: Agam Agarwal' },
  { src: publicImage('gallery-battle.png'), alt: 'Intense speaking battle at InteractUp', label: 'Debates & Battles', title: 'Intense Speaking Battle' },
  { src: publicImage('gallery-bain.png'), alt: 'Leader Talk with VP, Bain & Company', label: 'Leader Talks', title: 'Leader Talk: VP, Bain & Company' },
  { src: publicImage('gallery-meetup.png'), alt: 'Professional meetup in Bangalore', label: 'Workshops & Meetups', title: 'Professional Meetup, Bangalore' },
  { src: publicImage('gallery-rajeev.png'), alt: 'Inspire Talk with Rajeev Tiwari', label: 'Leader Talks', title: 'Inspire Talk: Rajeev Tiwari' },
  { src: publicImage('gallery-startup.png'), alt: 'StartUp to ScaleUp session with Satya Mehta', label: 'Workshops & Meetups', title: 'StartUp to ScaleUp' },
];

export const FAQS = [
  {
    q: 'How can I practice public speaking online for free?',
    a: 'Join InteractUp\'s free weekly Fluency Batches, Turncoat debates, extempore battles, and InteractUp International meets at zero cost. Start by joining the WhatsApp community and you\'ll be plugged into the next session.',
  },
  {
    q: 'Who can join InteractUp — and is it only for students in India?',
    a: 'InteractUp is for students across every discipline (Engineering, Medical, Law, Management, Commerce, Arts & Sciences), working professionals, and founders. With 45+ campus chapters across India and monthly global meets, participants worldwide can speak, network, and collaborate.',
  },
  {
    q: 'How does InteractUp help overcome stage fear?',
    a: 'Through supportive peer-led Connect Circles and progressive live speaking rounds — JAM, Debate, Mock Press, Storytelling, Theatre. You build real stage presence step by step, in a space that\'s friendly, not intimidating.',
  },
  {
    q: 'How can a college or university partner with InteractUp?',
    a: 'Colleges can launch an official InteractUp chapter to bring verified campus visibility, student-support R&D, live industry projects, curated internships, and international delegation pathways directly to their students. For partnership enquiries, visit InteractUp’s official partnership page at interactup.in/#partner.'
  },
  {
    q: 'How can companies and brands collaborate?',
    a: 'Companies collaborate on national events, youth engagement, market research, and pan-India live audits — powered by InteractUp\'s vetted, multidisciplinary student workforce across 45+ cities. It\'s a way to reach real talent and create real impact.',
  },
];

export const NAV_LINKS = [
  { label: 'The Movement', href: '#about' },
  { label: 'Programs', href: '#initiatives' },
  { label: 'Competitions', href: '#competitions' },
  { label: 'For Colleges', href: '#partners' },
  { label: 'Stories', href: '#stories' },
];
