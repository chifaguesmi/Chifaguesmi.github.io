/**
 * ALL site content lives here. Edit this file to update the portfolio —
 * no need to touch components. Everything below comes from Chifaa's CV and
 * the details she confirmed in chat; nothing is invented.
 */

export const site = {
  name: 'Chifaa Guesmi',
  first: 'Chifaa',
  url: 'https://chifaguesmi.github.io',
  title: 'Chifaa Guesmi — Software engineering student, applied AI',
  description:
    'Chifaa Guesmi is a software engineering master’s student in Monastir, Tunisia, building applied AI: a medical platform with AI modules for doctors and dentists, and an IoT and AI safety system for women farmers. Vice Chairwoman of the IEEE WIE ISIMM Student Branch.',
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
  { href: '#work', label: 'Work' },
  { href: '#journey', label: 'Journey' },
  { href: '#proof', label: 'Certificates' },
  { href: '#community', label: 'Community' },
  { href: '#connect', label: 'Connect' },
];

export const hero = {
  lead: 'Software engineering master’s student, and a future AI & software engineer.',
  body: 'Master’s student in software engineering at ISIMM (Monastir). I build applied AI, from a medical recommendation system and assistant for doctors and dentists to an IoT and AI safety system for women farmers. Vice Chairwoman of the IEEE WIE ISIMM Student Branch.',
  interests: ['Applied AI', 'RAG & assistants', 'Full-stack web', 'IoT for good'],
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
    slug: 'atelier-de-lecture',
    title: 'Atelier de lecture',
    kicker: 'Agentic GraphRAG for scientific literature',
    period: 'Dec 2026 – ongoing',
    summary:
      'A self-hosted research assistant that answers questions over arXiv papers with verified citations, and compares four retrieval configurations from plain vector search to an agentic graph pipeline.',
    role: 'Master’s project, ISIMM — design and development, in progress',
    what: [
      'Atelier de lecture is a research assistant for scientific literature. You ask a question, and it answers from a corpus of arXiv papers with citations you can check.',
      'It combines hybrid retrieval (dense search and BM25, merged with rank fusion and a reranker), a knowledge graph of papers, authors and claims, and a multi-agent pipeline (planner, writer, verifier) built with LangGraph.',
      'Four configurations can be compared on the same questions: vector RAG, hybrid RAG, graph RAG and agentic graph RAG. Models run on self-hosted open-source inference, with no third-party LLM API.',
    ],
    contribution: [
      'Designed and built the full stack: FastAPI back end, React and TypeScript front end, Qdrant for vectors, Neo4j for the graph, Ollama for local models, all started with Docker Compose.',
      'Added a verification step that checks each quoted passage against the source text before an answer is shown.',
      'Covered by 58 automated tests and a GitHub Actions pipeline. The evaluation on an annotated question set is still to do.',
    ],
    tech: ['Python', 'FastAPI', 'LangGraph', 'Qdrant', 'Neo4j', 'Ollama', 'React', 'TypeScript', 'Docker'],
    links: [{ label: 'GitHub repository', href: 'https://github.com/chifaguesmi/atelier-de-lecture' }],
    tone: 'pink',
  },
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
    links: [{ label: 'Read on LinkedIn', href: 'https://lnkd.in/p/ejUuiwQd' }],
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
      'It comes from the WieAct 4.0 challenge, like WIE Empower, the web platform for women in agriculture.',
    ],
    contribution: [
      'Presented the technical solution as part of a team of three at the WIE Act national IEEE congress.',
      'Won 3rd prize in the technical challenge.',
    ],
    tech: ['IoT', 'AI'],
    links: [{ label: 'Read on LinkedIn', href: 'https://lnkd.in/p/e4r2UWAs' }],
    photos: [
      { src: '/img/events/wieact-third-place.webp', alt: 'The third-place team on stage at WieAct 4.0 holding their certificate', w: 1000, h: 481 },
      { src: '/img/events/wieact-certificate.webp', alt: 'Close-up of the WieAct 4.0 technical challenge third place certificate awarded to HarvestHer', w: 750, h: 1000 },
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
      'Presented at WieAct 4.0 as part of a team of three and won 3rd prize in the technical challenge.',
      'Source code is public on GitHub.',
    ],
    tech: ['Web platform', 'AI risk detection', 'GPS tracking', 'E-commerce'],
    links: [{ label: 'GitHub repository', href: 'https://github.com/chifaguesmi/WIE-Act-4.0' }],
    photos: [
      { src: '/img/events/wieact-third-place.webp', alt: 'The third-place team on stage at WieAct 4.0 holding their certificate', w: 1000, h: 481 },
      { src: '/img/events/wieact-certificate.webp', alt: 'Close-up of the WieAct 4.0 technical challenge third place certificate awarded to HarvestHer', w: 750, h: 1000 },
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
      'Built during a two-month internship at SWConsulting (Jun – Jul 2025).',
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
    text: 'Tests the UI and UX of websites and apps, plays and tests games, tests focus and organisation apps, and reports issues.',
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
  { when: '6 Sep 2026', title: 'Best Ambassador Award and Best Poster Award', text: 'IEEE WIE International Leadership Summit Tunisia 2026, Tunis.', tag: 'Award' },
  { when: 'Jul 2026', title: 'IEEE Young Professional', text: 'Became a member of IEEE Young Professionals.', tag: 'Community' },
  { when: 'Oct 2025', title: 'WieAct 4.0, 3rd prize', text: 'Technical challenge, national IEEE congress, Hammamet.', tag: 'Award' },
  { when: 'Feb – Dec 2025', title: 'Vice Chairwoman, IEEE WIE ISIMM Student Branch', text: 'Organised technical bootcamps and soft-skills workshops.', tag: 'Community' },
  { when: 'Apr 2025', title: 'Decorations Manager, SDC 3.0', text: 'Designed the visual world of the Sight Day Congress.', tag: 'Community' },
  { when: 'Sep 2022 – Dec 2024', title: 'Young Researcher, PAR', text: 'Climate awareness research with UNICEF and RET.', tag: 'Community' },
]

export const skills = [
  { group: 'Programming languages', items: ['Python', 'C++', 'JavaScript', 'TypeScript', 'Java', 'SQL'] },
  { group: 'Frontend', items: ['React.js', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS'] },
  { group: 'Backend & databases', items: ['FastAPI', 'Node.js', 'PostgreSQL', 'MongoDB', 'Supabase'] },
  { group: 'Machine learning & data science', items: ['PyTorch', 'scikit-learn', 'Pandas', 'NumPy', 'NLTK', 'Matplotlib', 'Seaborn', 'DrBERT', 'Groq', 'GPT-4o Mini'] },
  { group: 'Cloud, DevOps & services', items: ['AWS', 'Git', 'GitHub', 'Twilio', 'SMTP', 'RxNorm', 'OpenFDA', 'Tesseract'] },
  { group: 'Tools', items: ['VS Code', 'IntelliJ IDEA', 'Eclipse', 'Android Studio', 'Jira'] },
  { group: 'Languages', items: ['Arabic (native)', 'French (C1)', 'English (B2)', 'Spanish (B1)'] },
]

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
  { when: '6 Sep 2026', title: 'Best Ambassador Award', where: 'IEEE WIE International Leadership Summit Tunisia 2026' },
  { when: '6 Sep 2026', title: 'Best Poster Award', where: 'IEEE WIE International Leadership Summit Tunisia 2026' },
  { when: '12 Oct 2025', title: '3rd place, technical challenge', where: 'WieAct 4.0, national IEEE congress, Hammamet' },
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

export type Photo = { src: string; alt: string; w: number; h: number };

export const events: Event[] = [
  {
    title: 'IEEE WIE International Leadership Summit Tunisia 2026',
    when: '5 – 6 Sep 2026',
    place: 'Tunis',
    role: 'National Ambassador · Best Ambassador Award',
    text: 'Took part as a National Ambassador of IEEE WIE. Presented a poster on the work and achievements of the IEEE WIE student branch during our mandate, and an individual scientific poster.',
    photos: [
      { src: '/img/events/ils-ambassador.webp', alt: 'On stage at the IEEE WIE International Leadership Summit, five women pose together', w: 1000, h: 569 },
      { src: '/img/events/ils-poster.webp', alt: 'Visitors gathered around the IEEE WIE ISIMM poster while a presenter explains it', w: 1000, h: 569 },
      { src: '/img/events/ils-sag-stage.webp', alt: 'The IEEE WIE ISIMM affinity group on stage under a purple banner', w: 1000, h: 569 },
      { src: '/img/events/ils-clay.webp', alt: 'Participants sculpting clay at a creative workshop during the summit', w: 1000, h: 569 },
    ],
    drive: 'https://drive.google.com/drive/folders/1A56-DZwK1uTAolMa8fQYFlhSvK4rk5wK',
  },
  {
    title: 'WieAct 4.0, national IEEE congress',
    when: '11 – 12 Oct 2025',
    place: 'Hammamet',
    role: 'Competitor · 3rd prize, technical challenge',
    text: 'Attended the WIE Act national IEEE congress. As a team of three, presented our technical solution to the challenges faced by women in agriculture and won 3rd prize in the technical challenge.',
    photos: [
      { src: '/img/events/wieact-third-place.webp', alt: 'The third-place team on stage at WieAct 4.0 holding their certificate', w: 1000, h: 481 },
      { src: '/img/events/wieact-certificate.webp', alt: 'The WieAct 4.0 technical challenge third place certificate awarded to HarvestHer', w: 750, h: 1000 },
      { src: '/img/events/wieact-booth.webp', alt: 'The IEEE WIE ISIMM booth at WieAct 4.0 with handmade WIE letters and sticky notes', w: 1000, h: 481 },
      { src: '/img/events/wieact-celebration.webp', alt: 'Participants dancing and laughing together at WieAct 4.0', w: 1000, h: 481 },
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
      { src: '/img/events/sdc-decoration-manager.webp', alt: 'Official Sight Day Congress SDC 3.0 announcement card presenting Chifaa as Decoration Manager', w: 800, h: 800 },
    ],
    drive: 'https://drive.google.com/drive/folders/1VH5AmbOFNwonUDKYmW3m8lg1JtMkAX9a',
  },
];

export const par = {
  title: 'Young Researcher, Participatory Action Research',
  period: 'Sep 2022 – Dec 2024',
  text: 'PAR was set up by the Réseau Enfants de la Terre (RET) association and UNICEF to raise young people’s awareness of climate change across Tunisia. I took part as a young researcher.',
  photos: [
    { src: '/img/par/par-3.webp', alt: 'The PAR team with a UNICEF representative, standing together on a lawn', w: 1100, h: 825 },
    { src: '/img/par/par-2.webp', alt: 'PAR young researchers in white polo shirts in front of a white arched building', w: 1100, h: 825 },
    { src: '/img/par/par-1.webp', alt: 'Large group photo of PAR participants on the lawn of a hotel', w: 1100, h: 733 },
    { src: '/img/par/par-4.webp', alt: 'Chifaa in her PAR polo shirt, arms crossed, smiling', w: 800, h: 800 },
  ],
};
