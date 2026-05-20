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

export const CITIES = {
  london: { name: "Londres", country: "Reino Unido", lat: 51.5074, lon: -0.1278 },
  wimbledon: { name: "Wimbledon", country: "Reino Unido", lat: 51.4214, lon: -0.2064 },
  paris: { name: "París", country: "Francia", lat: 48.8566, lon: 2.3522 },
  soisy: { name: "Soisy-sous-Montmorency", country: "Francia", lat: 48.9923, lon: 2.2989 },
  montreal: { name: "Montreal", country: "Canadá", lat: 45.5017, lon: -73.5673 },
  toronto: { name: "Toronto", country: "Canadá", lat: 43.6532, lon: -79.3832 },
  pittsburgh: { name: "Pittsburgh", country: "Estados Unidos", lat: 40.4406, lon: -79.9959 },
  paloAlto: { name: "Palo Alto", country: "Estados Unidos", lat: 37.4419, lon: -122.143 },
  stanford: { name: "Stanford", country: "Estados Unidos", lat: 37.4275, lon: -122.1697 },
  sanFrancisco: { name: "San Francisco", country: "Estados Unidos", lat: 37.7749, lon: -122.4194 },
  mountainView: { name: "Mountain View", country: "Estados Unidos", lat: 37.3861, lon: -122.0839 },
  menloPark: { name: "Menlo Park", country: "Estados Unidos", lat: 37.453, lon: -122.1817 },
  newYork: { name: "Nueva York", country: "Estados Unidos", lat: 40.7128, lon: -74.006 },
  murrayHill: { name: "Murray Hill (NJ)", country: "Estados Unidos", lat: 40.6837, lon: -74.4036 },
  cambridgeMa: { name: "Cambridge (MA)", country: "Estados Unidos", lat: 42.3736, lon: -71.1097 },
  pasadena: { name: "Pasadena", country: "Estados Unidos", lat: 34.1478, lon: -118.1445 },
  honolulu: { name: "Honolulu", country: "Estados Unidos", lat: 21.3099, lon: -157.8581 },
  bratislava: { name: "Bratislava", country: "Eslovaquia", lat: 48.1486, lon: 17.1077 },
  beijing: { name: "Pekín", country: "China", lat: 39.9042, lon: 116.4074 },
  albuquerque: { name: "Albuquerque", country: "Estados Unidos", lat: 35.0844, lon: -106.6504 },
  chennai: { name: "Chennai", country: "India", lat: 13.0827, lon: 80.2707 },
  greiz: { name: "Greiz", country: "Alemania", lat: 50.6582, lon: 12.2058 },
  bucharest: { name: "Bucarest", country: "Rumanía", lat: 44.4268, lon: 26.1025 },
  berkeley: { name: "Berkeley", country: "Estados Unidos", lat: 37.8716, lon: -122.2727 },
  champaign: { name: "Champaign (IL)", country: "Estados Unidos", lat: 40.1164, lon: -88.2434 },
} as const satisfies Record<string, City>;

export const talents: Talent[] = [
  {
    id: "demis-hassabis",
    name: "Demis Hassabis",
    birth: { city: CITIES.london, year: 1976 },
    nationality: ["Británica"],
    current: {
      organization: "Google DeepMind",
      role: "Cofundador y CEO",
      city: CITIES.london,
      startYear: 2010,
    },
    previous: [
      { organization: "Lionhead Studios", role: "Programador IA", city: CITIES.london, startYear: 1997, endYear: 1998 },
      { organization: "Elixir Studios", role: "Cofundador", city: CITIES.london, startYear: 1998, endYear: 2005 },
    ],
    contributions: "Cofundó DeepMind. Lideró AlphaGo y AlphaFold; Premio Nobel de Química 2024 por la predicción de estructuras proteicas.",
    justification: "Referencia mundial en IA aplicada a ciencia básica y a juegos complejos.",
    links: [
      { type: "scholar", url: "https://scholar.google.com/citations?user=dYpPMQEAAAAJ" },
      { type: "twitter", url: "https://x.com/demishassabis" },
    ],
    sources: [
      { label: "DeepMind — About", url: "https://deepmind.google/about/" },
      { label: "Premio Nobel Química 2024", url: "https://www.nobelprize.org/prizes/chemistry/2024/summary/" },
    ],
    lastVerified: "2026-05",
    sector: "industry",
  },
  {
    id: "yoshua-bengio",
    name: "Yoshua Bengio",
    birth: { city: CITIES.paris, year: 1964 },
    nationality: ["Canadiense", "Francesa"],
    current: {
      organization: "Université de Montréal (Mila)",
      role: "Profesor titular y director científico",
      city: CITIES.montreal,
      startYear: 1993,
    },
    previous: [
      { organization: "MIT", role: "Postdoctorado", city: CITIES.cambridgeMa, startYear: 1992, endYear: 1993 },
      { organization: "AT&T Bell Labs", role: "Postdoctorado", city: CITIES.murrayHill, startYear: 1994, endYear: 1996 },
      { organization: "Element AI", role: "Cofundador", city: CITIES.montreal, startYear: 2016, endYear: 2019 },
    ],
    contributions: "Pionero del aprendizaje profundo. Coganador del Premio Turing 2018. Trabajo fundacional en redes neuronales y aprendizaje por representaciones.",
    justification: "Figura central de la escuela de Montreal y del despegue del deep learning moderno.",
    links: [
      { type: "website", url: "https://yoshuabengio.org" },
      { type: "scholar", url: "https://scholar.google.ca/citations?user=KKd5TDwAAAAJ" },
    ],
    sources: [
      { label: "Mila — Director", url: "https://mila.quebec/en/person/bengio-yoshua/" },
      { label: "Premio Turing 2018", url: "https://amturing.acm.org/award_winners/bengio_3406375.cfm" },
    ],
    lastVerified: "2026-05",
    sector: "academia",
  },
  {
    id: "andrej-karpathy",
    name: "Andrej Karpathy",
    birth: { city: CITIES.bratislava, year: 1986 },
    nationality: ["Eslovaco", "Estadounidense"],
    current: {
      organization: "Eureka Labs",
      role: "Fundador",
      city: CITIES.sanFrancisco,
      startYear: 2024,
    },
    previous: [
      { organization: "Universidad de Toronto", role: "Estudiante (CS y Física)", city: CITIES.toronto, startYear: 2005, endYear: 2009 },
      { organization: "OpenAI", role: "Investigador fundador", city: CITIES.sanFrancisco, startYear: 2016, endYear: 2017 },
      { organization: "Tesla", role: "Director de IA, Autopilot", city: CITIES.paloAlto, startYear: 2017, endYear: 2022 },
      { organization: "OpenAI", role: "Investigador principal", city: CITIES.sanFrancisco, startYear: 2023, endYear: 2024 },
    ],
    contributions: "Especialista en visión por computador y modelos de lenguaje. Lideró Autopilot Vision en Tesla y series educativas como nanoGPT.",
    justification: "Puente entre investigación de élite y educación pública de IA.",
    links: [
      { type: "website", url: "https://karpathy.ai" },
      { type: "twitter", url: "https://x.com/karpathy" },
    ],
    sources: [
      { label: "Eureka Labs — anuncio", url: "https://eurekalabs.ai" },
      { label: "Karpathy — biografía", url: "https://karpathy.ai" },
    ],
    lastVerified: "2026-05",
    sector: "startup",
  },
  {
    id: "jeff-dean",
    name: "Jeff Dean",
    birth: { city: CITIES.honolulu, year: 1968 },
    nationality: ["Estadounidense"],
    current: {
      organization: "Google (Alphabet)",
      role: "Chief Scientist",
      city: CITIES.mountainView,
      startYear: 2023,
    },
    previous: [
      { organization: "Google", role: "Empleado #25, Senior Fellow", city: CITIES.mountainView, startYear: 1999, endYear: 2011 },
      { organization: "Google Brain", role: "Cofundador y líder", city: CITIES.mountainView, startYear: 2011, endYear: 2018 },
      { organization: "Google AI", role: "Líder de IA", city: CITIES.mountainView, startYear: 2018, endYear: 2023 },
    ],
    contributions: "Co-creador de MapReduce, Bigtable, Spanner y TensorFlow. Arquitecto de la infraestructura que sostiene buena parte de la IA de Google.",
    justification: "Diseña la columna vertebral técnica de uno de los mayores laboratorios de IA del mundo.",
    links: [
      { type: "scholar", url: "https://scholar.google.com/citations?user=NMS69lQAAAAJ" },
      { type: "twitter", url: "https://x.com/JeffDean" },
    ],
    sources: [
      { label: "Google Research — Jeff Dean", url: "https://research.google/people/jeff/" },
    ],
    lastVerified: "2026-05",
    sector: "industry",
  },
  {
    id: "fei-fei-li",
    name: "Fei-Fei Li",
    birth: { city: CITIES.beijing, year: 1976 },
    nationality: ["Estadounidense"],
    current: {
      organization: "Stanford University / World Labs",
      role: "Profesora; Cofundadora",
      city: CITIES.stanford,
      startYear: 2009,
    },
    previous: [
      { organization: "University of Illinois Urbana-Champaign", role: "Profesora asistente", city: CITIES.champaign, startYear: 2005, endYear: 2009 },
      { organization: "Google Cloud", role: "Chief Scientist AI/ML", city: CITIES.mountainView, startYear: 2017, endYear: 2018 },
    ],
    contributions: "Creadora del dataset ImageNet, motor del despegue de la visión por computador moderna. Cofundadora de AI4ALL y de World Labs.",
    justification: "Pionera de visión por computador y voz pública sobre IA centrada en humanos.",
    links: [
      { type: "website", url: "https://profiles.stanford.edu/fei-fei-li" },
      { type: "twitter", url: "https://x.com/drfeifei" },
    ],
    sources: [
      { label: "Stanford profile", url: "https://profiles.stanford.edu/fei-fei-li" },
    ],
    lastVerified: "2026-05",
    sector: "academia",
  },
  {
    id: "geoffrey-hinton",
    name: "Geoffrey Hinton",
    birth: { city: CITIES.wimbledon, year: 1947 },
    nationality: ["Británico", "Canadiense"],
    current: {
      organization: "University of Toronto",
      role: "Profesor Emérito",
      city: CITIES.toronto,
      startYear: 1987,
    },
    previous: [
      { organization: "Carnegie Mellon University", role: "Profesor", city: CITIES.pittsburgh, startYear: 1982, endYear: 1987 },
      { organization: "Google", role: "Investigador distinguido", city: CITIES.toronto, startYear: 2013, endYear: 2023 },
    ],
    contributions: "Padre del deep learning. Coganador del Premio Turing 2018 y del Premio Nobel de Física 2024 por su trabajo en redes neuronales.",
    justification: "Su obra fundacional explica buena parte de la IA actual.",
    links: [
      { type: "scholar", url: "https://scholar.google.com/citations?user=JicYPdAAAAAJ" },
    ],
    sources: [
      { label: "U. Toronto profile", url: "https://www.cs.toronto.edu/~hinton/" },
      { label: "Premio Nobel Física 2024", url: "https://www.nobelprize.org/prizes/physics/2024/summary/" },
    ],
    lastVerified: "2026-05",
    sector: "academia",
  },
  {
    id: "yann-lecun",
    name: "Yann LeCun",
    birth: { city: CITIES.soisy, year: 1960 },
    nationality: ["Francés", "Estadounidense"],
    current: {
      organization: "Meta (FAIR)",
      role: "VP & Chief AI Scientist",
      city: CITIES.menloPark,
      startYear: 2013,
    },
    previous: [
      { organization: "Bell Labs", role: "Investigador", city: CITIES.murrayHill, startYear: 1988, endYear: 1996 },
      { organization: "AT&T Labs", role: "Jefe de departamento", city: CITIES.murrayHill, startYear: 1996, endYear: 2003 },
      { organization: "NYU", role: "Profesor (continúa en paralelo)", city: CITIES.newYork, startYear: 2003 },
    ],
    contributions: "Desarrolló las redes neuronales convolucionales (CNN), base de la visión por computador moderna. Coganador del Premio Turing 2018.",
    justification: "Lidera la investigación abierta de IA en Meta y empuja un enfoque alternativo a los LLM puros.",
    links: [
      { type: "website", url: "https://yann.lecun.com" },
      { type: "twitter", url: "https://x.com/ylecun" },
    ],
    sources: [
      { label: "Yann LeCun — sitio oficial", url: "https://yann.lecun.com" },
    ],
    lastVerified: "2026-05",
    sector: "industry",
  },
  {
    id: "cynthia-breazeal",
    name: "Cynthia Breazeal",
    birth: { city: CITIES.albuquerque, year: 1967 },
    nationality: ["Estadounidense"],
    current: {
      organization: "MIT Media Lab",
      role: "Profesora; Dean for Digital Learning",
      city: CITIES.cambridgeMa,
      startYear: 2006,
    },
    previous: [
      { organization: "MIT", role: "Doctorado en robótica", city: CITIES.cambridgeMa, startYear: 1995, endYear: 2000 },
      { organization: "Jibo Inc.", role: "Fundadora y CSO", city: CITIES.cambridgeMa, startYear: 2012, endYear: 2020 },
    ],
    contributions: "Fundadora de la robótica social. Creó el robot Kismet, referencia en interacción humano-robot expresiva.",
    justification: "Empuja la integración de IA y robótica en educación y vida cotidiana.",
    links: [
      { type: "scholar", url: "https://scholar.google.com/citations?user=RfxFlNQAAAAJ" },
    ],
    sources: [
      { label: "MIT Media Lab profile", url: "https://www.media.mit.edu/people/cynthiab/overview/" },
    ],
    lastVerified: "2026-05",
    sector: "academia",
  },
  {
    id: "anima-anandkumar",
    name: "Anima Anandkumar",
    birth: { city: CITIES.chennai },
    nationality: ["India", "Estadounidense"],
    current: {
      organization: "Caltech",
      role: "Bren Professor",
      city: CITIES.pasadena,
      startYear: 2023,
    },
    previous: [
      { organization: "Amazon AWS", role: "Principal Scientist (ML)", city: CITIES.paloAlto, startYear: 2016, endYear: 2020 },
      { organization: "NVIDIA Research", role: "Directora de ML Research", city: CITIES.paloAlto, startYear: 2020, endYear: 2023 },
    ],
    contributions: "Trabajo en métodos tensoriales y operadores neuronales para simulación científica (clima, fluidos, fármacos).",
    justification: "Referente de IA científica que tiende puentes entre la academia y la nube hyperscale.",
    links: [
      { type: "scholar", url: "https://scholar.google.com/citations?user=bEcLezcAAAAJ" },
      { type: "twitter", url: "https://x.com/AnimaAnandkumar" },
    ],
    sources: [
      { label: "Caltech profile", url: "https://www.eas.caltech.edu/people/anima" },
    ],
    lastVerified: "2026-05",
    sector: "academia",
  },
  {
    id: "sebastian-thrun",
    name: "Sebastian Thrun",
    birth: { city: CITIES.greiz, year: 1967 },
    nationality: ["Alemán", "Estadounidense"],
    current: {
      organization: "Udacity / Stanford",
      role: "Cofundador; Profesor adjunto",
      city: CITIES.paloAlto,
      startYear: 2011,
    },
    previous: [
      { organization: "Carnegie Mellon University", role: "Profesor", city: CITIES.pittsburgh, startYear: 1995, endYear: 2003 },
      { organization: "Stanford University", role: "Profesor titular", city: CITIES.stanford, startYear: 2003, endYear: 2013 },
      { organization: "Google X", role: "VP y Google Fellow", city: CITIES.mountainView, startYear: 2011, endYear: 2014 },
    ],
    contributions: "Ganó el DARPA Grand Challenge 2005 con Stanley. Cofundó Google X y Udacity; empujó la conducción autónoma a la corriente principal.",
    justification: "Conecta investigación, producto y educación masiva en IA.",
    links: [
      { type: "twitter", url: "https://x.com/SebastianThrun" },
    ],
    sources: [
      { label: "Stanford profile", url: "https://robotics.stanford.edu/~thrun/" },
    ],
    lastVerified: "2026-05",
    sector: "startup",
  },
  {
    id: "ion-stoica",
    name: "Ion Stoica",
    birth: { city: CITIES.bucharest, year: 1964 },
    nationality: ["Rumano", "Estadounidense"],
    current: {
      organization: "Databricks; UC Berkeley",
      role: "Executive Chairman; Profesor",
      city: CITIES.berkeley,
      startYear: 2013,
    },
    previous: [
      { organization: "Carnegie Mellon University", role: "Doctorado en redes", city: CITIES.pittsburgh, startYear: 1996, endYear: 2000 },
      { organization: "UC Berkeley", role: "Profesor (AMPLab, RISELab)", city: CITIES.berkeley, startYear: 2000, endYear: 2013 },
      { organization: "Conviva", role: "Cofundador", city: CITIES.sanFrancisco, startYear: 2006 },
    ],
    contributions: "Cofundó Databricks (sobre Apache Spark) y RISELab (Ray). Plataformas que sostienen una gran parte del entrenamiento y servicio de IA actual.",
    justification: "Infraestructura crítica para entrenar y desplegar IA a escala.",
    links: [
      { type: "scholar", url: "https://scholar.google.com/citations?user=Up-vg7IAAAAJ" },
    ],
    sources: [
      { label: "UC Berkeley profile", url: "https://people.eecs.berkeley.edu/~istoica/" },
    ],
    lastVerified: "2026-05",
    sector: "industry",
  },
];
