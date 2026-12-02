export type SubjectCategory = 'Core' | 'Elective' | 'Laboratory';

export interface Subject {
  id: string;
  code: string;
  name: string;
  shortName: string;
  category: SubjectCategory;
  semester: number;
  scheme: string;
  credits: number;
  description: string;
  vtugoUrl: string;
  coverImage?: string;
  unitLabel: 'Module' | 'Experiment';
  totalUnits: number;
}

export interface TopicNote {
  id: string;
  number: string;
  title: string;
  summary: string;
  explanation: string[];
  definitions: { term: string; definition: string }[];
  terminology: string[];
  derivations?: { title: string; steps: string[] }[];
  workedExample?: {
    problem: string;
    solutionSteps: string[];
    answer: string;
  };
  applications: string[];
  examTips: string[];
}

export interface DiagramSpec {
  id: string;
  topicId: string;
  title: string;
  type:
    | 'Block Diagram'
    | 'Signal Flow'
    | 'Waveform & Graph'
    | 'System Architecture'
    | 'Circuit & Hardware'
    | 'Flowchart & Tree'
    | 'Mathematical Plot';
  caption: string;
  labels: string[];
  kind: 'svg' | 'image';
  diagramKey?: string;
  imageUrl?: string;
  attribution: string;
}

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  plainText: string;
  variables: { symbol: string; meaning: string }[];
  explanation: string;
  application: string;
}

export interface ExamQuestion {
  id: string;
  marks: 2 | 5 | 10;
  type: 'Short Answer' | 'Derivation' | 'Diagram-Based' | 'Numerical' | 'Long Essay';
  question: string;
  answerOutline: string[];
}

export interface MCQItem {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface StudyResource {
  id: string;
  title: string;
  kind: 'Authorized PDF' | 'Reference Book' | 'Video Lecture' | 'External Link' | 'Previous Year Paper';
  description: string;
  url: string;
  attribution: string;
  isUploadedFile?: boolean;
}

export type VerificationStatus =
  | 'Original PDF verified'
  | 'Text extraction verified'
  | 'Mathematical content verified'
  | 'Diagram extraction verified'
  | 'Ready to publish'
  | 'Verification required';

export interface VerificationReport {
  sourceTextChars: number;
  extractedTextChars: number;
  paragraphOrderVerified: boolean;
  mathExpressionsVerified: boolean;
  numericValuesVerified: boolean;
  specialCharsVerified: boolean;
  tableContentVerified: boolean;
  diagramLabelsVerified: boolean;
  missingOrDuplicatedDetected: boolean;
  checkedAt: string;
  notes?: string;
}

export interface VerbatimPdfLine {
  text: string;
  kind: 'heading' | 'subheading' | 'formula' | 'keyword' | 'normal' | 'table';
}

export interface VerbatimPdfPage {
  pageNumber: number;
  rawText: string;
  lines: VerbatimPdfLine[];
  extractionMethod: 'pdf-text' | 'ocr-tesseract' | 'scanned-image-fallback';
  ocrConfidence?: number;
  fallbackImageUrl?: string;
  extractedDiagramUrls?: string[];
}

export interface ModuleData {
  id: string;
  subjectCode: string;
  moduleNumber: number;
  unitLabel: 'Module' | 'Experiment';
  title: string;
  introduction: string;
  vtugoUrl: string;
  sourcePdfUrl?: string;
  originalPdfStoragePath?: string;
  originalPdfFileName?: string;
  pageCount?: number;
  published?: boolean;
  verificationStatus?: VerificationStatus;
  verificationChecklist?: VerificationReport;
  sourceAttribution?: string;
  verbatimPages?: VerbatimPdfPage[];
  topics: TopicNote[];
  diagrams: DiagramSpec[];
  formulas: FormulaItem[];
  importantPoints: string[];
  examQuestions: ExamQuestion[];
  mcqs: MCQItem[];
  resources: StudyResource[];
  updatedAt?: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  usn?: string;
  role: 'student' | 'admin';
}

export interface UserProgressData {
  completedTopics: Record<string, string[]>; // key: `${subjectCode}:${moduleNumber}` -> topicIds[]
  bookmarkedTopics: Record<string, string[]>;
  bookmarkedPages?: Record<string, number[]>; // key: `${subjectCode}:${moduleNumber}` -> pageNumbers[]
}
