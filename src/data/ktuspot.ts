export const KTUSPOT_LINKS = {
  home: "https://www.ktuspot.in/",
  questionPapers: "https://www.ktuspot.in/",
  syllabus: "https://www.ktuspot.in/",
  activityPoints2024: "https://www.ktuspot.in/activity-points/2024",
  activityPoints2019: "https://www.ktuspot.in/activity-points/2019",
  activityCircular2024:
    "https://www.ktuspot.in/documents/KTU-Activity-Points-2024-Scheme.pdf",
  about: "https://www.ktuspot.in/about-us",
  contact: "https://www.ktuspot.in/contact",
  contactEmail: "mailto:support.ktuspot@gmail.com",
  privacyPolicy: "https://www.ktuspot.in/privacy-policy",
  terms: "https://www.ktuspot.in/terms-and-conditions",
  instagram: "https://www.instagram.com/ktuspot.in/",
  whatsapp: "https://chat.whatsapp.com/EK6lrIIOfJDDUqjbbFtPDn",
  linkedin: "https://www.linkedin.com/company/ktuspot",
} as const;

export interface ToolMenuItem {
  id: string;
  index: string;
  label: string;
  description: string;
  href: string;
  status: "Live" | "Coming Soon";
  external?: boolean;
}

export const TOOLS_NAV_ITEMS: ToolMenuItem[] = [
  {
    id: "question-papers",
    index: "01",
    label: "Question Papers",
    description: "2019 & 2024 scheme papers, ZIP or Merged PDF",
    href: KTUSPOT_LINKS.questionPapers,
    status: "Live",
    external: true,
  },
  {
    id: "syllabus",
    index: "02",
    label: "Syllabus",
    description: "Inline official syllabus preview & PDF download",
    href: KTUSPOT_LINKS.syllabus,
    status: "Live",
    external: true,
  },
  {
    id: "activity-points",
    index: "03",
    label: "Activity Points",
    description: "2024 & 2019 scheme rules, groups & circular",
    href: KTUSPOT_LINKS.activityPoints2024,
    status: "Live",
    external: true,
  },
  {
    id: "notes",
    index: "04",
    label: "Notes",
    description: "Study Resources — Coming Soon on KTUSPOT",
    href: KTUSPOT_LINKS.about,
    status: "Coming Soon",
    external: true,
  },
  {
    id: "other-resources",
    index: "05",
    label: "Other Resources",
    description: "Class Scheduler (Coming Soon), Circulars & Tools",
    href: KTUSPOT_LINKS.home,
    status: "Live",
    external: true,
  },
];

export interface SampleCourse {
  code: string;
  title: string;
  scheme: "2019" | "2024";
  semester: "S1" | "S2" | "S3" | "S4" | "S5" | "S6" | "S7" | "S8";
  branch: string;
  departmentTag: string;
  papers: {
    id: string;
    label: string;
    session: string;
  }[];
  syllabusModules: string[];
  credits: number;
}

export const SAMPLE_COURSES: SampleCourse[] = [
  {
    code: "CST301",
    title: "FORMAL LANGUAGES AND AUTOMATA THEORY",
    scheme: "2019",
    semester: "S5",
    branch: "Computer Science & Engineering",
    departmentTag: "10 departments · 2019 · S5 · Core",
    credits: 4,
    papers: [
      { id: "cst301-nov24", label: "CST301 FORMAL LANGUAGES AND AUTOMATA THEORY, NOVEMBER 2024", session: "NOV 2024" },
      { id: "cst301-jun24", label: "CST301 FORMAL LANGUAGE AND AUTOMATA THEORY, JUNE 2024", session: "JUN 2024" },
      { id: "cst301-dec23", label: "CST301 FORMAL LANGUAGES AND AUTOMATA THEORY, DECEMBER 2023", session: "DEC 2023" },
      { id: "cst301-dec22", label: "CST301 FORMAL LANGUAGES AND AUTOMATA THEORY, DECEMBER 2022", session: "DEC 2022" },
      { id: "cst301-dec21", label: "CST301 FORMAL LANGUAGES AND AUTOMATA THEORY, DECEMBER 2021", session: "DEC 2021" },
    ],
    syllabusModules: [
      "Module 1: Introduction to Formal Proof & Finite Automata (DFA, NFA, Epsilon-NFA)",
      "Module 2: Regular Expressions, Pumping Lemma & Myhill-Nerode Theorem",
      "Module 3: Context-Free Grammars, Chomsky & Greibach Normal Forms",
      "Module 4: Pushdown Automata & Equivalence with Context-Free Languages",
      "Module 5: Turing Machines, Decidability & Undecidability",
    ],
  },
  {
    code: "CST201",
    title: "DATA STRUCTURES",
    scheme: "2019",
    semester: "S3",
    branch: "Computer Science & Engineering",
    departmentTag: "CSE & Allied · 2019 · S3 · Core",
    credits: 4,
    papers: [
      { id: "cst201-dec23", label: "CST201 DATA STRUCTURES, DECEMBER 2023", session: "DEC 2023" },
      { id: "cst201-dec22", label: "CST201 DATA STRUCTURES, DECEMBER 2022", session: "DEC 2022" },
      { id: "cst201-dec21", label: "CST201 DATA STRUCTURES, DECEMBER 2021", session: "DEC 2021" },
      { id: "cst201-dec20", label: "CST201 DATA STRUCTURES, DECEMBER 2020", session: "DEC 2020" },
    ],
    syllabusModules: [
      "Module 1: Basic Concepts of Data Structures & Asymptotic Complexity",
      "Module 2: Arrays, Searching, Polynomial Representation & Sparse Matrices",
      "Module 3: Stacks, Queues, Linked Lists & Memory Allocation",
      "Module 4: Trees, Binary Search Trees & Graph Traversals (BFS / DFS)",
      "Module 5: Sorting Algorithms & Hashing Techniques",
    ],
  },
  {
    code: "MCN401",
    title: "INDUSTRIAL SAFETY ENGINEERING",
    scheme: "2019",
    semester: "S7",
    branch: "All Engineering Branches",
    departmentTag: "Common Course · 2019 · S7 · Mandatory",
    credits: 0,
    papers: [
      { id: "mcn401-nov24", label: "MCN401 INDUSTRIAL SAFETY ENGINEERING, NOVEMBER 2024", session: "NOV 2024" },
      { id: "mcn401-nov23", label: "MCN401 INDUSTRIAL SAFETY ENGINEERING, NOVEMBER 2023", session: "NOV 2023" },
      { id: "mcn401-dec22", label: "MCN401 INDUSTRIAL SAFETY ENGINEERING, DECEMBER 2022", session: "DEC 2022" },
    ],
    syllabusModules: [
      "Module 1: Need for Safety, Accident Causation & Safety Organization",
      "Module 2: Personal Protective Equipment & Workplace Hazard Control",
      "Module 3: Work Permit Systems & Ergonomics",
      "Module 4: Hazard Identification & Risk Assessment (HAZOP, FMEA)",
      "Module 5: Industrial Hygiene, Fire Safety & Statutory Acts",
    ],
  },
  {
    code: "MAT101",
    title: "LINEAR ALGEBRA AND CALCULUS",
    scheme: "2019",
    semester: "S1",
    branch: "First Year / Common",
    departmentTag: "All Branches · 2019 · S1 · Basic Science",
    credits: 4,
    papers: [
      { id: "mat101-jan24", label: "MAT101 LINEAR ALGEBRA AND CALCULUS, JANUARY 2024", session: "JAN 2024" },
      { id: "mat101-jan23", label: "MAT101 LINEAR ALGEBRA AND CALCULUS, JANUARY 2023", session: "JAN 2023" },
      { id: "mat101-nov21", label: "MAT101 LINEAR ALGEBRA AND CALCULUS, NOVEMBER 2021", session: "NOV 2021" },
    ],
    syllabusModules: [
      "Module 1: Linear Algebra — Systems of Equations, Rank, Eigenvalues & Eigenvectors",
      "Module 2: Multivariable Calculus — Differentiation & Maxima/Minima",
      "Module 3: Sequences and Series — Convergence Tests & Power Series",
      "Module 4: Multivariable Calculus — Double & Triple Integration",
      "Module 5: Series Representation & Fourier Series",
    ],
  },
  {
    code: "GYEST104",
    title: "INTRODUCTION TO ELECTRICAL & ELECTRONICS ENGINEERING",
    scheme: "2024",
    semester: "S1",
    branch: "First Year / Common",
    departmentTag: "2024 Scheme · S1 · Engineering Science",
    credits: 4,
    papers: [
      { id: "gyest104-dec24", label: "GYEST104 INTRO TO ELECTRICAL & ELECTRONICS, DEC 2024", session: "DEC 2024" },
      { id: "gyest104-model", label: "GYEST104 OFFICIAL MODEL QUESTION PAPER (2024 SCHEME)", session: "MODEL" },
    ],
    syllabusModules: [
      "Module 1: DC & AC Circuits Fundamentals and Network Theorems",
      "Module 2: Magnetic Circuits, Single-Phase Transformers & Machines",
      "Module 3: Semiconductor Diodes, Rectifiers & Bipolar Junction Transistors",
      "Module 4: Operational Amplifiers & Digital Logic Foundations",
    ],
  },
  {
    code: "PCCST302",
    title: "THEORY OF COMPUTATION",
    scheme: "2024",
    semester: "S3",
    branch: "Computer Science & Engineering",
    departmentTag: "CSE · 2024 Scheme · S3 · Program Core",
    credits: 4,
    papers: [
      { id: "pccst302-model", label: "PCCST302 THEORY OF COMPUTATION, MODEL PAPER (2024 SCHEME)", session: "MODEL" },
      { id: "pccst302-dec25", label: "PCCST302 THEORY OF COMPUTATION, SEMESTER EXAM", session: "DEC 2025" },
    ],
    syllabusModules: [
      "Module 1: Finite Automata, Regular Languages & Closure Properties",
      "Module 2: Context-Free Grammars, Derivation Trees & Normal Forms",
      "Module 3: Pushdown Automata & Deterministic CFLs",
      "Module 4: Turing Machines, Halting Problem & Complexity Classes",
    ],
  },
];

export const ACTIVITY_CATEGORIES_2024 = [
  { name: "Sports & Games", group: "Group I" },
  { name: "Community Service", group: "Group I" },
  { name: "Technical Activities", group: "Groups II · III" },
  { name: "Leadership & Management", group: "Group II" },
  { name: "Internships & Industrial Exposure", group: "Groups II · III" },
  { name: "Innovation & Entrepreneurship", group: "Group III" },
  { name: "Research & Publications", group: "Group III" },
];
