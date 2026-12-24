import {
  AcademicMilestoneDatum,
  AchievementItem,
  CareerMilestone,
  CertificationItem,
  CourseItem,
  ImpactMetricSlot,
  MentorshipTrack,
  ProfileData,
  ProjectItem,
  PublicationItem,
  ResearchEdge,
  ResearchNode,
  RouteMeta,
} from '../types/portfolio';

export const ROUTES_META: RouteMeta[] = [
  {
    path: '/',
    label: 'Home',
    shortLabel: 'Home',
    code: '01',
    description: 'Academic overview, interactive portrait morph & live telemetry',
    shortcut: '1',
  },
  {
    path: '/about',
    label: 'About',
    shortLabel: 'About',
    code: '02',
    description: 'Biography, academic profile, research expertise & philosophy',
    shortcut: '2',
  },
  {
    path: '/career',
    label: 'Career & Education',
    shortLabel: 'Career',
    code: '03',
    description: 'Timeline switcher, 3D milestone cards & academic progression',
    shortcut: '3',
  },
  {
    path: '/research',
    label: 'Research Graph',
    shortLabel: 'Research',
    code: '04',
    description: 'Obsidian-style knowledge graph, zoom/pan & node inspector',
    shortcut: '4',
  },
  {
    path: '/publications',
    label: 'Publications',
    shortLabel: 'Papers',
    code: '05',
    description: 'Scholarly explorer, DOI links, citation formatter & timeline',
    shortcut: '5',
  },
  {
    path: '/projects',
    label: 'Projects Lab',
    shortLabel: 'Projects',
    code: '06',
    description: 'Academic project laboratory, methodology & outcomes',
    shortcut: '6',
  },
  {
    path: '/teaching',
    label: 'Teaching',
    shortLabel: 'Teaching',
    code: '07',
    description: 'UG, PG & Doctoral courses, interactive syllabi & mentorship',
    shortcut: '7',
  },
  {
    path: '/achievements',
    label: 'Achievements',
    shortLabel: 'Awards',
    code: '08',
    description: 'Multi-axis 3D flip award cards, timeline & verification',
    shortcut: '8',
  },
  {
    path: '/certifications',
    label: 'Certifications',
    shortLabel: 'Certs',
    code: '09',
    description: '3D fanned certificate deck, click-to-flip & lightbox',
    shortcut: '9',
  },
  {
    path: '/impact',
    label: 'Academic Impact',
    shortLabel: 'Impact',
    code: '10',
    description: 'Metrics dashboard, overview & milestone visualization',
    shortcut: '0',
  },
  {
    path: '/contact',
    label: 'Contact',
    shortLabel: 'Contact',
    code: '11',
    description: 'Institutional office hours, inquiry form & academic links',
    shortcut: '-',
  },
];

export const PROFILE_DATA: ProfileData = {
  name: '[Professor Name]',
  title: '[Academic Rank — e.g., Associate Professor of Department]',
  department: '[Department Name]',
  university: '[University / Institution Name]',
  location: '[City, Country]',
  orcidPlaceholder: '[0000-0000-0000-0000]',
  emailPlaceholder: '[professor.name@university.edu]',
  officeRoom: '[Building Name, Room ###]',
  officeHours: '[Day & Time Window — e.g., Tue / Thu 14:00–16:00]',
  availabilityStatus: '[Status: Open for Research & Advising Inquiries]',
  tagline:
    'Investigating [Primary Research Theme] through rigorous [Methodology] and interdisciplinary academic inquiry at [University Name].',
  portraitCaption: 'FIG 01.A // FACULTY BLUEPRINT SPECIMEN — EDIT IN PORTFOLIO DATA',
  blueprintCode: 'FAC-ARCH-01',
  biography: [
    '[Professor Name] serves as [Academic Rank] in the [Department Name] at [University Name]. Their scholarly work bridges [Primary Discipline] and [Secondary Discipline], examining how [Core Research Question] informs theory and real-world practice.',
    'Prior to joining [University Name], [Professor Name] completed doctoral studies at [Doctoral Institution] in [Year] and held appointments at [Previous Institution / Lab]. Their research program emphasizes reproducible methodology, open academic dialogue, and collaborative student mentorship.',
    'Replace these structured paragraphs in src/data/portfolioData.ts with the finalized faculty biography, research narrative, and institutional background.',
  ],
  academicProfile: [
    { label: 'Full Name & Honorific', value: '[Title & Professor Name]' },
    { label: 'Current Appointment', value: '[Academic Rank], [Department Name]' },
    { label: 'Institution', value: '[University / Institution Name]' },
    { label: 'Highest Degree', value: '[Ph.D. in Field], [Doctoral University], [Year]' },
    { label: 'ORCID Identifier', value: '[0000-0000-0000-0000]' },
    { label: 'Primary Lab / Group', value: '[Research Lab / Center Name]' },
  ],
  researchExpertise: [
    {
      id: 'exp-1',
      title: '[Research Domain 01]',
      summary:
        'Foundational and applied inquiry into [Subtopic A], [Subtopic B], and formal evaluation frameworks.',
      keywords: ['[Keyword 1A]', '[Keyword 1B]', '[Keyword 1C]'],
    },
    {
      id: 'exp-2',
      title: '[Research Domain 02]',
      summary:
        'Experimental and computational investigation of [Phenomenon / System] across multi-scale benchmarks.',
      keywords: ['[Keyword 2A]', '[Keyword 2B]', '[Keyword 2C]'],
    },
    {
      id: 'exp-3',
      title: '[Research Domain 03]',
      summary:
        'Interdisciplinary synthesis connecting [Domain Theory] with pedagogical and civic applications.',
      keywords: ['[Keyword 3A]', '[Keyword 3B]', '[Keyword 3C]'],
    },
  ],
  competencies: [
    {
      category: 'Research Methodologies',
      items: [
        '[Qualitative / Quantitative Design]',
        '[Experimental Protocol Engineering]',
        '[Statistical & Computational Modeling]',
        '[Systematic Literature Synthesis]',
      ],
    },
    {
      category: 'Technical & Analytical Stack',
      items: [
        '[Primary Analysis Language / Tool]',
        '[Simulation / Modeling Environment]',
        '[Reproducible Lab Workflows]',
        '[Scholarly LaTeX & Archival Publishing]',
      ],
    },
    {
      category: 'Academic Leadership',
      items: [
        '[Curriculum Architecture (UG/PG/PhD)]',
        '[Doctoral & Thesis Supervision]',
        '[Peer Review & Editorial Service]',
        '[Grant Proposal & Lab Stewardship]',
      ],
    },
  ],
  philosophy: {
    quote:
      '“[Insert concise statement of academic & pedagogical philosophy — balancing rigorous inquiry with open, collaborative mentorship.]”',
    pillars: [
      {
        title: 'Methodological Clarity',
        description:
          'Every investigation begins with transparent hypotheses, documented assumptions, and reproducible evidence.',
      },
      {
        title: 'Research-Led Teaching',
        description:
          'Coursework translates active laboratory questions into hands-on seminars across undergraduate, postgraduate, and doctoral levels.',
      },
      {
        title: 'Structured Mentorship',
        description:
          'Supporting emerging scholars through constructive critique, co-authorship ethics, and long-term intellectual independence.',
      },
    ],
  },
  socialLinks: [
    {
      id: 'orcid',
      label: 'ORCID Registry',
      handle: '[0000-0000-0000-0000]',
      url: 'https://orcid.org/',
    },
    {
      id: 'scholar',
      label: 'Google Scholar',
      handle: '[Scholar Profile ID]',
      url: 'https://scholar.google.com/',
    },
    {
      id: 'faculty',
      label: 'Institutional Directory',
      handle: '[University Faculty Page]',
      url: 'https://example.edu/',
    },
    {
      id: 'github',
      label: 'Research Code / GitHub',
      handle: '@[lab-or-faculty-handle]',
      url: 'https://github.com/',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/[professor-profile]',
      url: 'https://www.linkedin.com/',
    },
  ],
};

export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    id: 'car-1',
    kind: 'career',
    roleOrDegree: '[Current Academic Rank — e.g., Associate Professor]',
    institution: '[University Name]',
    location: '[City, Country]',
    period: '[Start Year] — Present',
    summary:
      'Leading research in [Research Domain] and teaching core [UG/PG/Doctoral] seminars in [Department Name].',
    details: [
      'Directing the [Research Lab Name] and supervising graduate and undergraduate researchers.',
      'Designed and delivered courses including [Course Code 1] and [Course Code 2].',
      'Serving on [Departmental / Academic Committee Name].',
    ],
    focusArea: '[Primary Research Thrust]',
    statusTag: 'Active Appointment',
  },
  {
    id: 'car-2',
    kind: 'career',
    roleOrDegree: '[Previous Academic Rank — e.g., Assistant Professor]',
    institution: '[Previous University / Institute]',
    location: '[City, Country]',
    period: '[Start Year] — [End Year]',
    summary:
      'Established independent research agenda on [Research Topic] and launched foundational lab curriculum.',
    details: [
      'Authored peer-reviewed articles in [Venue / Journal Placeholder].',
      'Collaborated with interdisciplinary teams across [Partner Department].',
      'Mentored [Cohort / Student Group] on capstone and thesis research.',
    ],
    focusArea: '[Foundational Research Program]',
    statusTag: 'Faculty Tenure Track',
  },
  {
    id: 'car-3',
    kind: 'career',
    roleOrDegree: '[Postdoctoral Fellow / Visiting Researcher]',
    institution: '[Host Research Center / University]',
    location: '[City, Country]',
    period: '[Start Year] — [End Year]',
    summary:
      'Conducted advanced collaborative investigations on [Postdoc Research Theme] under [Lab / Group].',
    details: [
      'Developed experimental/analytical framework for [Project Topic].',
      'Co-authored conference and journal manuscripts with international collaborators.',
    ],
    focusArea: '[Postdoctoral Specialization]',
    statusTag: 'Postdoctoral Fellowship',
  },
  {
    id: 'edu-1',
    kind: 'education',
    roleOrDegree: 'Ph.D. in [Field of Study]',
    institution: '[Doctoral University Name]',
    location: '[City, Country]',
    period: '[Start Year] — [Graduation Year]',
    summary:
      'Dissertation: “[Dissertation Title Placeholder]” — investigating [Core Doctoral Thesis Problem].',
    details: [
      'Advisor: [Advisor Name, Academic Title].',
      'Dissertation focus: [Key Methodological Contribution].',
      'Recognized for [Doctoral Fellowship / Distinction Placeholder].',
    ],
    focusArea: '[Doctoral Specialization]',
    statusTag: 'Doctorate',
  },
  {
    id: 'edu-2',
    kind: 'education',
    roleOrDegree: 'M.S. / M.Tech / M.A. in [Postgraduate Field]',
    institution: '[Postgraduate University Name]',
    location: '[City, Country]',
    period: '[Start Year] — [Graduation Year]',
    summary:
      'Graduate thesis exploring [Thesis Topic Placeholder] with emphasis on [Analytical Method].',
    details: [
      'Thesis title: “[Master Thesis Title Placeholder]”.',
      'Graduate teaching/research assistantship in [Department Name].',
    ],
    focusArea: '[Postgraduate Track]',
    statusTag: 'Master’s Degree',
  },
  {
    id: 'edu-3',
    kind: 'education',
    roleOrDegree: 'B.S. / B.Tech / B.A. in [Undergraduate Discipline]',
    institution: '[Undergraduate Institution Name]',
    location: '[City, Country]',
    period: '[Start Year] — [Graduation Year]',
    summary:
      'Undergraduate foundation in [Core Discipline] with senior capstone project on [Capstone Topic].',
    details: [
      'Capstone project: “[Undergraduate Capstone Title]”.',
      'Academic honors: [Honors / Distinction Placeholder].',
    ],
    focusArea: '[Undergraduate Foundation]',
    statusTag: 'Bachelor’s Degree',
  },
];

export const RESEARCH_NODES: ResearchNode[] = [
  {
    id: 'dom-1',
    label: '[Research Domain 01]',
    type: 'domain',
    x: 450,
    y: 260,
    code: 'DOM-01',
    summary:
      'Core research pillar exploring [Theoretical & Applied Question 01]. Connects directly to foundational publications, active lab prototypes, and graduate seminars.',
    tags: ['[Theory]', '[Methodology]', '[Core Pillar]'],
    linkedRoute: '/about',
  },
  {
    id: 'dom-2',
    label: '[Research Domain 02]',
    type: 'domain',
    x: 240,
    y: 170,
    code: 'DOM-02',
    summary:
      'Secondary research axis focused on [Empirical / Computational System 02] and cross-domain validation.',
    tags: ['[Systems]', '[Validation]', '[Interdisciplinary]'],
    linkedRoute: '/about',
  },
  {
    id: 'dom-3',
    label: '[Research Domain 03]',
    type: 'domain',
    x: 680,
    y: 170,
    code: 'DOM-03',
    summary:
      'Pedagogical and socio-technical inquiry translating research outcomes into curriculum design and civic impact.',
    tags: ['[Pedagogy]', '[Design]', '[Impact]'],
    linkedRoute: '/teaching',
  },
  {
    id: 'pub-1',
    label: '[Journal Paper 01]',
    type: 'publication',
    x: 340,
    y: 80,
    code: 'PUB-01',
    summary:
      'Peer-reviewed journal manuscript presenting [Framework / Findings 01] with empirical validation.',
    tags: ['Journal Article', '[Year]'],
    linkedRoute: '/publications',
    linkedItemId: 'pub-1',
  },
  {
    id: 'pub-2',
    label: '[Conference Paper 02]',
    type: 'publication',
    x: 560,
    y: 80,
    code: 'PUB-02',
    summary:
      'Peer-reviewed conference proceedings paper introducing [Method / Prototype 02].',
    tags: ['Conference Paper', '[Year]'],
    linkedRoute: '/publications',
    linkedItemId: 'pub-2',
  },
  {
    id: 'pub-3',
    label: '[Book Chapter 03]',
    type: 'publication',
    x: 740,
    y: 340,
    code: 'PUB-03',
    summary:
      'Invited scholarly chapter synthesizing [Domain 01 & 03] for graduate researchers.',
    tags: ['Book Chapter', '[Year]'],
    linkedRoute: '/publications',
    linkedItemId: 'pub-3',
  },
  {
    id: 'prj-1',
    label: '[Project Lab 01]',
    type: 'project',
    x: 170,
    y: 340,
    code: 'LAB-01',
    summary:
      'Active laboratory study building and evaluating [System / Study Placeholder 01].',
    tags: ['Active Lab', '[Dataset / Tool]'],
    linkedRoute: '/projects',
    linkedItemId: 'prj-1',
  },
  {
    id: 'prj-2',
    label: '[Project Lab 02]',
    type: 'project',
    x: 450,
    y: 410,
    code: 'LAB-02',
    summary:
      'Cross-institutional prototype investigating [Research Prototype 02] under controlled evaluation.',
    tags: ['Prototype', '[Open Artifacts]'],
    linkedRoute: '/projects',
    linkedItemId: 'prj-2',
  },
  {
    id: 'crs-1',
    label: '[PG Seminar Course]',
    type: 'course',
    x: 610,
    y: 390,
    code: 'CRS-PG',
    summary:
      'Postgraduate seminar translating [Research Domain 01 & 03] into structured student research projects.',
    tags: ['PG Course', 'Seminar'],
    linkedRoute: '/teaching',
    linkedItemId: 'crs-pg-1',
  },
  {
    id: 'crs-2',
    label: '[Doctoral Colloquium]',
    type: 'course',
    x: 310,
    y: 380,
    code: 'CRS-PHD',
    summary:
      'Doctoral-level methodology colloquium aligned with active lab experiments and peer critique.',
    tags: ['Doctoral', 'Methodology'],
    linkedRoute: '/teaching',
    linkedItemId: 'crs-phd-1',
  },
];

export const RESEARCH_EDGES: ResearchEdge[] = [
  { source: 'dom-1', target: 'dom-2', relation: 'informs' },
  { source: 'dom-1', target: 'dom-3', relation: 'bridges' },
  { source: 'dom-2', target: 'pub-1', relation: 'published in' },
  { source: 'dom-1', target: 'pub-1', relation: 'grounds' },
  { source: 'dom-1', target: 'pub-2', relation: 'evaluated in' },
  { source: 'dom-3', target: 'pub-2', relation: 'contextualizes' },
  { source: 'dom-3', target: 'pub-3', relation: 'synthesized in' },
  { source: 'dom-1', target: 'pub-3', relation: 'anchored by' },
  { source: 'dom-2', target: 'prj-1', relation: 'prototyped in' },
  { source: 'dom-1', target: 'prj-2', relation: 'tested via' },
  { source: 'prj-1', target: 'pub-1', relation: 'yielded' },
  { source: 'prj-2', target: 'pub-2', relation: 'validated' },
  { source: 'dom-1', target: 'crs-2', relation: 'taught in' },
  { source: 'dom-3', target: 'crs-1', relation: 'curriculum for' },
  { source: 'prj-2', target: 'crs-1', relation: 'case study for' },
  { source: 'pub-3', target: 'crs-1', relation: 'core reading' },
  { source: 'crs-2', target: 'prj-2', relation: 'incubates' },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-1',
    title: '[Journal Article Title 01: Analytical Framework for Research Topic]',
    authors: '[Professor Name], [Co-Author Name 1], [Co-Author Name 2]',
    venue: '[Peer-Reviewed Journal Name]',
    year: '[Year-1]',
    category: 'Journal Article',
    doi: '10.xxxx/journal-placeholder-01',
    doiUrl: 'https://doi.org/',
    abstract:
      'Structured abstract placeholder describing the research problem, theoretical framing, empirical methodology, and primary scholarly contribution of Manuscript 01.',
    keywords: ['[Keyword A]', '[Keyword B]', '[Methodology]'],
    citationsPlaceholder: '[Citation Count]',
  },
  {
    id: 'pub-2',
    title: '[Conference Paper Title 02: Experimental Evaluation of System Model]',
    authors: '[Professor Name], [Co-Author Name]',
    venue: 'Proceedings of [International Conference Name (CONF)]',
    year: '[Year-2]',
    category: 'Conference Paper',
    doi: '10.xxxx/conf-placeholder-02',
    doiUrl: 'https://doi.org/',
    abstract:
      'Structured abstract placeholder summarizing experimental setup, benchmark design, comparative findings, and open artifacts released with Conference Paper 02.',
    keywords: ['[Systems]', '[Benchmarking]', '[Reproducibility]'],
    citationsPlaceholder: '[Citation Count]',
  },
  {
    id: 'pub-3',
    title: '[Book Chapter Title 03: Pedagogical Perspectives on Domain Synthesis]',
    authors: '[Professor Name]',
    venue: '[Edited Academic Volume / Handbook Title], [Publisher]',
    year: '[Year-3]',
    category: 'Book Chapter',
    doi: '10.xxxx/chapter-placeholder-03',
    doiUrl: 'https://doi.org/',
    abstract:
      'Invited chapter synthesizing longitudinal curriculum lessons, conceptual taxonomies, and future research trajectories for scholars and educators.',
    keywords: ['[Pedagogy]', '[Synthesis]', '[Taxonomy]'],
    citationsPlaceholder: '[Citation Count]',
  },
  {
    id: 'pub-4',
    title: '[Working Paper Title 04: Preprint Protocol for Longitudinal Study]',
    authors: '[Professor Name], [Doctoral Researcher Name]',
    venue: '[Preprint Archive / Institutional Repository]',
    year: '[Year-4]',
    category: 'Preprint / Working Paper',
    doi: '10.xxxx/preprint-placeholder-04',
    doiUrl: 'https://doi.org/',
    abstract:
      'Pre-registered study protocol and preliminary structural analysis examining [Hypothesis Placeholder] across [Target Cohort].',
    keywords: ['[Pre-registration]', '[Protocol]', '[Open Science]'],
    citationsPlaceholder: '[Pending]',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'prj-1',
    code: 'LAB-PRJ-01',
    title: '[Research Project 01: Core System / Empirical Study]',
    domain: '[Research Domain 01]',
    status: 'Active',
    timeframe: '[Start Year] — Present',
    summary:
      'A multi-phase laboratory investigation developing reproducible tooling and empirical benchmarks for [Problem Statement].',
    methodology: [
      'Phase 01: Systematic problem formulation and baseline protocol specification.',
      'Phase 02: Controlled prototype construction and instrument calibration.',
      'Phase 03: Comparative evaluation, ablation checks, and open artifact documentation.',
    ],
    outcomes: [
      'Produced modular evaluation blueprint adopted in [Course / Lab Placeholder].',
      'Supported [Publication Reference] and student thesis milestones.',
      'Published reproducible documentation template for future cohorts.',
    ],
    toolsAndStack: ['[Analysis Stack 1]', '[Instrument / Framework]', '[Visualization]'],
    demoUrl: 'https://example.edu/lab-project-01',
    repositoryUrl: 'https://github.com/',
  },
  {
    id: 'prj-2',
    code: 'LAB-PRJ-02',
    title: '[Research Project 02: Interdisciplinary Prototype Lab]',
    domain: '[Research Domain 02]',
    status: 'Completed',
    timeframe: '[Start Year] — [End Year]',
    summary:
      'Collaborative prototype bridging [Discipline A] and [Discipline B] to test hypotheses around [Target Phenomenon].',
    methodology: [
      'Co-design workshops with domain stakeholders and academic collaborators.',
      'Iterative architectural prototyping with structured validation checkpoints.',
      'Post-study qualitative and quantitative synthesis.',
    ],
    outcomes: [
      'Delivered open-access reference design and dataset schema.',
      'Presented preliminary findings at [Conference Venue Placeholder].',
    ],
    toolsAndStack: ['[Simulation Tool]', '[Data Pipeline]', '[Archival Format]'],
    demoUrl: 'https://example.edu/lab-project-02',
    repositoryUrl: 'https://github.com/',
  },
  {
    id: 'prj-3',
    code: 'LAB-PRJ-03',
    title: '[Research Project 03: Pedagogical Tooling & Studio]',
    domain: '[Research Domain 03]',
    status: 'In Review',
    timeframe: '[Start Year] — Present',
    summary:
      'Interactive classroom laboratory kit helping undergraduate and postgraduate cohorts visualize [Core Concept].',
    methodology: [
      'Curriculum mapping against measurable learning outcomes.',
      'Classroom pilot observation and anonymized student feedback cycles.',
    ],
    outcomes: [
      'Integrated into [Course Code] syllabus modules.',
      'Manuscript under editorial review at [Teaching Journal Placeholder].',
    ],
    toolsAndStack: ['[Interactive Module]', '[Curriculum Rubric]', '[Open Notes]'],
    demoUrl: 'https://example.edu/lab-project-03',
    repositoryUrl: 'https://github.com/',
  },
];

export const COURSES: CourseItem[] = [
  {
    id: 'crs-ug-1',
    code: '[DEPT-101]',
    title: '[Foundations of Primary Discipline]',
    level: 'UG',
    term: '[Fall / Odd Semester]',
    credits: '[4 Credits]',
    prerequisites: 'None — Introductory Core',
    overview:
      'Introduces undergraduate students to foundational principles, analytical reasoning, and hands-on inquiry in [Department Discipline].',
    learningOutcomes: [
      'Articulate core theoretical models and boundary conditions in [Discipline].',
      'Apply structured analytical workflows to bounded laboratory exercises.',
      'Communicate technical findings clearly through blueprint reports and critiques.',
    ],
    syllabusModules: [
      {
        module: 'MOD-01',
        title: 'Foundations & Historical Context',
        topics: ['Core vocabulary', 'Canonical models', 'Problem framing'],
      },
      {
        module: 'MOD-02',
        title: 'Analytical Methods & Studio Practice',
        topics: ['Structured decomposition', 'Measurement & error', 'Case studies'],
      },
      {
        module: 'MOD-03',
        title: 'Capstone Synthesis',
        topics: ['Team mini-project', 'Peer review workshop', 'Final presentation'],
      },
    ],
  },
  {
    id: 'crs-ug-2',
    code: '[DEPT-304]',
    title: '[Applied Systems & Design Methods]',
    level: 'UG',
    term: '[Spring / Even Semester]',
    credits: '[3 Credits]',
    prerequisites: '[DEPT-101] or Instructor Consent',
    overview:
      'Upper-division undergraduate studio connecting theoretical concepts with iterative design, prototyping, and empirical evaluation.',
    learningOutcomes: [
      'Design repeatable experiments and evaluate trade-offs systematically.',
      'Document architecture decisions using rigorous technical specifications.',
    ],
    syllabusModules: [
      {
        module: 'MOD-01',
        title: 'Specification & Architecture',
        topics: ['Requirements mapping', 'Constraint analysis', 'Diagramming'],
      },
      {
        module: 'MOD-02',
        title: 'Evaluation & Iteration',
        topics: ['Test harnesses', 'Quantitative critique', 'Design refinement'],
      },
    ],
  },
  {
    id: 'crs-pg-1',
    code: '[DEPT-510]',
    title: '[Graduate Seminar in Research Domain 01]',
    level: 'PG',
    term: '[Fall / Odd Semester]',
    credits: '[4 Credits]',
    prerequisites: 'Graduate Standing',
    overview:
      'Postgraduate seminar critically examining contemporary peer-reviewed literature, experimental methods, and open questions in [Research Domain 01].',
    learningOutcomes: [
      'Critique methodological validity and assumptions in primary literature.',
      'Formulate an original research proposal suitable for thesis or publication.',
      'Present and defend technical arguments in seminar colloquia.',
    ],
    syllabusModules: [
      {
        module: 'MOD-01',
        title: 'Literature Synthesis & Critique',
        topics: ['Foundational papers', 'Reproducibility audits', 'Gap analysis'],
      },
      {
        module: 'MOD-02',
        title: 'Experimental Design & Implementation',
        topics: ['Study protocols', 'Baseline comparisons', 'Data stewardship'],
      },
      {
        module: 'MOD-03',
        title: 'Research Proposal Colloquium',
        topics: ['Drafting manuscripts', 'Peer review simulation', 'Oral defense'],
      },
    ],
  },
  {
    id: 'crs-phd-1',
    code: '[DEPT-701]',
    title: '[Doctoral Research Colloquium & Theory]',
    level: 'Doctoral',
    term: '[Year-Round / Seminar]',
    credits: '[3 Credits]',
    prerequisites: 'Doctoral Candidacy or Advisor Approval',
    overview:
      'Advanced doctoral seminar centered on epistemology, theory construction, grant framing, and scholarly publication craft.',
    learningOutcomes: [
      'Situate dissertation questions within broader disciplinary paradigms.',
      'Author rigorous, peer-review-ready scholarly manuscripts and rebuttal letters.',
      'Mentor junior researchers ethically within collaborative lab structures.',
    ],
    syllabusModules: [
      {
        module: 'MOD-01',
        title: 'Theory Building & Epistemology',
        topics: ['Conceptual frameworks', 'Falsifiability', 'Cross-disciplinary rigor'],
      },
      {
        module: 'MOD-02',
        title: 'Scholarly Publishing & Grantcraft',
        topics: ['Journal selection', 'Reviewer responses', 'Funding narratives'],
      },
    ],
  },
];

export const MENTORSHIP_TRACKS: MentorshipTrack[] = [
  {
    id: 'men-ug',
    level: 'Undergraduate',
    title: 'Senior Capstones & Directed Readings',
    focus: 'Structured introduction to literature review, prototyping, and lab documentation.',
    expectations: '[Commitment: e.g., 1–2 Semesters // Weekly Lab Sync]',
  },
  {
    id: 'men-pg',
    level: 'Postgraduate',
    title: 'Master’s Thesis Supervision',
    focus: 'Co-designing empirical studies, formal evaluations, and conference submissions.',
    expectations: '[Commitment: e.g., Thesis Track // Bi-weekly Advising]',
  },
  {
    id: 'men-phd',
    level: 'Doctoral',
    title: 'Ph.D. Dissertation Advising',
    focus: 'Independent research program development, journal publishing, and academic career prep.',
    expectations: '[Prospective candidates: Share CV & Statement of Research Interest]',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    title: '[Teaching Excellence Recognition Placeholder]',
    issuer: '[University Senate / Faculty Council]',
    year: '[Year-1]',
    category: 'Pedagogy',
    summary:
      'Recognized for curriculum innovation and student mentorship across [Course Level] seminars.',
    details: [
      'Citation: “[Insert official award citation placeholder]”.',
      'Evaluated by [Academic Committee Name].',
      'Associated course: [Course Code & Title].',
    ],
    verificationLabel: 'Institutional Record',
    verificationUrl: 'https://example.edu/awards/record-01',
  },
  {
    id: 'ach-2',
    title: '[Best Paper / Scholarly Distinction Placeholder]',
    issuer: '[Academic Society / Conference Program Committee]',
    year: '[Year-2]',
    category: 'Research',
    summary:
      'Selected among peer-reviewed submissions for methodological rigor and scholarly contribution.',
    details: [
      'Manuscript: “[Publication Title Placeholder]”.',
      'Presented at [Conference Name, Location].',
      'Track: [Conference Track Name].',
    ],
    verificationLabel: 'Proceedings Link',
    verificationUrl: 'https://doi.org/',
  },
  {
    id: 'ach-3',
    title: '[Research Fellowship / Grant Award Placeholder]',
    issuer: '[Funding Agency / Research Foundation]',
    year: '[Year-3]',
    category: 'Fellowship',
    summary:
      'Competitive academic fellowship supporting investigation into [Research Theme].',
    details: [
      'Grant / Fellowship Code: [Grant Reference ID].',
      'Duration: [Duration Placeholder].',
      'Primary deliverable: [Open Dataset / Monograph / Prototype].',
    ],
    verificationLabel: 'Registry Entry',
    verificationUrl: 'https://example.edu/grants/record-03',
  },
  {
    id: 'ach-4',
    title: '[Editorial / Academic Service Distinction]',
    issuer: '[Journal Editorial Board / Association]',
    year: '[Year-4]',
    category: 'Service',
    summary:
      'Recognized for sustained peer review contributions and program committee leadership.',
    details: [
      'Role: [Associate Editor / Program Committee Member].',
      'Service period: [Years Placeholder].',
    ],
    verificationLabel: 'Board Roster',
    verificationUrl: 'https://example.edu/service/record-04',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-1',
    code: 'CERT-01',
    title: '[Academic Pedagogy & Curriculum Design Credential]',
    issuer: '[Center for Teaching & Learning / Accrediting Body]',
    issuedDate: '[Month Year]',
    credentialId: '[ID-PLACEHOLDER-001]',
    domain: 'Higher Education Pedagogy',
    summary:
      'Formal credential covering backward course design, inclusive assessment rubrics, and research-integrated instruction.',
    competenciesCovered: [
      'Outcome-based syllabus architecture',
      'Formative & summative evaluation design',
      'Seminar facilitation & studio critique',
    ],
    verificationUrl: 'https://example.edu/verify/cert-01',
  },
  {
    id: 'cert-2',
    code: 'CERT-02',
    title: '[Research Ethics & Responsible Conduct of Research]',
    issuer: '[Institutional Review Board / Ethics Consortium]',
    issuedDate: '[Month Year]',
    credentialId: '[ID-PLACEHOLDER-002]',
    domain: 'Research Governance',
    summary:
      'Certification in human-subjects protocol ethics, data stewardship, authorship standards, and reproducible research governance.',
    competenciesCovered: [
      'IRB protocol preparation & consent design',
      'Data anonymization & archival compliance',
      'Peer review & publication ethics',
    ],
    verificationUrl: 'https://example.edu/verify/cert-02',
  },
  {
    id: 'cert-3',
    code: 'CERT-03',
    title: '[Specialized Technical / Analytical Certification]',
    issuer: '[Professional Institute / Consortium]',
    issuedDate: '[Month Year]',
    credentialId: '[ID-PLACEHOLDER-003]',
    domain: '[Technical / Domain Method]',
    summary:
      'Applied methodological credential validating proficiency in [Analytical Technique / Laboratory Tooling].',
    competenciesCovered: [
      '[Methodological Competency 1]',
      '[Methodological Competency 2]',
      '[Validation & Calibration]',
    ],
    verificationUrl: 'https://example.edu/verify/cert-03',
  },
  {
    id: 'cert-4',
    code: 'CERT-04',
    title: '[Doctoral Supervision & Academic Mentorship Workshop]',
    issuer: '[Graduate School / Academic Consortium]',
    issuedDate: '[Month Year]',
    credentialId: '[ID-PLACEHOLDER-004]',
    domain: 'Graduate Advising',
    summary:
      'Completed formal faculty training on thesis milestone planning, constructive feedback, and doctoral candidate well-being.',
    competenciesCovered: [
      'Thesis milestone & candidacy frameworks',
      'Conflict resolution & advising compacts',
      'Career readiness mentorship',
    ],
    verificationUrl: 'https://example.edu/verify/cert-04',
  },
];

/**
 * NOTE: Set numeric `value` once real, verified metrics are available.
 * Keeping `value: null` prevents invented academic statistics while letting
 * the UI display clean editable placeholders.
 */
export const IMPACT_METRIC_SLOTS: ImpactMetricSlot[] = [
  {
    id: 'met-citations',
    label: 'Total Citations',
    value: null,
    placeholder: '[Enter Citations]',
    unit: 'Verified Index',
    note: 'Connect Google Scholar / ORCID count in portfolioData.ts',
  },
  {
    id: 'met-hindex',
    label: 'h-index',
    value: null,
    placeholder: '[Enter h-index]',
    unit: 'Bibliometric',
    note: 'Update from verified Scopus / Scholar profile',
  },
  {
    id: 'met-years',
    label: 'Academic Tenure',
    value: null,
    placeholder: '[Enter Years]',
    unit: 'Years Active',
    note: 'Combined teaching & research appointment years',
  },
  {
    id: 'met-advisees',
    label: 'Students Mentored',
    value: null,
    placeholder: '[Enter Count]',
    unit: 'UG / PG / PhD',
    note: 'Verified thesis & directed-study advisees',
  },
];

export const ACADEMIC_MILESTONE_VISUALIZATION: AcademicMilestoneDatum[] = [
  {
    period: '[Phase 01]',
    label: 'Doctoral Foundation',
    focus: 'Core Theory & Dissertation',
    activityLevel: 35,
  },
  {
    period: '[Phase 02]',
    label: 'Postdoctoral Research',
    focus: 'Collaborative Methods & Prototypes',
    activityLevel: 55,
  },
  {
    period: '[Phase 03]',
    label: 'Faculty Appointment',
    focus: 'Lab Launch & UG/PG Teaching',
    activityLevel: 75,
  },
  {
    period: '[Phase 04]',
    label: 'Current Research Program',
    focus: 'Interdisciplinary Synthesis & Advising',
    activityLevel: 95,
  },
];
