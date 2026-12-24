export type RoutePath =
  | '/'
  | '/about'
  | '/career'
  | '/research'
  | '/publications'
  | '/projects'
  | '/teaching'
  | '/achievements'
  | '/certifications'
  | '/impact'
  | '/contact';

export interface RouteMeta {
  path: RoutePath;
  label: string;
  shortLabel: string;
  code: string;
  description: string;
  shortcut: string;
}

export interface ProfileData {
  name: string;
  title: string;
  department: string;
  university: string;
  location: string;
  orcidPlaceholder: string;
  emailPlaceholder: string;
  officeRoom: string;
  officeHours: string;
  availabilityStatus: string;
  tagline: string;
  portraitCaption: string;
  blueprintCode: string;
  biography: string[];
  academicProfile: { label: string; value: string }[];
  researchExpertise: {
    id: string;
    title: string;
    summary: string;
    keywords: string[];
  }[];
  competencies: {
    category: string;
    items: string[];
  }[];
  philosophy: {
    quote: string;
    pillars: { title: string; description: string }[];
  };
  socialLinks: {
    id: string;
    label: string;
    handle: string;
    url: string;
  }[];
}

export interface CareerMilestone {
  id: string;
  kind: 'career' | 'education';
  roleOrDegree: string;
  institution: string;
  location: string;
  period: string;
  summary: string;
  details: string[];
  focusArea: string;
  statusTag: string;
}

export type GraphNodeType = 'domain' | 'publication' | 'course' | 'project';

export interface ResearchNode {
  id: string;
  label: string;
  type: GraphNodeType;
  x: number;
  y: number;
  code: string;
  summary: string;
  tags: string[];
  linkedRoute: RoutePath;
  linkedItemId?: string;
}

export interface ResearchEdge {
  source: string;
  target: string;
  relation: string;
}

export type PublicationCategory =
  | 'Journal Article'
  | 'Conference Paper'
  | 'Book Chapter'
  | 'Preprint / Working Paper';

export type CitationStyle = 'APA' | 'IEEE' | 'MLA' | 'BibTeX';

export interface PublicationItem {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: string;
  category: PublicationCategory;
  doi: string;
  doiUrl: string;
  abstract: string;
  keywords: string[];
  citationsPlaceholder: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  domain: string;
  status: 'Active' | 'Completed' | 'In Review';
  timeframe: string;
  summary: string;
  methodology: string[];
  outcomes: string[];
  toolsAndStack: string[];
  demoUrl: string;
  repositoryUrl: string;
}

export type CourseLevel = 'UG' | 'PG' | 'Doctoral';

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  level: CourseLevel;
  term: string;
  credits: string;
  prerequisites: string;
  overview: string;
  learningOutcomes: string[];
  syllabusModules: {
    module: string;
    title: string;
    topics: string[];
  }[];
}

export interface MentorshipTrack {
  id: string;
  level: string;
  title: string;
  focus: string;
  expectations: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  summary: string;
  details: string[];
  verificationLabel: string;
  verificationUrl: string;
}

export interface CertificationItem {
  id: string;
  code: string;
  title: string;
  issuer: string;
  issuedDate: string;
  credentialId: string;
  domain: string;
  summary: string;
  competenciesCovered: string[];
  verificationUrl: string;
}

export interface ImpactMetricSlot {
  id: string;
  label: string;
  value: number | null;
  placeholder: string;
  unit: string;
  note: string;
}

export interface AcademicMilestoneDatum {
  period: string;
  label: string;
  focus: string;
  activityLevel: number;
}
