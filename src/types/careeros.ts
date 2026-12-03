export type AppRoute =
  | 'landing'
  | 'dashboard'
  | 'discover'
  | 'roadmap'
  | 'learn'
  | 'projects'
  | 'opportunities'
  | 'identity'
  | 'jobs'
  | 'agent';

export type SkillCategory =
  | 'Backend'
  | 'Frontend'
  | 'Data & SQL'
  | 'DevOps & Cloud'
  | 'CS Fundamentals';

export interface SkillMetric {
  id: string;
  name: string;
  category: SkillCategory;
  current: number;
  target: number;
}

export interface RoadmapTask {
  id: string;
  title: string;
  description: string;
  estimatedHours: number;
  completed: boolean;
  skillCategory: SkillCategory;
  completedAt?: string;
}

export interface RoadmapPhase {
  id: string;
  phaseNumber: number;
  title: string;
  timeline: string;
  summary: string;
  tasks: RoadmapTask[];
}

export interface TodayTask {
  id: string;
  title: string;
  category: string;
  durationLabel: string;
  completed: boolean;
  linkedRoadmapTaskId?: string;
}

export interface WeeklyActivityDay {
  day: string;
  hours: number;
  tasksCompleted: number;
}

export interface LearningResource {
  id: string;
  title: string;
  provider: string;
  category: 'Core Java' | 'Spring Boot' | 'React & TS' | 'Databases' | 'System Design';
  duration: string;
  level: 'Foundation' | 'Intermediate' | 'Advanced';
  summary: string;
  url: string;
  completed: boolean;
}

export interface CodingChallenge {
  id: string;
  title: string;
  category: 'Core Java' | 'Spring Boot' | 'React & TS' | 'Databases' | 'System Design';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  prompt: string;
  starterCode: string;
  expectedKeywords: string[];
  solutionExplanation: string;
  solved: boolean;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  done: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  status: 'Planning' | 'In Progress' | 'Shipped';
  stack: string[];
  githubUrl: string;
  deployUrl: string;
  milestones: ProjectMilestone[];
  createdAt: string;
}

export interface OpportunityItem {
  id: string;
  title: string;
  organizer: string;
  type: 'Hackathon' | 'Competition' | 'Workshop' | 'Open Source';
  deadline: string;
  location: string;
  outcome: string;
  url: string;
  description: string;
  focusAreas: string[];
  bookmarked: boolean;
}

export type ApplicationStatus = 'Not Applied' | 'Saved' | 'Applied' | 'Interviewing' | 'Offer';

export interface InternshipListing {
  id: string;
  role: string;
  company: string;
  location: string;
  workMode: 'Remote' | 'Hybrid' | 'On-site';
  stipend: string;
  deadline: string;
  matchScore: number;
  skills: string[];
  description: string;
  saved: boolean;
  status: ApplicationStatus;
  appliedDate?: string;
  notes?: string;
}

export interface CareerPathOption {
  id: string;
  title: string;
  matchScore: number;
  entryCompRange: string;
  demandTrend: string;
  timeToReadyWeeks: number;
  coreStack: string[];
  gapSkills: string[];
  summary: string;
}

export interface ExperienceEntry {
  id: string;
  title: string;
  organization: string;
  period: string;
  bullets: string[];
}

export interface UserProfile {
  name: string;
  email: string;
  headline: string;
  targetRole: string;
  targetTimeline: string;
  university: string;
  graduationYear: string;
  location: string;
  bio: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  avatarUrl: string;
  signedIn: boolean;
  assessmentAnswers: {
    preferredFocus: 'Backend Architecture' | 'Full Stack Product' | 'Cloud & Platform' | 'AI Systems';
    weeklyHours: number;
    experienceLevel: 'Beginner' | 'Intermediate' | 'Builder';
  };
  experience: ExperienceEntry[];
}

export interface AISuggestedAction {
  type: 'today_task' | 'roadmap_task' | 'project';
  title: string;
  description: string;
  category?: string;
  added?: boolean;
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  provider?: 'gemini' | 'demo';
  suggestedActions?: AISuggestedAction[];
}

export interface CareerOSState {
  profile: UserProfile;
  skills: SkillMetric[];
  roadmapPhases: RoadmapPhase[];
  todayTasks: TodayTask[];
  weeklyActivity: WeeklyActivityDay[];
  learningResources: LearningResource[];
  codingChallenges: CodingChallenge[];
  projects: ProjectItem[];
  opportunities: OpportunityItem[];
  internships: InternshipListing[];
  aiMessages: AIMessage[];
}
