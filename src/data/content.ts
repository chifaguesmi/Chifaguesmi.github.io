/**
 * ALL site content lives here. Edit this file to update the portfolio —
 * no need to touch components. Everything below comes from Chifaa's CV and
 * the details she confirmed in chat; nothing is invented.
 */

export const site = {
  name: 'Chifaa Guesmi',
  first: 'Chifaa',
  url: 'https://chifaguesmi.github.io',
  title: 'Chifaa Guesmi — Software & AI engineer',
  description:
    'Chifaa Guesmi is a software engineering master’s student in Monastir, Tunisia, building applied AI: a medical assistant for doctors, an IoT safety system for women farmers, and communities for women in tech.',
  cv: '/Chifaa_Guesmi_CV.pdf',
  // Public email shown in the hero and contact section. Leave empty to hide it.
  email: 'chifaguesmi9@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/chifaguesmi/',
    github: 'https://github.com/chifaguesmi',
    instagram: '', // add a URL to show it
  },
};

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#journey', label: 'Journey' },
  { href: '#proof', label: 'Certificates' },
  { href: '#community', label: 'Community' },
  { href: '#sidequests', label: 'Side quests' },
  { href: '#connect', label: 'Connect' },
];

export const hero = {
  lead: 'Software engineer, learning to build AI that earns people’s trust.',
  body: 'Master’s student in software engineering at ISIMM. I design and ship applied AI — from a clinical assistant for doctors and dentists to a safety system for women farmers — and I lead the IEEE Women in Engineering branch that keeps doors open for the next engineers.',
  interests: ['Applied AI', 'RAG & assistants', 'Full-stack web', 'IoT for good'],
};

export const about = {
  title: 'Where I come from, where I’m going',
  paragraphs: [
    'I grew up in Jendouba and finished high school with a mathematics baccalaureate and honours. Then I moved to Monastir, to ISIMM, where computer science stopped being a subject and became a way to make things.',
    'My first big question was simple: what does software look like when it has a real person on the other end? That question carried me through a medical platform used to support prescription decisions, an IoT and AI system built for women farmers, and a company-wide communication tool.',
    'Outside the code, I serve as Vice Chairwoman of IEEE Women in Engineering at ISIMM. We organise technical bootcamps and soft-skills workshops, because talent is everywhere and opportunity is not. That is the part I am proudest of.',
    'Next: become an advanced AI engineer, lead technical teams, and one day found my own company.',
  ],
  facts: [
    { k: 'Based in', v: 'Monastir, Tunisia' },
    { k: 'Studying', v: 'Master’s in Software Engineering, ISIMM' },
    { k: 'Languages', v: 'Arabic (native), French C1, English B2, Spanish B1' },
    { k: 'Open to', v: 'Full-time roles, research and international study' },
  ],
};

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  period: string;
  summary: string;
  recognition?: string;
  role: string;
  what: string[];
  contribution: string[];
  tech: string[];
  links: { label: string; href: string }[];
  photos?: Photo[];
  tone: 'violet' | 'pink' | 'mint' | 'lilac';
};

export const projects: Project[] = [
  {
    slug: 'navinmed',
    title: 'NavinMed',
    kicker: 'AI platform for doctors and dentists',
    period: 'Feb – Jun 2026',
    summary:
      'A web and mobile medical platform with AI modules that help doctors and dentists in daily practice, from prescription support to patient information retrieval.',
    recognition: 'Highest Honors 2026',
    role: 'AI intern, NavinSpire IA (remote, Paris) — final-year studies project',
    what: [
      'NavinMed is a web and mobile medical platform with AI modules designed to assist doctors and dentists in their practice.',
      'The goal of my part: help physicians make prescription decisions with context-aware recommendations, and give them quick, reliable access to guidance and patient information.',
    ],
    contribution: [
      'Designed and developed a medical recommendation system based on a hybrid AI architecture, to support physicians’ prescription decisions.',
      'Developed an AI medical assistant using GPT-4o Mini, RAG and Gemini embeddings for context-aware medical guidance and patient information retrieval.',
    ],
    tech: ['GPT-4o Mini', 'RAG', 'Gemini embeddings', 'Hybrid AI architecture'],
    links: [{ label: 'Project page', href: 'https://lnkd.in/p/ejUuiwQd' }],
    tone: 'violet',
  },
  {
    slug: 'harvesther',
    title: 'HarvestHer',
    kicker: 'IoT and AI safety for women farmers',
    period: 'Sep – Oct 2025',
    summary:
      'An integrated IoT and AI system designed to improve the safety, well-being and empowerment of women farmers.',
    recognition: '3rd prize, technical challenge, WieAct 4.0',
    role: 'Team of three, WieAct 4.0 national IEEE congress (Hammamet)',
    what: [
      'HarvestHer is an integrated IoT and AI system designed to improve the safety, well-being and empowerment of women farmers.',
      'It is the hardware-and-intelligence half of our WieAct 4.0 entry. The platform half is WIE Empower.',
    ],
    contribution: [
      'Presented the technical solution as part of a team of three at the WIE Act national IEEE congress.',
      'Won 3rd prize in the technical challenge.',
    ],
    tech: ['IoT', 'AI'],
    links: [{ label: 'Project page', href: 'https://lnkd.in/p/e4r2UWAs' }],
    photos: [
      { src: '/img/events/wieact-third-place.webp', alt: 'The third-place team on stage at WieAct 4.0 holding their certificate', pos: '30% 40%', ratio: '4 / 3' },
      { src: '/img/events/wieact-certificate.webp', alt: 'Close-up of the WieAct 4.0 technical challenge third place certificate awarded to HarvestHer', pos: '50% 45%', ratio: '4 / 3' },
    ],
    tone: 'mint',
  },
  {
    slug: 'wie-empower',
    title: 'WIE Empower',
    kicker: 'Web platform for women in agriculture',
    period: 'Sep – Oct 2025',
    summary:
      'A web platform supporting women working in agriculture, with an AI system that detects field risks and alerts administrators through GPS tracking.',
    recognition: '3rd prize, technical challenge, WieAct 4.0',
    role: 'Team of three, WieAct 4.0 national IEEE congress (Hammamet)',
    what: [
      'WIE Empower is a web platform designed to support women working in agriculture.',
      'It integrates an AI system that detects potential risks in the field and notifies administrators via GPS tracking through electronic bracelets.',
      'The platform also includes an online shop where users can order agricultural tools and equipment, promoting safety.',
    ],
    contribution: [
      'Built as the web platform half of the HarvestHer solution we presented at WieAct 4.0.',
      'Source code is public on GitHub.',
    ],
    tech: ['Web platform', 'AI risk detection', 'GPS tracking', 'E-commerce'],
    links: [{ label: 'GitHub repository', href: 'https://github.com/chifaguesmi/WIE-Act-4.0' }],
    photos: [
      { src: '/img/events/wieact-third-place.webp', alt: 'The third-place team on stage at WieAct 4.0 holding their certificate', pos: '30% 40%', ratio: '4 / 3' },
      { src: '/img/events/wieact-certificate.webp', alt: 'Close-up of the WieAct 4.0 technical challenge third place certificate awarded to HarvestHer', pos: '50% 45%', ratio: '4 / 3' },
    ],
    tone: 'pink',
  },
  {
    slug: 'talkspot',
    title: 'TalkSpot',
    kicker: 'Internal communication platform',
    period: 'Jun – Jul 2025',
    summary:
      'A responsive, scalable full-stack platform that centralises employee data and improves internal communication.',
    role: 'Web development intern, SWConsulting (Monastir)',
    what: [
      'TalkSpot is an internal communication platform built to enhance team collaboration, information sharing and employee engagement.',
      'It centralises employee data so teams can find each other and stay informed in one place.',
    ],
    contribution: [
      'Built the full-stack platform: responsive front end and server side.',
      'Shipped it as a scalable internal tool during a two-month internship.',
    ],
    tech: ['React.js', 'Node.js'],
    links: [{ label: 'GitHub repository', href: 'https://github.com/chifaguesmi/TalkSpot' }],
    tone: 'lilac',
  },
];

export const experience = [
  {
    role: 'AI intern',
    org: 'NavinSpire IA',
    place: 'Paris, France (remote)',
    period: 'Feb – May 2026',
    text: 'Final-year project: a hybrid AI medical recommendation system and a RAG-based medical assistant for NavinMed.',
  },
  {
    role: 'Vice Chairwoman',
    org: 'IEEE Women in Engineering, ISIMM Student Branch',
    place: 'Monastir, Tunisia',
    period: 'Current',
    text: 'Organising technical bootcamps and soft-skills workshops for women in engineering.',
  },
  {
    role: 'Web development intern',
    org: 'SWConsulting',
    place: 'Monastir, Tunisia',
    period: 'Jun – Jul 2025',
    text: 'Built TalkSpot, an internal communication platform in React.js and Node.js.',
  },
  {
    role: 'IT summer intern',
    org: 'EBN-TN',
    place: 'Jendouba, Tunisia',
    period: 'Jul 2024',
    text: 'Supported IT operations, infrastructure and SAP ERP systems in a corporate environment.',
  },
  {
    role: 'QA tester (freelance)',
    org: 'Upwork',
    place: 'Remote',
    period: 'Current',
    text: 'Tested the UI and UX of websites and apps, tested games and focus and organisation apps, and reported issues.',
  },
];

export const education = [
  {
    degree: 'Master’s in Software Engineering',
    school: 'ISIMM, Monastir',
    period: 'Sep 2026 – now',
    text: 'Software engineering, software architecture, agile project management, software testing, web and mobile development, databases.',
  },
  {
    degree: 'Bachelor’s in Computer Science',
    school: 'ISIMM, Monastir',
    period: 'Sep 2023 – Jun 2026',
    text: 'Algorithms and data structures, databases and data warehouses, AI and machine learning, big data and cloud computing, information security, business intelligence, software engineering. Final-year project (PFE).',
  },
  {
    degree: 'Baccalaureate in Mathematics',
    school: 'Jendouba Pioneer High School',
    period: 'Sep 2019 – Jun 2023',
    text: 'Final grade 15.05/20, with honours (mention Bien).',
  },
];

/** Timeline of milestones (chronological, newest first). */
export const journey = [
  { when: 'Sep 2026', title: 'Best Ambassador Award', text: 'IEEE WIE International Leadership Summit Tunisia 2026, Tunis.', tag: 'Award' },
  { when: 'Sep 2026', title: 'Master’s begins', text: 'Software engineering at ISIMM.', tag: 'Study' },
  { when: 'Jul 2026', title: 'IEEE Young Professional', text: 'Joined the IEEE Young Professionals community.', tag: 'Community' },
  { when: 'Feb – Jun 2026', title: 'NavinMed, Highest Honors', text: 'Final-year project as AI intern at NavinSpire IA.', tag: 'Build' },
  { when: 'Oct 2025', title: 'WieAct 4.0, 3rd prize', text: 'HarvestHer and WIE Empower, technical challenge, Hammamet.', tag: 'Award' },
  { when: 'Jun – Jul 2025', title: 'TalkSpot at SWConsulting', text: 'Full-stack internal communication platform.', tag: 'Build' },
  { when: 'Apr 2025', title: 'Decorations Manager, SDC 3.0', text: 'Designed the visual world of the Sight Day Congress.', tag: 'Community' },
  { when: 'Sep 2023', title: 'Computer science at ISIMM', text: 'The start of the engineering road.', tag: 'Study' },
  { when: '2022 – 2024', title: 'Young Researcher, PAR', text: 'Climate awareness research with UNICEF and RET.', tag: 'Community' },
];

export const skills = [
  { group: 'AI & data', items: ['Python', 'PyTorch', 'scikit-learn', 'Pandas', 'NumPy', 'NLTK', 'DrBERT', 'Groq', 'GPT-4o Mini', 'Matplotlib', 'Seaborn'] },
  { group: 'Web & backend', items: ['TypeScript', 'JavaScript', 'React.js', 'Next.js', 'Node.js', 'FastAPI', 'Tailwind CSS', 'HTML', 'CSS'] },
  { group: 'Data & cloud', items: ['PostgreSQL', 'MongoDB', 'Supabase', 'SQL', 'AWS', 'Git', 'GitHub'] },
  { group: 'Services & tools', items: ['Twilio', 'SMTP', 'RxNorm', 'OpenFDA', 'Tesseract', 'Jira', 'VS Code', 'IntelliJ IDEA', 'Android Studio', 'Eclipse', 'C++', 'Java'] },
];

export const certificates = [
  {
    group: 'AI & data science',
    tone: 'violet',
    items: [
      { name: 'AI Engineer for Data Scientists Associate', issuer: 'DataCamp' },
      { name: 'Introduction to Data Science', issuer: 'Cisco' },
    ],
  },
  {
    group: 'Cloud',
    tone: 'pink',
    items: [
      { name: 'AWS Academy Graduate, Cloud Developing', issuer: 'Amazon Web Services' },
      { name: 'AWS Academy Graduate, Cloud Foundations', issuer: 'Amazon Web Services' },
    ],
  },
  {
    group: 'Web',
    tone: 'mint',
    items: [{ name: 'Responsive Web Design', issuer: 'freeCodeCamp' }],
  },
  {
    group: 'Agile',
    tone: 'lilac',
    items: [{ name: 'Scrum Fundamentals Certified (SFC)', issuer: '' }],
  },
];

export const awards = [
  { when: '6 Sep 2026', title: 'Best Ambassador', where: 'IEEE WIE International Leadership Summit Tunisia 2026' },
  { when: '12 Oct 2025', title: '3rd place, technical challenge', where: 'WieAct 4.0, IEEE Tunisia Section' },
  { when: '2026', title: 'Highest Honors', where: 'NavinMed final-year project' },
];

export type Event = {
  title: string;
  when: string;
  place: string;
  role: string;
  text: string;
  /** Photos from /public/img/events/. Add or remove entries freely. */
  photos: Photo[];
  drive?: string;
};

export type Photo = { src: string; alt: string; pos?: string; ratio?: string };

export const events: Event[] = [
  {
    title: 'IEEE WIE International Leadership Summit Tunisia 2026',
    when: '5 – 6 Sep 2026',
    place: 'Tunis',
    role: 'National Ambassador · Best Ambassador Award',
    text: 'Presented a poster on the work and achievements of our student branch during our mandate, plus an individual scientific poster.',
    photos: [
      { src: '/img/events/ils-ambassador.webp', alt: 'On stage at the IEEE WIE International Leadership Summit, five women pose together', pos: '55% 30%' },
      { src: '/img/events/ils-poster.webp', alt: 'Visitors gathered around the IEEE WIE ISIMM poster while a presenter explains it', pos: '62% 40%' },
      { src: '/img/events/ils-sag-stage.webp', alt: 'The IEEE WIE ISIMM affinity group on stage under a purple banner', pos: '50% 35%' },
      { src: '/img/events/ils-clay.webp', alt: 'Participants sculpting clay at a creative workshop during the summit', pos: '35% 40%' },
    ],
    drive: 'https://drive.google.com/drive/folders/1A56-DZwK1uTAolMa8fQYFlhSvK4rk5wK',
  },
  {
    title: 'WieAct 4.0, national IEEE congress',
    when: '11 – 12 Oct 2025',
    place: 'Hammamet',
    role: 'Competitor · 3rd prize, technical challenge',
    text: 'With a team of three, presented our technical solution for the challenges faced by women in agriculture.',
    photos: [
      { src: '/img/events/wieact-third-place.webp', alt: 'The third-place team on stage at WieAct 4.0 holding their certificate', pos: '30% 40%' },
      { src: '/img/events/wieact-certificate.webp', alt: 'The WieAct 4.0 technical challenge third place certificate awarded to HarvestHer', pos: '50% 45%' },
      { src: '/img/events/wieact-booth.webp', alt: 'The IEEE WIE ISIMM booth at WieAct 4.0 with handmade WIE letters and sticky notes', pos: '45% 50%' },
      { src: '/img/events/wieact-celebration.webp', alt: 'Participants dancing and laughing together at WieAct 4.0', pos: '55% 40%' },
    ],
    drive: 'https://drive.google.com/drive/folders/1g67C-_N4BxGX63GngdHujvGUFCUk_zIP',
  },
  {
    title: 'Sight Day Congress, SDC 3.0',
    when: '19 – 20 Apr 2025',
    place: 'Sousse',
    role: 'Organising committee · Decorations Manager',
    text: 'Led the design and setup of the event’s visual environment, coordinating with the organising team to make it immersive and welcoming.',
    photos: [
      { src: '/img/events/sdc-decoration-manager.webp', alt: 'Official Sight Day Congress SDC 3.0 announcement card presenting Chifaa as Decoration Manager', pos: '50% 50%', ratio: '1 / 1' },
    ],
    drive: 'https://drive.google.com/drive/folders/1VH5AmbOFNwonUDKYmW3m8lg1JtMkAX9a',
  },
];

export const memberships = [
  { title: 'IEEE Young Professional', note: 'Member since July 2026. IEEE member for two years, with two membership milestones.' },
  { title: 'IEEE Women in Engineering', note: 'Member through the ISIMM Student Branch, taking part in its professional development, technical and community activities.' },
];

export const par = {
  title: 'Young Researcher, Participatory Action Research',
  period: 'Sep 2022 – Dec 2024',
  text: 'PAR was set up by the Réseau Enfants de la Terre (RET) association and UNICEF to raise young people’s awareness of climate change across Tunisia. I took part as a young researcher.',
  photos: [
    { src: '/img/par/par-3.webp', alt: 'The PAR team with a UNICEF representative, standing together on a lawn', w: 1600, h: 1200 },
    { src: '/img/par/par-2.webp', alt: 'PAR young researchers in white polo shirts in front of a white arched building', w: 1600, h: 1200 },
    { src: '/img/par/par-1.webp', alt: 'Large group photo of PAR participants on the lawn of a hotel', w: 1600, h: 1066 },
    { src: '/img/par/par-4.webp', alt: 'Chifaa in her PAR polo shirt, arms crossed, smiling', w: 900, h: 900 },
  ],
};

export const sideQuests = [
  {
    title: 'Game tester',
    text: 'On Upwork I test games and focus apps, hunting the small things that make an interface feel wrong. It trained my eye for UX.',
  },
  {
    title: 'Set designer for a congress',
    text: 'At SDC 3.0 I designed the room itself. Building an atmosphere out of decorations is a different kind of front end.',
  },
  {
    title: 'Four languages',
    text: 'Arabic at home, French at C1, English at B2, and Spanish at B1, which I am still growing into.',
  },
];
