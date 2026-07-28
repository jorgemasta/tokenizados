import type { Lang } from "../i18n/ui";

// Cadena localizada ES/EN para los campos traducibles del radar de talento.
export type L = { es: string; en: string };

// --- Tipos resueltos (ya en un idioma), que consume el mapa en cliente ---
export type City = {
  name: string;
  country: string;
  lat: number;
  lon: number;
};

export type Affiliation = {
  organization: string;
  role?: string;
  city: City;
  startYear?: number;
  endYear?: number;
};

export type TalentLink = {
  type: "website" | "scholar" | "twitter" | "linkedin";
  url: string;
};

export type TalentSource = {
  label: string;
  url: string;
};

export type Talent = {
  id: string;
  name: string;
  birth?: { city?: City; country?: string; year?: number };
  nationality: string[];
  current: Affiliation;
  previous: Affiliation[];
  contributions: string;
  justification: string;
  links: TalentLink[];
  sources: TalentSource[];
  lastVerified: string;
  sector: "industry" | "academia" | "startup";
};

// --- Tipos fuente (bilingües), que se resuelven en build con localizeTalents ---
type LCity = { name: L; country: L; lat: number; lon: number };
type LAffiliation = {
  organization: string;
  role?: L;
  city: LCity;
  startYear?: number;
  endYear?: number;
};
type LSource = { label: L; url: string };
type LTalent = {
  id: string;
  name: string;
  birth?: { city?: LCity; country?: L; year?: number };
  nationality: L[];
  current: LAffiliation;
  previous: LAffiliation[];
  contributions: L;
  justification: L;
  links: TalentLink[];
  sources: LSource[];
  lastVerified: string;
  sector: "industry" | "academia" | "startup";
};

const CITIES = {
  london: { name: { es: "Londres", en: "London" }, country: { es: "Reino Unido", en: "United Kingdom" }, lat: 51.5074, lon: -0.1278 },
  wimbledon: { name: { es: "Wimbledon", en: "Wimbledon" }, country: { es: "Reino Unido", en: "United Kingdom" }, lat: 51.4214, lon: -0.2064 },
  paris: { name: { es: "París", en: "Paris" }, country: { es: "Francia", en: "France" }, lat: 48.8566, lon: 2.3522 },
  soisy: { name: { es: "Soisy-sous-Montmorency", en: "Soisy-sous-Montmorency" }, country: { es: "Francia", en: "France" }, lat: 48.9923, lon: 2.2989 },
  montreal: { name: { es: "Montreal", en: "Montreal" }, country: { es: "Canadá", en: "Canada" }, lat: 45.5017, lon: -73.5673 },
  toronto: { name: { es: "Toronto", en: "Toronto" }, country: { es: "Canadá", en: "Canada" }, lat: 43.6532, lon: -79.3832 },
  pittsburgh: { name: { es: "Pittsburgh", en: "Pittsburgh" }, country: { es: "Estados Unidos", en: "United States" }, lat: 40.4406, lon: -79.9959 },
  paloAlto: { name: { es: "Palo Alto", en: "Palo Alto" }, country: { es: "Estados Unidos", en: "United States" }, lat: 37.4419, lon: -122.143 },
  stanford: { name: { es: "Stanford", en: "Stanford" }, country: { es: "Estados Unidos", en: "United States" }, lat: 37.4275, lon: -122.1697 },
  sanFrancisco: { name: { es: "San Francisco", en: "San Francisco" }, country: { es: "Estados Unidos", en: "United States" }, lat: 37.7749, lon: -122.4194 },
  mountainView: { name: { es: "Mountain View", en: "Mountain View" }, country: { es: "Estados Unidos", en: "United States" }, lat: 37.3861, lon: -122.0839 },
  menloPark: { name: { es: "Menlo Park", en: "Menlo Park" }, country: { es: "Estados Unidos", en: "United States" }, lat: 37.453, lon: -122.1817 },
  newYork: { name: { es: "Nueva York", en: "New York" }, country: { es: "Estados Unidos", en: "United States" }, lat: 40.7128, lon: -74.006 },
  murrayHill: { name: { es: "Murray Hill (NJ)", en: "Murray Hill (NJ)" }, country: { es: "Estados Unidos", en: "United States" }, lat: 40.6837, lon: -74.4036 },
  cambridgeMa: { name: { es: "Cambridge (MA)", en: "Cambridge (MA)" }, country: { es: "Estados Unidos", en: "United States" }, lat: 42.3736, lon: -71.1097 },
  pasadena: { name: { es: "Pasadena", en: "Pasadena" }, country: { es: "Estados Unidos", en: "United States" }, lat: 34.1478, lon: -118.1445 },
  honolulu: { name: { es: "Honolulu", en: "Honolulu" }, country: { es: "Estados Unidos", en: "United States" }, lat: 21.3099, lon: -157.8581 },
  bratislava: { name: { es: "Bratislava", en: "Bratislava" }, country: { es: "Eslovaquia", en: "Slovakia" }, lat: 48.1486, lon: 17.1077 },
  beijing: { name: { es: "Pekín", en: "Beijing" }, country: { es: "China", en: "China" }, lat: 39.9042, lon: 116.4074 },
  albuquerque: { name: { es: "Albuquerque", en: "Albuquerque" }, country: { es: "Estados Unidos", en: "United States" }, lat: 35.0844, lon: -106.6504 },
  chennai: { name: { es: "Chennai", en: "Chennai" }, country: { es: "India", en: "India" }, lat: 13.0827, lon: 80.2707 },
  greiz: { name: { es: "Greiz", en: "Greiz" }, country: { es: "Alemania", en: "Germany" }, lat: 50.6582, lon: 12.2058 },
  bucharest: { name: { es: "Bucarest", en: "Bucharest" }, country: { es: "Rumanía", en: "Romania" }, lat: 44.4268, lon: 26.1025 },
  berkeley: { name: { es: "Berkeley", en: "Berkeley" }, country: { es: "Estados Unidos", en: "United States" }, lat: 37.8716, lon: -122.2727 },
  champaign: { name: { es: "Champaign (IL)", en: "Champaign (IL)" }, country: { es: "Estados Unidos", en: "United States" }, lat: 40.1164, lon: -88.2434 },
} as const satisfies Record<string, LCity>;

const NAT = {
  british: { es: "Británica", en: "British" },
  britishM: { es: "Británico", en: "British" },
  canadian: { es: "Canadiense", en: "Canadian" },
  french: { es: "Francesa", en: "French" },
  frenchM: { es: "Francés", en: "French" },
  slovak: { es: "Eslovaco", en: "Slovak" },
  american: { es: "Estadounidense", en: "American" },
  indian: { es: "India", en: "Indian" },
  german: { es: "Alemán", en: "German" },
  romanian: { es: "Rumano", en: "Romanian" },
} as const satisfies Record<string, L>;

const talentsSource: LTalent[] = [
  {
    id: "demis-hassabis",
    name: "Demis Hassabis",
    birth: { city: CITIES.london, year: 1976 },
    nationality: [NAT.british],
    current: {
      organization: "Google DeepMind",
      role: { es: "Cofundador y CEO", en: "Co-founder and CEO" },
      city: CITIES.london,
      startYear: 2010,
    },
    previous: [
      { organization: "Lionhead Studios", role: { es: "Programador IA", en: "AI Programmer" }, city: CITIES.london, startYear: 1997, endYear: 1998 },
      { organization: "Elixir Studios", role: { es: "Cofundador", en: "Co-founder" }, city: CITIES.london, startYear: 1998, endYear: 2005 },
    ],
    contributions: {
      es: "Cofundó DeepMind. Lideró AlphaGo y AlphaFold; Premio Nobel de Química 2024 por la predicción de estructuras proteicas.",
      en: "Co-founded DeepMind. Led AlphaGo and AlphaFold; 2024 Nobel Prize in Chemistry for protein structure prediction.",
    },
    justification: {
      es: "Referencia mundial en IA aplicada a ciencia básica y a juegos complejos.",
      en: "A world reference in AI applied to basic science and complex games.",
    },
    links: [
      { type: "scholar", url: "https://scholar.google.com/citations?user=dYpPMQEAAAAJ" },
      { type: "twitter", url: "https://x.com/demishassabis" },
    ],
    sources: [
      { label: { es: "DeepMind — About", en: "DeepMind — About" }, url: "https://deepmind.google/about/" },
      { label: { es: "Premio Nobel Química 2024", en: "2024 Nobel Prize in Chemistry" }, url: "https://www.nobelprize.org/prizes/chemistry/2024/summary/" },
    ],
    lastVerified: "2026-05",
    sector: "industry",
  },
  {
    id: "yoshua-bengio",
    name: "Yoshua Bengio",
    birth: { city: CITIES.paris, year: 1964 },
    nationality: [NAT.canadian, NAT.french],
    current: {
      organization: "Université de Montréal (Mila)",
      role: { es: "Profesor titular y director científico", en: "Full Professor and Scientific Director" },
      city: CITIES.montreal,
      startYear: 1993,
    },
    previous: [
      { organization: "MIT", role: { es: "Postdoctorado", en: "Postdoc" }, city: CITIES.cambridgeMa, startYear: 1992, endYear: 1993 },
      { organization: "AT&T Bell Labs", role: { es: "Postdoctorado", en: "Postdoc" }, city: CITIES.murrayHill, startYear: 1994, endYear: 1996 },
      { organization: "Element AI", role: { es: "Cofundador", en: "Co-founder" }, city: CITIES.montreal, startYear: 2016, endYear: 2019 },
    ],
    contributions: {
      es: "Pionero del aprendizaje profundo. Coganador del Premio Turing 2018. Trabajo fundacional en redes neuronales y aprendizaje por representaciones.",
      en: "A pioneer of deep learning. Co-winner of the 2018 Turing Award. Foundational work on neural networks and representation learning.",
    },
    justification: {
      es: "Figura central de la escuela de Montreal y del despegue del deep learning moderno.",
      en: "A central figure of the Montreal school and the takeoff of modern deep learning.",
    },
    links: [
      { type: "website", url: "https://yoshuabengio.org" },
      { type: "scholar", url: "https://scholar.google.ca/citations?user=KKd5TDwAAAAJ" },
    ],
    sources: [
      { label: { es: "Mila — Director", en: "Mila — Director" }, url: "https://mila.quebec/en/person/bengio-yoshua/" },
      { label: { es: "Premio Turing 2018", en: "2018 Turing Award" }, url: "https://amturing.acm.org/award_winners/bengio_3406375.cfm" },
    ],
    lastVerified: "2026-05",
    sector: "academia",
  },
  {
    id: "andrej-karpathy",
    name: "Andrej Karpathy",
    birth: { city: CITIES.bratislava, year: 1986 },
    nationality: [NAT.slovak, NAT.american],
    current: {
      organization: "Eureka Labs",
      role: { es: "Fundador", en: "Founder" },
      city: CITIES.sanFrancisco,
      startYear: 2024,
    },
    previous: [
      { organization: "Universidad de Toronto", role: { es: "Estudiante (CS y Física)", en: "Student (CS and Physics)" }, city: CITIES.toronto, startYear: 2005, endYear: 2009 },
      { organization: "OpenAI", role: { es: "Investigador fundador", en: "Founding Researcher" }, city: CITIES.sanFrancisco, startYear: 2016, endYear: 2017 },
      { organization: "Tesla", role: { es: "Director de IA, Autopilot", en: "Director of AI, Autopilot" }, city: CITIES.paloAlto, startYear: 2017, endYear: 2022 },
      { organization: "OpenAI", role: { es: "Investigador principal", en: "Principal Researcher" }, city: CITIES.sanFrancisco, startYear: 2023, endYear: 2024 },
    ],
    contributions: {
      es: "Especialista en visión por computador y modelos de lenguaje. Lideró Autopilot Vision en Tesla y series educativas como nanoGPT.",
      en: "A specialist in computer vision and language models. Led Autopilot Vision at Tesla and educational series like nanoGPT.",
    },
    justification: {
      es: "Puente entre investigación de élite y educación pública de IA.",
      en: "A bridge between elite research and public AI education.",
    },
    links: [
      { type: "website", url: "https://karpathy.ai" },
      { type: "twitter", url: "https://x.com/karpathy" },
    ],
    sources: [
      { label: { es: "Eureka Labs — anuncio", en: "Eureka Labs — announcement" }, url: "https://eurekalabs.ai" },
      { label: { es: "Karpathy — biografía", en: "Karpathy — biography" }, url: "https://karpathy.ai" },
    ],
    lastVerified: "2026-05",
    sector: "startup",
  },
  {
    id: "jeff-dean",
    name: "Jeff Dean",
    birth: { city: CITIES.honolulu, year: 1968 },
    nationality: [NAT.american],
    current: {
      organization: "Google (Alphabet)",
      role: { es: "Chief Scientist", en: "Chief Scientist" },
      city: CITIES.mountainView,
      startYear: 2023,
    },
    previous: [
      { organization: "Google", role: { es: "Empleado #25, Senior Fellow", en: "Employee #25, Senior Fellow" }, city: CITIES.mountainView, startYear: 1999, endYear: 2011 },
      { organization: "Google Brain", role: { es: "Cofundador y líder", en: "Co-founder and lead" }, city: CITIES.mountainView, startYear: 2011, endYear: 2018 },
      { organization: "Google AI", role: { es: "Líder de IA", en: "AI Lead" }, city: CITIES.mountainView, startYear: 2018, endYear: 2023 },
    ],
    contributions: {
      es: "Co-creador de MapReduce, Bigtable, Spanner y TensorFlow. Arquitecto de la infraestructura que sostiene buena parte de la IA de Google.",
      en: "Co-creator of MapReduce, Bigtable, Spanner and TensorFlow. Architect of the infrastructure that underpins much of Google's AI.",
    },
    justification: {
      es: "Diseña la columna vertebral técnica de uno de los mayores laboratorios de IA del mundo.",
      en: "Designs the technical backbone of one of the world's largest AI labs.",
    },
    links: [
      { type: "scholar", url: "https://scholar.google.com/citations?user=NMS69lQAAAAJ" },
      { type: "twitter", url: "https://x.com/JeffDean" },
    ],
    sources: [
      { label: { es: "Google Research — Jeff Dean", en: "Google Research — Jeff Dean" }, url: "https://research.google/people/jeff/" },
    ],
    lastVerified: "2026-05",
    sector: "industry",
  },
  {
    id: "fei-fei-li",
    name: "Fei-Fei Li",
    birth: { city: CITIES.beijing, year: 1976 },
    nationality: [NAT.american],
    current: {
      organization: "Stanford University / World Labs",
      role: { es: "Profesora; Cofundadora", en: "Professor; Co-founder" },
      city: CITIES.stanford,
      startYear: 2009,
    },
    previous: [
      { organization: "University of Illinois Urbana-Champaign", role: { es: "Profesora asistente", en: "Assistant Professor" }, city: CITIES.champaign, startYear: 2005, endYear: 2009 },
      { organization: "Google Cloud", role: { es: "Chief Scientist AI/ML", en: "Chief Scientist AI/ML" }, city: CITIES.mountainView, startYear: 2017, endYear: 2018 },
    ],
    contributions: {
      es: "Creadora del dataset ImageNet, motor del despegue de la visión por computador moderna. Cofundadora de AI4ALL y de World Labs.",
      en: "Creator of the ImageNet dataset, the engine behind the takeoff of modern computer vision. Co-founder of AI4ALL and World Labs.",
    },
    justification: {
      es: "Pionera de visión por computador y voz pública sobre IA centrada en humanos.",
      en: "A pioneer of computer vision and a public voice for human-centered AI.",
    },
    links: [
      { type: "website", url: "https://profiles.stanford.edu/fei-fei-li" },
      { type: "twitter", url: "https://x.com/drfeifei" },
    ],
    sources: [
      { label: { es: "Stanford profile", en: "Stanford profile" }, url: "https://profiles.stanford.edu/fei-fei-li" },
    ],
    lastVerified: "2026-05",
    sector: "academia",
  },
  {
    id: "geoffrey-hinton",
    name: "Geoffrey Hinton",
    birth: { city: CITIES.wimbledon, year: 1947 },
    nationality: [NAT.britishM, NAT.canadian],
    current: {
      organization: "University of Toronto",
      role: { es: "Profesor Emérito", en: "Professor Emeritus" },
      city: CITIES.toronto,
      startYear: 1987,
    },
    previous: [
      { organization: "Carnegie Mellon University", role: { es: "Profesor", en: "Professor" }, city: CITIES.pittsburgh, startYear: 1982, endYear: 1987 },
      { organization: "Google", role: { es: "Investigador distinguido", en: "Distinguished Researcher" }, city: CITIES.toronto, startYear: 2013, endYear: 2023 },
    ],
    contributions: {
      es: "Padre del deep learning. Coganador del Premio Turing 2018 y del Premio Nobel de Física 2024 por su trabajo en redes neuronales.",
      en: "The father of deep learning. Co-winner of the 2018 Turing Award and the 2024 Nobel Prize in Physics for his work on neural networks.",
    },
    justification: {
      es: "Su obra fundacional explica buena parte de la IA actual.",
      en: "His foundational work explains much of today's AI.",
    },
    links: [
      { type: "scholar", url: "https://scholar.google.com/citations?user=JicYPdAAAAAJ" },
    ],
    sources: [
      { label: { es: "U. Toronto profile", en: "U. Toronto profile" }, url: "https://www.cs.toronto.edu/~hinton/" },
      { label: { es: "Premio Nobel Física 2024", en: "2024 Nobel Prize in Physics" }, url: "https://www.nobelprize.org/prizes/physics/2024/summary/" },
    ],
    lastVerified: "2026-05",
    sector: "academia",
  },
  {
    id: "yann-lecun",
    name: "Yann LeCun",
    birth: { city: CITIES.soisy, year: 1960 },
    nationality: [NAT.frenchM, NAT.american],
    current: {
      organization: "Meta (FAIR)",
      role: { es: "VP & Chief AI Scientist", en: "VP & Chief AI Scientist" },
      city: CITIES.menloPark,
      startYear: 2013,
    },
    previous: [
      { organization: "Bell Labs", role: { es: "Investigador", en: "Researcher" }, city: CITIES.murrayHill, startYear: 1988, endYear: 1996 },
      { organization: "AT&T Labs", role: { es: "Jefe de departamento", en: "Department Head" }, city: CITIES.murrayHill, startYear: 1996, endYear: 2003 },
      { organization: "NYU", role: { es: "Profesor (continúa en paralelo)", en: "Professor (continues in parallel)" }, city: CITIES.newYork, startYear: 2003 },
    ],
    contributions: {
      es: "Desarrolló las redes neuronales convolucionales (CNN), base de la visión por computador moderna. Coganador del Premio Turing 2018.",
      en: "Developed convolutional neural networks (CNNs), the basis of modern computer vision. Co-winner of the 2018 Turing Award.",
    },
    justification: {
      es: "Lidera la investigación abierta de IA en Meta y empuja un enfoque alternativo a los LLM puros.",
      en: "Leads open AI research at Meta and pushes an alternative approach to pure LLMs.",
    },
    links: [
      { type: "website", url: "https://yann.lecun.com" },
      { type: "twitter", url: "https://x.com/ylecun" },
    ],
    sources: [
      { label: { es: "Yann LeCun — sitio oficial", en: "Yann LeCun — official site" }, url: "https://yann.lecun.com" },
    ],
    lastVerified: "2026-05",
    sector: "industry",
  },
  {
    id: "cynthia-breazeal",
    name: "Cynthia Breazeal",
    birth: { city: CITIES.albuquerque, year: 1967 },
    nationality: [NAT.american],
    current: {
      organization: "MIT Media Lab",
      role: { es: "Profesora; Dean for Digital Learning", en: "Professor; Dean for Digital Learning" },
      city: CITIES.cambridgeMa,
      startYear: 2006,
    },
    previous: [
      { organization: "MIT", role: { es: "Doctorado en robótica", en: "PhD in robotics" }, city: CITIES.cambridgeMa, startYear: 1995, endYear: 2000 },
      { organization: "Jibo Inc.", role: { es: "Fundadora y CSO", en: "Founder and CSO" }, city: CITIES.cambridgeMa, startYear: 2012, endYear: 2020 },
    ],
    contributions: {
      es: "Fundadora de la robótica social. Creó el robot Kismet, referencia en interacción humano-robot expresiva.",
      en: "Founder of social robotics. Created the robot Kismet, a reference in expressive human-robot interaction.",
    },
    justification: {
      es: "Empuja la integración de IA y robótica en educación y vida cotidiana.",
      en: "Pushes the integration of AI and robotics into education and everyday life.",
    },
    links: [
      { type: "scholar", url: "https://scholar.google.com/citations?user=RfxFlNQAAAAJ" },
    ],
    sources: [
      { label: { es: "MIT Media Lab profile", en: "MIT Media Lab profile" }, url: "https://www.media.mit.edu/people/cynthiab/overview/" },
    ],
    lastVerified: "2026-05",
    sector: "academia",
  },
  {
    id: "anima-anandkumar",
    name: "Anima Anandkumar",
    birth: { city: CITIES.chennai },
    nationality: [NAT.indian, NAT.american],
    current: {
      organization: "Caltech",
      role: { es: "Bren Professor", en: "Bren Professor" },
      city: CITIES.pasadena,
      startYear: 2023,
    },
    previous: [
      { organization: "Amazon AWS", role: { es: "Principal Scientist (ML)", en: "Principal Scientist (ML)" }, city: CITIES.paloAlto, startYear: 2016, endYear: 2020 },
      { organization: "NVIDIA Research", role: { es: "Directora de ML Research", en: "Director of ML Research" }, city: CITIES.paloAlto, startYear: 2020, endYear: 2023 },
    ],
    contributions: {
      es: "Trabajo en métodos tensoriales y operadores neuronales para simulación científica (clima, fluidos, fármacos).",
      en: "Work on tensor methods and neural operators for scientific simulation (climate, fluids, drugs).",
    },
    justification: {
      es: "Referente de IA científica que tiende puentes entre la academia y la nube hyperscale.",
      en: "A reference in scientific AI bridging academia and the hyperscale cloud.",
    },
    links: [
      { type: "scholar", url: "https://scholar.google.com/citations?user=bEcLezcAAAAJ" },
      { type: "twitter", url: "https://x.com/AnimaAnandkumar" },
    ],
    sources: [
      { label: { es: "Caltech profile", en: "Caltech profile" }, url: "https://www.eas.caltech.edu/people/anima" },
    ],
    lastVerified: "2026-05",
    sector: "academia",
  },
  {
    id: "sebastian-thrun",
    name: "Sebastian Thrun",
    birth: { city: CITIES.greiz, year: 1967 },
    nationality: [NAT.german, NAT.american],
    current: {
      organization: "Udacity / Stanford",
      role: { es: "Cofundador; Profesor adjunto", en: "Co-founder; Adjunct Professor" },
      city: CITIES.paloAlto,
      startYear: 2011,
    },
    previous: [
      { organization: "Carnegie Mellon University", role: { es: "Profesor", en: "Professor" }, city: CITIES.pittsburgh, startYear: 1995, endYear: 2003 },
      { organization: "Stanford University", role: { es: "Profesor titular", en: "Full Professor" }, city: CITIES.stanford, startYear: 2003, endYear: 2013 },
      { organization: "Google X", role: { es: "VP y Google Fellow", en: "VP and Google Fellow" }, city: CITIES.mountainView, startYear: 2011, endYear: 2014 },
    ],
    contributions: {
      es: "Ganó el DARPA Grand Challenge 2005 con Stanley. Cofundó Google X y Udacity; empujó la conducción autónoma a la corriente principal.",
      en: "Won the 2005 DARPA Grand Challenge with Stanley. Co-founded Google X and Udacity; pushed self-driving into the mainstream.",
    },
    justification: {
      es: "Conecta investigación, producto y educación masiva en IA.",
      en: "Connects research, product and mass education in AI.",
    },
    links: [
      { type: "twitter", url: "https://x.com/SebastianThrun" },
    ],
    sources: [
      { label: { es: "Stanford profile", en: "Stanford profile" }, url: "https://robotics.stanford.edu/~thrun/" },
    ],
    lastVerified: "2026-05",
    sector: "startup",
  },
  {
    id: "ion-stoica",
    name: "Ion Stoica",
    birth: { city: CITIES.bucharest, year: 1964 },
    nationality: [NAT.romanian, NAT.american],
    current: {
      organization: "Databricks; UC Berkeley",
      role: { es: "Executive Chairman; Profesor", en: "Executive Chairman; Professor" },
      city: CITIES.berkeley,
      startYear: 2013,
    },
    previous: [
      { organization: "Carnegie Mellon University", role: { es: "Doctorado en redes", en: "PhD in networking" }, city: CITIES.pittsburgh, startYear: 1996, endYear: 2000 },
      { organization: "UC Berkeley", role: { es: "Profesor (AMPLab, RISELab)", en: "Professor (AMPLab, RISELab)" }, city: CITIES.berkeley, startYear: 2000, endYear: 2013 },
      { organization: "Conviva", role: { es: "Cofundador", en: "Co-founder" }, city: CITIES.sanFrancisco, startYear: 2006 },
    ],
    contributions: {
      es: "Cofundó Databricks (sobre Apache Spark) y RISELab (Ray). Plataformas que sostienen una gran parte del entrenamiento y servicio de IA actual.",
      en: "Co-founded Databricks (on Apache Spark) and RISELab (Ray). Platforms that underpin a large share of today's AI training and serving.",
    },
    justification: {
      es: "Infraestructura crítica para entrenar y desplegar IA a escala.",
      en: "Critical infrastructure for training and deploying AI at scale.",
    },
    links: [
      { type: "scholar", url: "https://scholar.google.com/citations?user=Up-vg7IAAAAJ" },
    ],
    sources: [
      { label: { es: "UC Berkeley profile", en: "UC Berkeley profile" }, url: "https://people.eecs.berkeley.edu/~istoica/" },
    ],
    lastVerified: "2026-05",
    sector: "industry",
  },
];

// --- Resolución a un idioma concreto (se llama en build) ---
function localizeCity(c: LCity, lang: Lang): City {
  return { name: c.name[lang], country: c.country[lang], lat: c.lat, lon: c.lon };
}

function localizeAffiliation(a: LAffiliation, lang: Lang): Affiliation {
  return {
    organization: a.organization,
    role: a.role?.[lang],
    city: localizeCity(a.city, lang),
    startYear: a.startYear,
    endYear: a.endYear,
  };
}

function localizeTalent(t: LTalent, lang: Lang): Talent {
  return {
    id: t.id,
    name: t.name,
    birth: t.birth
      ? {
          city: t.birth.city ? localizeCity(t.birth.city, lang) : undefined,
          country: t.birth.country?.[lang],
          year: t.birth.year,
        }
      : undefined,
    nationality: t.nationality.map((n) => n[lang]),
    current: localizeAffiliation(t.current, lang),
    previous: t.previous.map((p) => localizeAffiliation(p, lang)),
    contributions: t.contributions[lang],
    justification: t.justification[lang],
    links: t.links,
    sources: t.sources.map((s) => ({ label: s.label[lang], url: s.url })),
    lastVerified: t.lastVerified,
    sector: t.sector,
  };
}

export function localizeTalents(lang: Lang): Talent[] {
  return talentsSource.map((t) => localizeTalent(t, lang));
}
