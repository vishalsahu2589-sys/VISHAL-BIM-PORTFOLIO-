export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectPhase {
  code: string;
  title: string;
  stage: string;
  deliverable: string;
  summary: string;
}

export interface StructuralProject {
  slug: string;
  name: string;
  category: 'Steel Detailing' | 'Scan to BIM' | 'Revit BIM' | 'CAD & PDF to BIM';
  tag: string;
  typology: string;
  location: string;
  year: string;
  client: string;
  role: string;
  standard: string;
  software: string[];
  note: string;
  image: string;
  gallery: Array<{ src: string; caption: string; alt: string }>;
  tinted: boolean;
  isDefault?: boolean;
  summary: string;
  challenge: string;
  solution: string;
  bimOutcome: string;
  specs: ProjectSpec[];
  metrics: Array<{ label: string; value: string; unit: string }>;
  phases: ProjectPhase[];
}

export interface TimelinePhase {
  id: string;
  step: string;
  label: string;
  tag: string;
  heading: string;
  body: string;
  deliverables: string;
  src: string;
  alt: string;
}

export interface MaterialSystem {
  id: string;
  name: string;
  family: 'Steel & Connections' | 'BIM Modeling' | 'Reality Capture' | '2D & Drawings';
  software: string;
  focus: string;
  standard: string;
  summary: string;
  applications: string[];
  image: string;
  alt: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  period: string;
  institution: string;
}

export interface InquiryPayload {
  name: string;
  email: string;
  company?: string;
  typology: string;
  lodTarget: string;
  timeline?: string;
  area?: string;
  brief: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export const ASSETS = {
  diagridAtrium: './src/assets/images/bim_steel_diagrid_atrium_1798182940230.jpg',
  digitalTwin: './src/assets/images/bim_digital_twin_wireframe_1798182941645.jpg',
  massTimber: './src/assets/images/bim_mass_timber_hybrid_1798182942227.jpg',
  concreteCore: './src/assets/images/bim_highrise_concrete_core_1798182943614.jpg',
  trussBridge: './src/assets/images/bim_truss_pedestrian_bridge_1798182942832.jpg',
  steelNode: './src/assets/images/bim_steel_node_detail_1798182944881.jpg',
} as const;

export const STUDIO = {
  name: 'Vishal Sahu',
  shortMark: 'SAHU',
  principal: 'Vishal Sahu',
  role: 'Civil Engineer · BIM & Steel Detailing',
  city: 'Dwarka, Delhi, India',
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'IST',
  email: 'vishal.sahu0411@gmail.com',
  phone: '+91 8384060644',
  phoneHref: 'tel:+918384060644',
  resumeUrl: '/assets/aistudio/Vishal_Sahu_Resume_8743750e.pdf',
  licenses: 'B.Tech Civil Engineering · Diploma Civil',
  summary:
    'Civil Engineer with experience in structural steel detailing and BIM. Currently working as a BIM Intern using Autodesk Revit (Architecture & Structure), AutoCAD, and ReCap, and skilled in Tekla Structures shop drawings, BIM coordination, and accurate technical documentation.',
} as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'BIM Intern',
    company: 'Unique Civil',
    period: 'August 2026 – Present',
    location: 'Pune, Maharashtra, India',
    bullets: [
      'Develop architectural models in Revit Architecture, including walls, floors, roofs, doors, and windows.',
      'Model structural elements such as foundations, columns, beams, and slabs in Revit Structure.',
      'Prepare and revise 2D drawings in AutoCAD, including plans, sections, and details.',
      'Scan to BIM: process point cloud data in Autodesk ReCap and use it to build as-built Revit models.',
      'CAD to BIM: convert 2D AutoCAD drawings into 3D Revit models.',
      'PDF to BIM: create Revit models from PDF drawings.',
    ],
  },
  {
    role: 'Steel Detailer (Tekla)',
    company: 'Structures Online',
    period: 'December 2024 – July 2026',
    location: 'Noida Sector 62, Uttar Pradesh, India',
    bullets: [
      'Engineered fabrication-ready structural steel shop drawings, assembly drawings, part drawings, and erection plans in Tekla Structures complying with AISC, AWS, Indian, and Eurocodes.',
      'Partnered with US-based steel fabricators—including Myrex Industries, Able Steel Fabricators, and Cutting Edge Steel—to deliver accurate drawing packages under tight fabrication schedules.',
      'Key Project — Warren Ranch High School: Detailed complex structural steel packages ensuring full compliance with US educational building codes and AISC standards.',
      'Performed clash detection and multidisciplinary BIM coordination across architectural, structural, and MEP inputs to eliminate fabrication rework and on-site delays.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Civil Engineering',
    period: '2021 – 2024',
    institution: 'Ganga Institute of Technology & Management, Maharshi Dayanand University, Rohtak',
  },
  {
    degree: 'Diploma in Civil Engineering',
    period: '2018 – 2021',
    institution: 'Pusa Institute of Technology',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'BIM & Design Software',
    items: [
      'Autodesk Revit (Architecture)',
      'Autodesk Revit (Structure)',
      'Tekla Structures',
      'Tekla Structural Designer',
      'AutoCAD',
      'Autodesk ReCap',
      'Enscape',
    ],
  },
  {
    title: 'Specializations',
    items: [
      'Steel Detailing',
      'Shop, Assembly & Part Drawings',
      'Clash Detection & BIM Coordination',
      'RCC Rebar Detailing',
      'Parametric Revit Families',
      'Scan to BIM',
      'CAD to BIM',
      'PDF to BIM',
      'Field BIM',
    ],
  },
  {
    title: 'Codes & Competencies',
    items: [
      'AISC & AWS Standards',
      'Indian Standards & Eurocodes',
      'US Educational Building Codes',
      'Technical Documentation',
      'Cross-functional Collaboration',
      'Analytical Problem-Solving',
    ],
  },
];

export const VALUES = [
  {
    lead: 'Fabrication-Ready Steel Detailing.',
    body: 'Shop, assembly, part drawings, and erection plans built in Tekla Structures for US fabricators—complying with AISC, AWS, Indian, and Eurocodes.',
  },
  {
    lead: 'Clash Detection & Coordination.',
    body: 'Multidisciplinary BIM coordination across architectural, structural, and MEP models to eliminate fabrication rework and on-site delays.',
  },
  {
    lead: 'Complete Revit & RCC Detailing.',
    body: 'End-to-end architectural and structural Revit models, parametric families, full RCC rebar detailing, construction sheets, and Enscape walkthroughs.',
  },
  {
    lead: 'Scan, CAD & PDF to BIM.',
    body: 'Converting Autodesk ReCap point clouds, 2D AutoCAD drawings, and PDF sets into clean, structured as-built Revit models and revised documentation.',
  },
];

export const HIGHLIGHTS_STRIP = [
  {
    src: ASSETS.steelNode,
    title: 'Tekla Structures Steel Detailing: US Fabricator Packages to AISC, AWS, Indian & Eurocodes',
    alt: 'Close-up structural steel bolted connection representing precision steel detailing',
  },
  {
    src: ASSETS.digitalTwin,
    title: 'Clash Detection & Coordination: Arch, Struct & MEP Aligned Before Fabrication Starts',
    alt: 'Isometric 3D BIM frame showing coordinated structural members and MEP systems',
  },
  {
    src: ASSETS.diagridAtrium,
    title: 'Revit Arch, RCC Rebar & Scan to BIM: Complete Models, Construction Sheets & Enscape Views',
    alt: 'Exposed structural steel roof geometry illustrating accurate as-built BIM modeling',
  },
];

export const TIMELINE_PHASES: TimelinePhase[] = [
  {
    id: 'source-intake',
    step: '01',
    label: 'Step 01',
    tag: 'ReCap / CAD / PDF',
    heading: 'Source Data & Reference Review',
    body: 'Every project begins by organizing client specifications, 2D AutoCAD plans, PDF drawing sets, or Autodesk ReCap point cloud scans before authoring begins.',
    deliverables: 'Reference set review, grid verification, project coordinate setup',
    src: ASSETS.diagridAtrium,
    alt: 'Wide-angle view of exposed structural steel framing and architectural grid',
  },
  {
    id: 'revit-arch',
    step: '02',
    label: 'Step 02',
    tag: 'Revit Architecture',
    heading: 'Architectural BIM Modeling',
    body: 'Developing clean architectural models in Autodesk Revit Architecture—including walls, floors, roofs, doors, and windows—aligned to project levels and grids.',
    deliverables: 'Revit Architecture model, wall/floor/roof assemblies, openings',
    src: ASSETS.massTimber,
    alt: 'Architectural interior with clearly defined structural bays and openings',
  },
  {
    id: 'revit-struct',
    step: '03',
    label: 'Step 03',
    tag: 'Revit Structure',
    heading: 'Structural Element Modeling',
    body: 'Modeling primary structural elements in Revit Structure including foundations, columns, beams, and slabs with accurate member alignment and connectivity.',
    deliverables: 'Revit Structure framing model, foundation & slab schedules',
    src: ASSETS.concreteCore,
    alt: 'Concrete structural core intersecting diagonal steel framing elements',
  },
  {
    id: 'bim-coord',
    step: '04',
    label: 'Step 04',
    tag: 'Arch / Struct / MEP',
    heading: 'Multi-Discipline Coordination',
    body: 'Executing BIM coordination workflows to align architectural, structural, and MEP disciplines, collaborating with engineering teams to resolve design conflicts early.',
    deliverables: 'Conflict resolution updates, coordinated multi-discipline model',
    src: ASSETS.digitalTwin,
    alt: '3D BIM model showing architectural, structural, and MEP coordination',
  },
  {
    id: 'tekla-steel',
    step: '05',
    label: 'Step 05',
    tag: 'Tekla Structures',
    heading: 'Steel Detailing & Shop Drawings',
    body: 'Producing precise structural steel shop drawings, connection details, and erection plans in Tekla Structures following AISC, AWS, and client specifications.',
    deliverables: 'Assembly & single-part shop drawings, erection plans, bolt/material lists',
    src: ASSETS.steelNode,
    alt: 'Precision bolted structural steel node connection detail',
  },
  {
    id: 'autocad-docs',
    step: '06',
    label: 'Step 06',
    tag: 'AutoCAD / QA',
    heading: '2D Documentation & Final Delivery',
    body: 'Preparing and revising 2D drawings in AutoCAD—plans, sections, and details—and auditing final deliverables for clean, construction-ready technical documentation.',
    deliverables: 'Issued AutoCAD drawing sets, plans, sections, details, QA check',
    src: ASSETS.trussBridge,
    alt: 'Completed structural steel truss bridge representing accurate erection delivery',
  },
];

export const PROJECTS: StructuralProject[] = [
  {
    slug: 'warren-ranch-high-school',
    name: 'Warren Ranch High School',
    category: 'Steel Detailing',
    tag: 'Tekla Structures · US Educational Code',
    typology: 'STEEL DETAILING',
    location: 'US · NOIDA',
    year: '2024–2026',
    client: 'Structures Online · US Fabricator Delivery',
    role: 'Steel Detailer (Tekla)',
    standard: 'AISC, AWS & US Educational Codes',
    software: ['Tekla Structures', 'AutoCAD', 'BIM Coordination'],
    note: 'Key Steel<br>Project',
    image: ASSETS.diagridAtrium,
    gallery: [
      { src: ASSETS.diagridAtrium, caption: 'Representative long-span educational facility structural steel framing package.', alt: 'Long-span exposed structural steel atrium roof' },
      { src: ASSETS.steelNode, caption: 'Complex structural steel connections detailed in compliance with AISC and AWS standards.', alt: 'Macro bolted structural steel connection' },
      { src: ASSETS.digitalTwin, caption: 'Clash detection across architectural, structural, and MEP inputs prior to fabrication release.', alt: 'Isometric 3D BIM structural frame model' },
    ],
    tinted: true,
    isDefault: true,
    summary: 'Detailed complex structural steel packages in Tekla Structures ensuring full compliance with US educational building codes, AISC standards, and tight fabrication schedules.',
    challenge: 'Coordinate complex educational-campus steel geometry and strict US building-code compliance without triggering fabrication rework or erection delays.',
    solution: 'Engineered 3D Tekla Structures models and fabrication-ready shop, assembly, part drawings, and erection plans—backed by multidisciplinary clash detection across Arch, Struct, and MEP inputs.',
    bimOutcome: 'Delivered fully coordinated, fabrication-ready steel drawing packages meeting US educational codes and AISC requirements on schedule.',
    specs: [
      { label: 'Key Project', value: 'Warren Ranch High School' },
      { label: 'Role & Studio', value: 'Steel Detailer (Tekla) · Structures Online' },
      { label: 'Codes', value: 'AISC, AWS & US Educational Codes' },
      { label: 'Deliverables', value: 'Shop, Assembly, Part & Erection Drawings' },
    ],
    metrics: [
      { label: 'Tool', value: 'Tekla', unit: 'Structures' },
      { label: 'Standards', value: 'AISC', unit: '+ AWS' },
      { label: 'Checks', value: 'Clash', unit: 'Free BIM' },
      { label: 'Scope', value: 'Full', unit: 'Steel Pkg' },
    ],
    phases: [
      { code: '01', title: 'Structural Modeling', stage: 'Tekla 3D', deliverable: '3D steel framing model', summary: 'Modeled complex school framing members, braces, and code-compliant steel connections.' },
      { code: '02', title: 'Clash Detection', stage: 'Coordination', deliverable: 'Resolved Arch/Struct/MEP issues', summary: 'Cross-checked architectural, structural, and MEP inputs to eliminate fabrication rework.' },
      { code: '03', title: 'Shop Package Issue', stage: 'Fabrication', deliverable: 'Shop, assembly & part drawings', summary: 'Issued checked erection plans and fabrication drawings under tight delivery schedules.' },
    ],
  },
  {
    slug: 'two-storey-residential-villa',
    name: '2-Storey Residential Villa',
    category: 'Revit BIM',
    tag: 'Arch, Struct, RCC Rebar & Enscape',
    typology: 'RESIDENTIAL BIM',
    location: 'REVIT END-TO-END',
    year: '2025–2026',
    client: 'Key BIM Project',
    role: 'BIM Modeler',
    standard: 'Revit + RCC Rebar Detailing',
    software: ['Autodesk Revit (Arch & Struct)', 'Enscape', 'AutoCAD'],
    note: 'Full RCC &<br>Enscape',
    image: ASSETS.massTimber,
    gallery: [
      { src: ASSETS.massTimber, caption: 'Representative residential interior visualization aligned with parametric Revit Architecture modeling.', alt: 'Architectural residential interior with daylight openings' },
      { src: ASSETS.concreteCore, caption: 'Structured RCC framing covering columns, beams, foundations, slabs, and stairs.', alt: 'Reinforced concrete structural elements' },
      { src: ASSETS.digitalTwin, caption: 'Coordinated architectural and structural model prepared for construction sheets and Enscape walkthroughs.', alt: '3D BIM building coordination model' },
    ],
    tinted: true,
    summary: 'End-to-end architectural and structural Revit modelling featuring custom parametric families, full RCC rebar detailing (columns, beams, foundations, slabs, stairs), construction sheets, and Enscape walkthroughs.',
    challenge: 'Deliver a single coordinated residential BIM model spanning architectural design, custom parametric families, complete structural RCC reinforcement, and presentation visuals.',
    solution: 'Built linked Revit Architecture and Structure models with custom parametric families, detailed RCC rebar across every structural element, organized construction sheet sets, and real-time Enscape walkthroughs.',
    bimOutcome: 'Produced construction-ready drawing documentation, complete rebar detailing, and client-ready Enscape walkthrough visuals from one unified BIM model.',
    specs: [
      { label: 'Scope', value: 'End-to-End Arch & Struct Revit BIM' },
      { label: 'RCC Rebar', value: 'Columns, Beams, Foundations, Slabs, Stairs' },
      { label: 'Families', value: 'Custom Parametric Revit Families' },
      { label: 'Outputs', value: 'Construction Sheets & Enscape Walkthroughs' },
    ],
    metrics: [
      { label: 'Tools', value: 'Revit', unit: '+ Enscape' },
      { label: 'RCC Scope', value: '5', unit: 'element types' },
      { label: 'Families', value: 'Custom', unit: 'Parametric' },
      { label: 'Docs', value: 'Full', unit: 'Sheet Set' },
    ],
    phases: [
      { code: '01', title: 'Arch & Families', stage: 'Revit Arch', deliverable: 'Model & parametric families', summary: 'Modeled full 2-storey architecture with custom parametric doors, windows, and components.' },
      { code: '02', title: 'RCC Rebar Detailing', stage: 'Revit Struct', deliverable: 'Reinforced structural model', summary: 'Detailed complete RCC reinforcement for columns, beams, foundations, slabs, and stairs.' },
      { code: '03', title: 'Sheets & Walkthrough', stage: 'Presentation', deliverable: 'Sheets & Enscape renders', summary: 'Assembled construction documentation sheets and immersive Enscape walkthrough visuals.' },
    ],
  },
  {
    slug: 'g5-residential-apartment',
    name: 'G+5 Residential Apartment',
    category: 'Revit BIM',
    tag: 'Revit Arch · Construction Sheets',
    typology: 'MULTI-STOREY BIM',
    location: 'REVIT ARCHITECTURE',
    year: '2025–2026',
    client: 'Key BIM Project',
    role: 'BIM Modeler',
    standard: 'Organized Multi-Level BIM',
    software: ['Autodesk Revit (Architecture)', 'AutoCAD'],
    note: '',
    image: ASSETS.concreteCore,
    gallery: [
      { src: ASSETS.concreteCore, caption: 'Representative multi-storey residential framing and vertical circulation coordination.', alt: 'Multi-storey concrete core and structural frame' },
      { src: ASSETS.massTimber, caption: 'Organized floor layouts and architectural enclosure across all six levels.', alt: 'Architectural bay and daylight layout' },
      { src: ASSETS.digitalTwin, caption: 'Structured Revit browser hierarchy enabling clean sheet sets and fast revisions.', alt: 'Isometric 3D BIM model hierarchy' },
    ],
    tinted: true,
    summary: 'Architectural BIM model for a G+5 residential apartment building covering floor layouts, clean model organization, and complete construction drawing documentation in Revit.',
    challenge: 'Keep repeating multi-storey apartment layouts, views, tags, and drawing sheets cleanly organized without inconsistent annotations across levels.',
    solution: 'Established disciplined Revit level hierarchies, view templates, naming conventions, and coordinated floor layouts feeding directly into complete construction drawing sets.',
    bimOutcome: 'Delivered a structured, easy-to-navigate G+5 architectural BIM model with fully coordinated construction documentation sheets.',
    specs: [
      { label: 'Building Type', value: 'G+5 Residential Apartment' },
      { label: 'Primary Tool', value: 'Autodesk Revit (Architecture)' },
      { label: 'Key Focus', value: 'Floor Layouts & Model Organization' },
      { label: 'Deliverables', value: 'Complete Construction Drawing Documentation' },
    ],
    metrics: [
      { label: 'Height', value: 'G+5', unit: 'Levels' },
      { label: 'Authoring', value: 'Revit', unit: 'Arch' },
      { label: 'Hierarchy', value: 'Clean', unit: 'Organized' },
      { label: 'Docs', value: 'CD', unit: 'Sheet Set' },
    ],
    phases: [
      { code: '01', title: 'Model Structure', stage: 'Setup', deliverable: 'Levels, grids & templates', summary: 'Built structured Revit project templates and locked floor-to-floor levels for G+5.' },
      { code: '02', title: 'Floor Layouts', stage: 'Modeling', deliverable: 'All residential levels modeled', summary: 'Modeled walls, partitions, cores, roofs, doors, windows, and repeating apartment units.' },
      { code: '03', title: 'Sheet Documentation', stage: 'Revit CD', deliverable: 'Construction drawing package', summary: 'Compiled complete plans, elevations, sections, and annotated drawing sheets.' },
    ],
  },
  {
    slug: 'industrial-steel-warehouse-canopies',
    name: 'Industrial Steel Warehouse & Canopies',
    category: 'Steel Detailing',
    tag: 'Structural BIM · Steel & Foundation Rebar',
    typology: 'INDUSTRIAL STEEL',
    location: 'STEEL & RCC BIM',
    year: '2025–2026',
    client: 'Key BIM Project',
    role: 'Structural BIM & Steel Detailer',
    standard: 'Steel Connections & Foundation Rebar',
    software: ['Tekla Structures', 'Autodesk Revit (Structure)', 'AutoCAD'],
    note: '',
    image: ASSETS.steelNode,
    gallery: [
      { src: ASSETS.steelNode, caption: 'Representative structural steel connection detailing for warehouse portal frames and canopies.', alt: 'Heavy diagonal steel brace bolted node' },
      { src: ASSETS.trussBridge, caption: 'Representative long-span industrial steel framing and cantilevered canopy geometry.', alt: 'Structural steel truss bridge span' },
      { src: ASSETS.concreteCore, caption: 'Coordinated interface between steel base plates and foundation reinforcement layouts.', alt: 'Concrete core and structural steel bracing' },
    ],
    tinted: true,
    summary: 'Structural BIM modelling for an industrial steel warehouse and canopies incorporating detailed steel connections and coordinated foundation reinforcement layouts.',
    challenge: 'Align primary steel portal frames, cantilevered canopy connections, anchor bolts, and concrete foundation reinforcement cleanly inside a single structural workflow.',
    solution: 'Combined structural steel BIM modeling with connection detailing (gussets, base plates, bolts, stiffeners) and synchronized RCC foundation reinforcement layouts.',
    bimOutcome: 'Produced clear structural BIM models integrating steel fabrication details with accurate foundation reinforcement drawings.',
    specs: [
      { label: 'Structure Type', value: 'Industrial Steel Warehouse & Canopies' },
      { label: 'Steel Scope', value: 'Framing & Steel Connection Detailing' },
      { label: 'RCC Scope', value: 'Foundation Reinforcement Layouts' },
      { label: 'Tools', value: 'Tekla Structures · Revit Structure · AutoCAD' },
    ],
    metrics: [
      { label: 'Framing', value: 'Steel', unit: '+ Canopy' },
      { label: 'Details', value: 'Bolted', unit: 'Connections' },
      { label: 'Substruct', value: 'RCC', unit: 'Foundations' },
      { label: 'Delivery', value: 'BIM', unit: 'Coordinated' },
    ],
    phases: [
      { code: '01', title: 'Steel Framing Model', stage: 'BIM', deliverable: 'Warehouse & canopy structure', summary: 'Modeled primary frames, purlins, bracing, and cantilevered steel canopies.' },
      { code: '02', title: 'Connection Detailing', stage: 'Tekla / Struct', deliverable: 'Plates, bolts & anchor layouts', summary: 'Detailed moment, shear, gusset, and base-plate connections for clear fabrication.' },
      { code: '03', title: 'Foundation Rebar', stage: 'RCC Layout', deliverable: 'Foundation reinforcement plans', summary: 'Prepared coordinated foundation rebar layouts matching steel column base reactions.' },
    ],
  },
  {
    slug: 'commercial-steel-detailing',
    name: 'US Steel Fabricator Packages',
    category: 'Steel Detailing',
    tag: 'Myrex · Able Steel · Cutting Edge Steel',
    typology: 'STEEL DETAILING',
    location: 'NOIDA SECTOR 62',
    year: '2024–2026',
    client: 'Myrex Industries · Able Steel Fabricators · Cutting Edge Steel',
    role: 'Steel Detailer (Tekla)',
    standard: 'AISC, AWS, Indian & Eurocodes',
    software: ['Tekla Structures', 'Tekla Structural Designer', 'AutoCAD'],
    note: '',
    image: ASSETS.trussBridge,
    gallery: [
      { src: ASSETS.trussBridge, caption: 'Representative structural steel span detailing delivered under US fabrication schedules.', alt: 'Cantilevered structural steel truss span' },
      { src: ASSETS.steelNode, caption: 'Precision bolt, weld, and plate callouts aligned to multi-code standards.', alt: 'Macro bolted cast-steel diagonal connection' },
      { src: ASSETS.digitalTwin, caption: 'Multidisciplinary coordination reducing shop rework and field erection delays.', alt: 'Isometric 3D BIM structural frame model' },
    ],
    tinted: true,
    summary: 'Partnered with US-based steel fabricators—Myrex Industries, Able Steel Fabricators, and Cutting Edge Steel—delivering shop, assembly, part drawings, and erection plans complying with AISC, AWS, Indian, and Eurocodes.',
    challenge: 'Meet demanding US steel fabrication schedules across multiple fabricator standards while keeping drawings error-free across Arch, Struct, and MEP inputs.',
    solution: 'Executed disciplined Tekla Structures modeling, automated clash checks, assembly/part numbering verification, and tight revision tracking with client teams.',
    bimOutcome: 'Eliminated avoidable fabrication rework and helped keep erection schedules on track across commercial and industrial deliveries.',
    specs: [
      { label: 'US Partners', value: 'Myrex Industries · Able Steel · Cutting Edge Steel' },
      { label: 'Location', value: 'Structures Online, Noida Sector 62' },
      { label: 'Tenure', value: '12/2024 – 07/2026' },
      { label: 'Standards', value: 'AISC · AWS · Indian · Eurocodes' },
    ],
    metrics: [
      { label: 'Partners', value: '3+', unit: 'US Fab.' },
      { label: 'Standards', value: '4', unit: 'Code Sets' },
      { label: 'Tenure', value: '19', unit: 'months' },
      { label: 'Tool', value: 'Tekla', unit: '3D BIM' },
    ],
    phases: [
      { code: '01', title: 'Standard Setup', stage: 'Fabricator Spec', deliverable: 'Client detailing rules', summary: 'Aligned drawing templates, bolt sizes, and weld symbols to each fabricator standard.' },
      { code: '02', title: 'BIM Clash Detection', stage: 'Coordination', deliverable: 'Conflict-resolved steel model', summary: 'Coordinated Arch, Struct, and MEP inputs prior to generating fabrication sheets.' },
      { code: '03', title: 'Multi-Sheet Issue', stage: 'Production', deliverable: 'Shop, assembly, part & erection', summary: 'Delivered checked shop, assembly, part, and erection packages on tight timelines.' },
    ],
  },
  {
    slug: 'scan-to-bim-as-built',
    name: 'Scan to BIM As-Built',
    category: 'Scan to BIM',
    tag: 'Autodesk ReCap → Revit · Unique Civil',
    typology: 'SCAN TO BIM',
    location: 'PUNE, MH',
    year: '2026',
    client: 'Unique Civil Workflows',
    role: 'BIM Intern',
    standard: 'Point Cloud As-Built Accuracy',
    software: ['Autodesk ReCap', 'Autodesk Revit', 'AutoCAD'],
    note: '',
    image: ASSETS.digitalTwin,
    gallery: [
      { src: ASSETS.digitalTwin, caption: 'Representative 3D digital twin translated from field point cloud captures into structured Revit geometry.', alt: 'Isometric 3D BIM structural wireframe model' },
      { src: ASSETS.concreteCore, caption: 'Representative existing structural concrete and steel geometry verified against point cloud slices.', alt: 'Concrete core and steel bracing structure' },
      { src: ASSETS.diagridAtrium, caption: 'Clean as-built Revit output ready for renovation planning and coordination.', alt: 'Exposed structural steel atrium geometry' },
    ],
    tinted: false,
    summary: 'Processing raw field point cloud scans inside Autodesk ReCap and translating them into accurate, structured as-built Autodesk Revit models.',
    challenge: 'Capture real-world existing building conditions accurately from dense point cloud data so downstream renovation and coordination teams have reliable 3D references.',
    solution: 'Indexed and cleaned point clouds in Autodesk ReCap, linked registered scans directly inside Revit, and traced structural and architectural elements along verified sections.',
    bimOutcome: 'Produced organized as-built Revit models ready for documentation, AutoCAD section extraction, and further design development.',
    specs: [
      { label: 'Employer', value: 'Unique Civil, Pune' },
      { label: 'Capture Pipeline', value: 'Point Cloud → ReCap → Revit' },
      { label: 'Modeled Scope', value: 'As-Built Arch & Structure' },
      { label: 'Role', value: 'BIM Intern (Aug 2026 – Present)' },
    ],
    metrics: [
      { label: 'Scan Tool', value: 'ReCap', unit: 'Point Cloud' },
      { label: 'Target', value: 'Revit', unit: 'As-Built' },
      { label: 'Discipline', value: 'Field', unit: 'BIM' },
      { label: 'Workflow', value: '3D', unit: 'Verified' },
    ],
    phases: [
      { code: '01', title: 'Point Cloud Processing', stage: 'ReCap', deliverable: 'Cleaned & indexed RCP/RCS', summary: 'Organized scan data in Autodesk ReCap and removed stray noise for clean slicing.' },
      { code: '02', title: 'Revit Tracing', stage: 'Modeling', deliverable: 'As-built Revit elements', summary: 'Built walls, floors, columns, beams, and slabs aligned tightly to point cloud slices.' },
      { code: '03', title: 'Plan & Section QA', stage: 'Verification', deliverable: 'Checked plans & sections', summary: 'Spot-checked deviations across key elevations and prepared clean technical views.' },
    ],
  },
  {
    slug: 'cad-to-bim-conversion',
    name: 'CAD & PDF to BIM Conversion',
    category: 'CAD & PDF to BIM',
    tag: 'AutoCAD / PDF → Revit · Unique Civil',
    typology: 'CAD & PDF TO BIM',
    location: 'PUNE, MH',
    year: '2026',
    client: 'Unique Civil Workflows',
    role: 'BIM Intern',
    standard: '2D-to-3D Documentation QA',
    software: ['AutoCAD', 'Autodesk Revit'],
    note: '',
    image: ASSETS.diagridAtrium,
    gallery: [
      { src: ASSETS.diagridAtrium, caption: 'Representative complex framing rebuilt digitally from static PDF and layered AutoCAD sheets.', alt: 'Long-span exposed structural steel roof geometry' },
      { src: ASSETS.digitalTwin, caption: '3D Revit structural and architectural model converted from layered 2D AutoCAD and PDF inputs.', alt: 'Isometric 3D BIM structural frame model' },
      { src: ASSETS.steelNode, caption: 'Consistent dimensioning and detail coordination across 2D sheets and 3D views.', alt: 'Close-up structural steel connection' },
    ],
    tinted: true,
    summary: 'Converting 2D AutoCAD plans, sections, details, and static PDF drawing sets into accurate, editable 3D Autodesk Revit Architecture & Structure models.',
    challenge: 'Reconcile inconsistencies between legacy 2D CAD layers and flat PDF sheets without snap geometry while building a reliable 3D Revit deliverable.',
    solution: 'Cleaned and calibrated CAD/PDF references level-by-level against critical grid dimensions, cross-verified elevations, and kept revised AutoCAD sheets synced.',
    bimOutcome: 'Transformed flat legacy archives into intelligent 3D BIM models suitable for multi-discipline coordination and ongoing project revisions.',
    specs: [
      { label: 'Input Formats', value: '2D AutoCAD (.dwg) & Static PDF Sets' },
      { label: 'Output Format', value: '3D Autodesk Revit (.rvt) Model' },
      { label: '2D Support', value: 'Plan, Section & Detail Revisions' },
      { label: 'Employer', value: 'Unique Civil, Pune' },
    ],
    metrics: [
      { label: 'Sources', value: 'DWG+PDF', unit: 'Inputs' },
      { label: 'Output', value: 'RVT', unit: '3D BIM' },
      { label: 'Alignment', value: 'Grid', unit: 'Verified' },
      { label: 'Focus', value: 'QA', unit: 'Accuracy' },
    ],
    phases: [
      { code: '01', title: 'Reference Cleanup', stage: 'AutoCAD / PDF', deliverable: 'Scaled & aligned sheets', summary: 'Checked scales, units, layers, and dimension strings before authoring.' },
      { code: '02', title: '3D Reconstruction', stage: 'Revit', deliverable: 'Layered 3D BIM model', summary: 'Converted plans, sections, and structural framing into parametric Revit elements.' },
      { code: '03', title: '2D Revision Sync', stage: 'QA Check', deliverable: 'Verified plans & details', summary: 'Audited generated Revit views and revised AutoCAD drawings against input sets.' },
    ],
  },
];

export const MATERIAL_SYSTEMS: MaterialSystem[] = [
  {
    id: 'tekla-steel-detailing',
    name: 'Tekla Structural Steel Detailing',
    family: 'Steel & Connections',
    software: 'Tekla Structures',
    focus: 'Shop, Assembly, Part & Erection Plans',
    standard: 'AISC, AWS, Indian & Eurocodes',
    summary: 'Engineering fabrication-ready structural steel packages for US fabricators—including Myrex Industries, Able Steel Fabricators, and Cutting Edge Steel—plus complex educational and industrial steelwork.',
    applications: ['Educational buildings', 'US steel fabricators', 'Industrial warehouses & canopies'],
    image: ASSETS.steelNode,
    alt: 'Precision bolted structural steel node connection detail',
  },
  {
    id: 'tekla-structural-design',
    name: 'Clash Detection & BIM Coordination',
    family: 'Steel & Connections',
    software: 'Tekla · Autodesk Revit',
    focus: 'Arch / Struct / MEP Coordination',
    standard: 'Zero Rework Delivery',
    summary: 'Executing multidisciplinary clash detection across architectural, structural, and MEP inputs to eliminate fabrication rework and on-site delays before releasing drawings.',
    applications: ['Conflict resolution', 'Clearance checks', 'Pre-fabrication QA'],
    image: ASSETS.diagridAtrium,
    alt: 'Long-span exposed structural steel diagrid framing',
  },
  {
    id: 'revit-structure-bim',
    name: 'Revit Structure & RCC Rebar Detailing',
    family: 'BIM Modeling',
    software: 'Revit Structure',
    focus: 'Foundations, Columns, Beams, Slabs & Stairs',
    standard: 'Structured BIM Templates',
    summary: 'Authoring coordinated 3D structural elements and complete RCC rebar detailing—plus foundation reinforcement layouts supporting steel warehouse and residential structures.',
    applications: ['Residential villas', 'Foundation rebar', 'Steel & RCC coordination'],
    image: ASSETS.concreteCore,
    alt: 'Reinforced concrete shear core and diagonal steel bracing',
  },
  {
    id: 'revit-architecture-bim',
    name: 'Revit Architecture, Families & Enscape',
    family: 'BIM Modeling',
    software: 'Revit Architecture · Enscape',
    focus: 'Parametric Families & Walkthroughs',
    standard: 'Multi-Discipline Alignment',
    summary: 'Developing organized architectural models (G+5 apartments and 2-storey villas), custom parametric families, construction drawing documentation, and real-time Enscape walkthroughs.',
    applications: ['Multi-storey apartments', 'Custom parametric families', 'Enscape visualization'],
    image: ASSETS.massTimber,
    alt: 'Architectural interior with structural bays and daylight windows',
  },
  {
    id: 'recap-scan-to-bim',
    name: 'Scan to BIM (Point Cloud)',
    family: 'Reality Capture',
    software: 'Autodesk ReCap → Revit',
    focus: 'As-Built Revit Modeling',
    standard: 'Survey-Aligned Tolerances',
    summary: 'Processing point cloud scans in Autodesk ReCap and tracing verified existing conditions into structured, editable as-built Revit models.',
    applications: ['Renovations', 'Existing building twins', 'Field BIM'],
    image: ASSETS.digitalTwin,
    alt: 'Isometric 3D BIM structural wireframe model',
  },
  {
    id: 'autocad-cad-pdf-bim',
    name: 'AutoCAD, CAD to BIM & PDF to BIM',
    family: '2D & Drawings',
    software: 'AutoCAD · Autodesk Revit',
    focus: 'Plans, Sections & Details',
    standard: 'Clear Technical Documentation',
    summary: 'Preparing and revising 2D AutoCAD plans, sections, and details—plus converting flat DWG and PDF drawing sets into coordinated 3D Revit models.',
    applications: ['2D drafting revisions', 'Legacy drawing conversion', 'Construction documentation'],
    image: ASSETS.trussBridge,
    alt: 'Structural steel truss bridge illustrating precise engineering documentation',
  },
];

export const SOFTWARE_STACK = [
  { name: 'Tekla Structures', scope: 'Shop, assembly, part drawings & erection plans to AISC, AWS, Indian & Eurocodes' },
  { name: 'Autodesk Revit (Architecture)', scope: 'G+5 & villa modeling, parametric families, floor layouts & construction sheets' },
  { name: 'Autodesk Revit (Structure)', scope: 'Foundations, columns, beams, slabs, stairs & full RCC rebar detailing' },
  { name: 'Enscape', scope: 'Real-time architectural walkthroughs and client-ready visualization renders' },
  { name: 'Tekla Structural Designer', scope: 'Structural design workflows, framing coordination, and element review' },
  { name: 'Autodesk ReCap', scope: 'Point cloud processing and registration for accurate Scan to BIM workflows' },
  { name: 'AutoCAD', scope: '2D plans, sections, details, revisions, and CAD to BIM conversion inputs' },
];

export const WORKFLOW_MATRIX = [
  { workflow: 'Steel Detailing', input: 'Design drawings & US fab specs', tools: 'Tekla Structures', output: 'Shop, assembly, part & erection plans (AISC/AWS/IS/EN)' },
  { workflow: 'Clash Detection', input: 'Arch, Struct & MEP models', tools: 'Revit · Tekla', output: 'Zero-rework coordinated multi-discipline model' },
  { workflow: 'RCC Rebar BIM', input: 'Structural framing & loads', tools: 'Revit Structure', output: 'Full rebar detailing (cols, beams, slabs, stairs, ftgs)' },
  { workflow: 'Arch BIM & Enscape', input: 'Concepts & floor layouts', tools: 'Revit Arch · Enscape', output: 'Parametric families, CD sheets & walkthroughs' },
  { workflow: 'Scan to BIM', input: 'Point cloud scans', tools: 'Autodesk ReCap → Revit', output: 'As-built architectural & structural Revit model' },
  { workflow: 'CAD / PDF to BIM', input: '2D DWG & static PDF sets', tools: 'AutoCAD → Revit', output: 'Dimension-verified editable 3D BIM model' },
];

export function filterProjectsByCategory(
  projects: StructuralProject[],
  category: string
): StructuralProject[] {
  const normalized = category.trim();
  if (!normalized || normalized.toLowerCase() === 'all') {
    return [...projects];
  }
  return projects.filter(
    (p) => p.category.toLowerCase() === normalized.toLowerCase()
  );
}

export function filterMaterialsByFamily(
  materials: MaterialSystem[],
  family: string
): MaterialSystem[] {
  const normalized = family.trim();
  if (!normalized || normalized.toLowerCase() === 'all') {
    return [...materials];
  }
  return materials.filter(
    (m) => m.family.toLowerCase() === normalized.toLowerCase()
  );
}

export function findProjectBySlug(
  projects: StructuralProject[],
  slug: string | null | undefined
): StructuralProject {
  if (slug) {
    const clean = slug.trim().toLowerCase();
    const found = projects.find((p) => p.slug.toLowerCase() === clean);
    if (found) return found;
  }
  return projects.find((p) => p.isDefault) ?? projects[0];
}

export function getNextProject(
  projects: StructuralProject[],
  currentSlug: string
): StructuralProject {
  const idx = projects.findIndex(
    (p) => p.slug.toLowerCase() === currentSlug.trim().toLowerCase()
  );
  if (idx === -1) return projects[0];
  return projects[(idx + 1) % projects.length];
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function validateInquiry(payload: InquiryPayload): InquiryValidationResult {
  const errors: Record<string, string> = {};

  if (!payload.name || payload.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!isValidEmail(payload.email || '')) {
    errors.email = 'Please provide a valid email address.';
  }
  if (!payload.typology || !payload.typology.trim()) {
    errors.typology = 'Please select a service or project type.';
  }
  if (!payload.lodTarget || !payload.lodTarget.trim()) {
    errors.lodTarget = 'Please select a required workflow or deliverable.';
  }
  if (!payload.brief || payload.brief.trim().length < 16) {
    errors.brief = 'Please share a brief message (at least 16 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function getProjectCategories(projects: StructuralProject[]): string[] {
  const seen = new Set<string>();
  projects.forEach((p) => seen.add(p.category));
  return ['All', ...Array.from(seen)];
}

export function getMaterialFamilies(materials: MaterialSystem[]): string[] {
  const seen = new Set<string>();
  materials.forEach((m) => seen.add(m.family));
  return ['All', ...Array.from(seen)];
}
