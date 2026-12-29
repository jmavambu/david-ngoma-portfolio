export const LINKEDIN_URL =
  "https://www.linkedin.com/in/david-ngoma-70b09117b";

export const CERT_URL =
  "https://www.linkedin.com/learning/certificates/0a554d958c1eda76e2acc345899a8615aaeff8bafd81242e6c895a6ea90b7c76";

export const navItems = [
  { id: "about", label: "About", index: "01" },
  { id: "expertise", label: "Expertise", index: "02" },
  { id: "work", label: "Work", index: "03" },
  { id: "experience", label: "Experience", index: "04" },
  { id: "contact", label: "Contact", index: "05" },
] as const;

export const tickerItems = [
  "Aerospace & Defense",
  "Manufacturing Engineering",
  "CAD & GD&T",
  "Design for Manufacturing",
  "Metrology & Quality",
  "Continuous Improvement",
  "Product Development",
  "Configuration & Change Control",
];

export type Capability = {
  id: string;
  index: string;
  nav: string;
  title: string;
  description: string;
  items: string[];
};

export const capabilities: Capability[] = [
  {
    id: "design",
    index: "01",
    nav: "Design",
    title: "Design & Model",
    description:
      "Turn requirements into clear geometry, drawings, and documentation that teams can build and inspect against.",
    items: [
      "CAD & 3D modeling",
      "Engineering drawings",
      "GD&T",
      "Technical documentation",
    ],
  },
  {
    id: "validate",
    index: "02",
    nav: "Validate",
    title: "Validate & Refine",
    description:
      "Test assumptions early, find the cause when something fails, and close the loop with practical corrective actions.",
    items: [
      "Prototype support",
      "Product validation",
      "Root-cause investigation",
      "Corrective actions",
    ],
  },
  {
    id: "manufacture",
    index: "03",
    nav: "Manufacture",
    title: "Manufacture & Improve",
    description:
      "Make designs easier to build, measure what matters, and improve the process with evidence from the floor.",
    items: [
      "Design for Manufacturing",
      "Production drawings",
      "Metrology & quality control",
      "Continuous improvement",
    ],
  },
  {
    id: "release",
    index: "04",
    nav: "Release",
    title: "Release & Control",
    description:
      "Keep product data and changes under control, with the right people aligned from concept to production.",
    items: [
      "ECR / ECO / DCO",
      "Configuration management",
      "PLM",
      "Cross-functional coordination",
    ],
  },
];

export const toolkit = [
  "CAD & 3D modeling",
  "GD&T",
  "DFM",
  "ECR / ECO / DCO",
  "PLM",
  "Metrology",
  "Quality control",
  "Root-cause analysis",
  "Process documentation",
  "Production drawings",
  "Configuration management",
  "Cross-functional teams",
];

export type Project = {
  index: string;
  title: string;
  type: string;
  image: string;
  alt: string;
  description: string;
  specs: { label: string; value: string }[];
  tags: string[];
};

export const projects: Project[] = [
  {
    index: "01",
    title: "Composite Wing-Box",
    type: "Aerospace Structures · Academic Project",
    image: "/images/wing-box.webp",
    alt: "Concept render of a large composite aircraft wing-box structure on tooling inside a manufacturing lab",
    description:
      "Collaborated on the design and construction of a wing-box using advanced composite materials. As a key member of the lower skin team, I helped carry the build from design intent to a precision assembly.",
    specs: [
      { label: "Role", value: "Lower skin team member" },
      { label: "Materials", value: "Advanced composites" },
      { label: "Focus", value: "Precision & performance" },
    ],
    tags: ["Design & build", "Composite materials", "Team delivery"],
  },
  {
    index: "02",
    title: "Sustainable Welding Table",
    type: "Manufacturing Capstone · Parker Hannifin",
    image: "/images/welding-table.webp",
    alt: "Concept render of a heavy-duty steel welding table with clamps and saddle-leg supports in a fabrication shop",
    description:
      "Designed and researched a sustainable welding table for saddle legs used in vessels. The capstone brought durability, functionality, and real-world fabrication needs into one practical design brief.",
    specs: [
      { label: "Partner", value: "Parker Hannifin" },
      { label: "Application", value: "Vessel saddle legs" },
      { label: "Focus", value: "Durability & functionality" },
    ],
    tags: ["Sustainable design", "Research", "Fabrication"],
  },
];

export type Experience = {
  period: string;
  start: string;
  end: string;
  role: string;
  company: string;
  location: string;
  current?: boolean;
  summary: string;
  bullets: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    period: "Jun 2026 — Present",
    start: "Jun 2026",
    end: "Present",
    role: "Development Engineer",
    company: "Moog Avionics",
    location: "Mineral Wells, Texas",
    current: true,
    summary:
      "Support the development, design, testing, and continuous improvement of aerospace and defense products within the Military Aircraft Group.",
    bullets: [
      "Create and maintain 3D models, engineering drawings, and technical documentation using CAD tools to industry and company standards.",
      "Apply Design for Manufacturing, GD&T, and engineering best practices to improve performance, manufacturability, and reliability.",
      "Support prototype development, product validation, root-cause investigations, and engineering change through ECRs, ECOs, DCOs, and PLM.",
    ],
    tags: [
      "Military Aircraft Group",
      "CAD",
      "DFM",
      "GD&T",
      "PLM",
      "Change control",
    ],
  },
  {
    period: "May 2024 — Jun 2026",
    start: "May 2024",
    end: "Jun 2026",
    role: "Manufacturing Engineer",
    company: "Fresnel Technologies",
    location: "Fort Worth, Texas",
    summary:
      "Supported production and R&D through metrology, clear process documentation, and continuous improvement across cross-functional teams.",
    bullets: [
      "Produced and maintained production drawings and manufacturing process documentation.",
      "Worked in quality control and metrology, and contributed to continuous improvement.",
      "Collaborated with cross-functional teams and supported R&D work.",
    ],
    tags: [
      "Production drawings",
      "Metrology",
      "Quality control",
      "R&D support",
      "Continuous improvement",
    ],
  },
  {
    period: "May 2023 — Jan 2024",
    start: "May 2023",
    end: "Jan 2024",
    role: "Production",
    company: "FedEx Supply Chain",
    location: "Fort Worth, Texas",
    summary:
      "Monitored production, ran reports, and recorded orders while supporting safe, organized warehouse operations.",
    bullets: [
      "Monitored production flow and ran operational reports.",
      "Recorded orders in computer systems and supported inventory accuracy.",
      "Performed maintenance tasks, moved goods, and helped keep a clean, safe work environment.",
    ],
    tags: ["Production monitoring", "Reporting", "Inventory"],
  },
  {
    period: "Aug 2018 — Feb 2019",
    start: "Aug 2018",
    end: "Feb 2019",
    role: "Material Handler",
    company: "XPO Logistics, Inc.",
    location: "Dallas–Fort Worth, Texas",
    summary:
      "Handled inbound calls, documentation, and shipment verification before goods moved out the door.",
    bullets: [
      "Managed inbound calls and supporting documentation.",
      "Verified shipments and stock, including labeling and scanning before shipment.",
    ],
    tags: ["Documentation", "Stock verification", "Shipping"],
  },
  {
    period: "Dec 2016 — Mar 2018",
    start: "Dec 2016",
    end: "Mar 2018",
    role: "Material Handler",
    company: "GENCO, A FedEx Company",
    location: "Dallas–Fort Worth, Texas",
    summary:
      "Assembled, sorted, repaired, packed, and pulled orders in a fast-paced distribution environment.",
    bullets: [
      "Assembled and sorted devices, and performed basic repairs.",
      "Packed and pulled orders while supporting inventory accuracy.",
    ],
    tags: ["Assembly", "Repair", "Packing & inventory"],
  },
];

export type EducationItem = {
  kind: string;
  title: string;
  school: string;
  period: string;
  detail?: string;
  link?: string;
};

export const education: EducationItem[] = [
  {
    kind: "Degree",
    title: "B.S. Manufacturing Engineering Technology",
    school: "Tarleton State University",
    period: "2022 — 2024",
  },
  {
    kind: "Degree",
    title: "Associate of Science",
    school: "Tarrant County College",
    period: "2018 — 2021",
  },
  {
    kind: "Certification",
    title: "Project Management Foundations: Quality",
    school: "LinkedIn Learning",
    period: "Dec 2023",
    link: CERT_URL,
  },
  {
    kind: "Languages",
    title: "English & French",
    school: "French — native or bilingual proficiency",
    period: "Bilingual",
  },
];
