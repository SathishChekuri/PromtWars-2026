import { CareerOSState, CareerPathOption } from '../types/careeros';

export const STUDENT_AVATAR_URL =
  '/src/assets/images/avatar_student_profile_1796307850170.jpg';

export const HERO_WORKSPACE_URL =
  '/src/assets/images/hero_careeros_workspace_1796307851478.jpg';

export const CAREER_PATH_OPTIONS: CareerPathOption[] = [
  {
    id: 'java-fullstack',
    title: 'Java Full Stack Developer',
    matchScore: 92,
    entryCompRange: '$88k – $118k / INR 12L – 22L',
    demandTrend: '+24% Enterprise & Fintech Hiring',
    timeToReadyWeeks: 14,
    coreStack: ['Java 21', 'Spring Boot 3', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
    gapSkills: ['Distributed Caching (Redis)', 'Spring Security JWT', 'Kubernetes Basics'],
    summary:
      'Build resilient microservices with Spring Boot and type-safe React frontends for fintech, SaaS, and cloud platforms.',
  },
  {
    id: 'backend-systems',
    title: 'Backend Platform Engineer',
    matchScore: 84,
    entryCompRange: '$94k – $126k / INR 14L – 25L',
    demandTrend: '+21% Cloud Infrastructure Roles',
    timeToReadyWeeks: 18,
    coreStack: ['Java / Go', 'Kafka', 'PostgreSQL', 'Redis', 'gRPC', 'Terraform'],
    gapSkills: ['Event-Driven Messaging', 'Query Optimization', 'Observability'],
    summary:
      'Architect high-throughput APIs, asynchronous pipelines, and fault-tolerant storage systems at scale.',
  },
  {
    id: 'product-fullstack',
    title: 'Product Full Stack Engineer',
    matchScore: 79,
    entryCompRange: '$85k – $115k / INR 10L – 20L',
    demandTrend: '+19% High-Growth Startups',
    timeToReadyWeeks: 12,
    coreStack: ['TypeScript', 'React', 'Next.js', 'Node.js / Java', 'PostgreSQL', 'Tailwind'],
    gapSkills: ['End-to-End Testing', 'Web Accessibility', 'Edge Caching'],
    summary:
      'Own end-to-end user experiences from schema design and REST/GraphQL endpoints to responsive interfaces.',
  },
  {
    id: 'ai-application',
    title: 'AI Application Engineer',
    matchScore: 75,
    entryCompRange: '$96k – $132k / INR 15L – 26L',
    demandTrend: '+38% Applied AI Teams',
    timeToReadyWeeks: 16,
    coreStack: ['TypeScript', 'Python / Java', 'Gemini API', 'Vector Search', 'React', 'Evaluation'],
    gapSkills: ['Prompt Evaluation Suites', 'RAG Architecture', 'Streaming Tool Calls'],
    summary:
      'Integrate foundation models into deterministic production workflows, agentic tools, and user-facing apps.',
  },
];

export const RECOMMENDED_PROJECT_TEMPLATES = [
  {
    title: 'Idempotent Ledger & Payment API',
    summary:
      'Double-entry transaction service built with Spring Boot 3, PostgreSQL ACID locks, and idempotency keys.',
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'Docker'],
    milestones: [
      'Design double-entry schema and Flyway migrations',
      'Implement idempotency key middleware with Redis',
      'Add Testcontainers integration suite & OpenAPI docs',
      'Deploy containerized service and attach README architecture diagram',
    ],
  },
  {
    title: 'Real-Time Hackathon Team Matcher',
    summary:
      'Full-stack matching platform pairing engineers by stack complementarity with Spring WebSockets and React.',
    stack: ['Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Tailwind'],
    milestones: [
      'Build JWT authentication and role profile API',
      'Create compatibility scoring endpoint',
      'Implement live team room UI in React + TypeScript',
      'Ship live demo and record walkthrough',
    ],
  },
  {
    title: 'Distributed Rate Limiter & Telemetry Console',
    summary:
      'Token-bucket gateway filter protecting REST endpoints with live request latency visualization.',
    stack: ['Java 21', 'Spring Cloud Gateway', 'Redis', 'React', 'Recharts'],
    milestones: [
      'Implement sliding-window Lua script in Redis',
      'Expose actuator metrics and Prometheus endpoint',
      'Build real-time Recharts throughput console',
    ],
  },
];

export const INTERVIEW_PREP_BANK = [
  {
    id: 'int-1',
    topic: 'Spring Boot & Dependency Injection',
    question: 'Explain how Spring Boot resolves circular dependencies and why constructor injection is preferred over field injection.',
    keyPoints: [
      'Constructor injection enforces immutability (`final` fields) and explicit required dependencies.',
      'Makes unit testing trivial without needing reflection or a Spring container.',
      'Surfaces circular dependencies early at startup rather than hiding architectural coupling.',
    ],
  },
  {
    id: 'int-2',
    topic: 'Database Transactions & Concurrency',
    question: 'How do you prevent race conditions when two concurrent requests debit the same wallet balance in PostgreSQL?',
    keyPoints: [
      'Use pessimistic locking (`SELECT ... FOR UPDATE`) or optimistic locking with a `@Version` column in JPA.',
      'Combine with an idempotency key table constrained by a unique index.',
      'Keep transaction boundaries short to avoid connection pool exhaustion.',
    ],
  },
  {
    id: 'int-3',
    topic: 'React Rendering & State Architecture',
    question: 'When should state live in React Context vs. local component state vs. URL search parameters?',
    keyPoints: [
      'Local state for isolated UI controls (modals, form inputs).',
      'URL params for shareable filters, pagination, and active views.',
      'Context for cross-module shared application state like user profile, preferences, and synced workspace data.',
    ],
  },
  {
    id: 'int-4',
    topic: 'REST API Design & Security',
    question: 'Compare stateless JWT authentication vs. opaque server-side sessions for a full-stack SaaS.',
    keyPoints: [
      'JWT enables stateless verification across microservices; requires short expiry + refresh token rotation.',
      'Opaque sessions allow instant server-side revocation via Redis lookup.',
      'Always store sensitive tokens in HttpOnly, Secure, SameSite cookies rather than plain localStorage in production.',
    ],
  },
];

export const INITIAL_CAREEROS_STATE: CareerOSState = {
  profile: {
    name: 'Aarav Mehta',
    email: 'aarav.mehta@careeros.dev',
    headline: 'Final-Year CS Undergrad · Java Full Stack Builder',
    targetRole: 'Java Full Stack Developer',
    targetTimeline: '16 Weeks to Internship Ready',
    university: 'IIIT Hyderabad',
    graduationYear: '2027',
    location: 'Hyderabad, India (Open to Remote)',
    bio: 'Computer Science student focused on resilient Spring Boot microservices, PostgreSQL data modeling, and clean React + TypeScript product interfaces.',
    githubUrl: 'https://github.com/aaravmehta-dev',
    linkedinUrl: 'https://linkedin.com/in/aaravmehta-dev',
    portfolioUrl: 'https://aaravmehta.dev',
    avatarUrl: STUDENT_AVATAR_URL,
    signedIn: false,
    assessmentAnswers: {
      preferredFocus: 'Backend Architecture',
      weeklyHours: 16,
      experienceLevel: 'Intermediate',
    },
    experience: [
      {
        id: 'exp-1',
        title: 'Software Engineering Intern (Backend)',
        organization: 'FinGrid Labs (Demo Record)',
        period: 'May 2026 – Jul 2026',
        bullets: [
          'Built Spring Boot REST endpoints for merchant settlement reconciliation, cutting batch latency by 34%.',
          'Added PostgreSQL composite indexes and Flyway migrations across 120k+ test ledger records.',
        ],
      },
    ],
  },
  skills: [
    { id: 'sk-java', name: 'Core Java 21 & Streams', category: 'Backend', current: 82, target: 90 },
    { id: 'sk-spring', name: 'Spring Boot & Security', category: 'Backend', current: 68, target: 88 },
    { id: 'sk-sql', name: 'PostgreSQL & JPA Modeling', category: 'Data & SQL', current: 74, target: 85 },
    { id: 'sk-react', name: 'React & TypeScript', category: 'Frontend', current: 76, target: 85 },
    { id: 'sk-docker', name: 'Docker & CI/CD', category: 'DevOps & Cloud', current: 54, target: 80 },
    { id: 'sk-dsa', name: 'DSA & System Design', category: 'CS Fundamentals', current: 71, target: 88 },
  ],
  roadmapPhases: [
    {
      id: 'phase-1',
      phaseNumber: 1,
      title: 'Core Java 21 & Object-Oriented Engineering',
      timeline: 'Weeks 1 – 3',
      summary: 'Master modern Java collections, concurrency primitives, streams, and unit testing with JUnit 5.',
      tasks: [
        {
          id: 'rm-1',
          title: 'Build thread-safe LRU Cache using Java Generics & ReentrantLock',
          description: 'Implement O(1) get/put with full JUnit 5 concurrency tests.',
          estimatedHours: 4,
          completed: true,
          skillCategory: 'Backend',
          completedAt: '2026-11-18',
        },
        {
          id: 'rm-2',
          title: 'Refactor imperative loops with Java Streams & Optional',
          description: 'Practice groupingBy, partitioningBy, and custom collectors on transaction datasets.',
          estimatedHours: 3,
          completed: true,
          skillCategory: 'Backend',
          completedAt: '2026-11-21',
        },
        {
          id: 'rm-3',
          title: 'Solve 15 Graph & Sliding Window DSA problems in Java',
          description: 'Focus on BFS/DFS, Dijkstra, and monotonic queue patterns.',
          estimatedHours: 8,
          completed: true,
          skillCategory: 'CS Fundamentals',
          completedAt: '2026-11-25',
        },
      ],
    },
    {
      id: 'phase-2',
      phaseNumber: 2,
      title: 'Spring Boot 3, REST APIs & PostgreSQL',
      timeline: 'Weeks 4 – 8',
      summary: 'Design layered backend services with validation, exception handling, JPA relations, and JWT security.',
      tasks: [
        {
          id: 'rm-4',
          title: 'Implement global @RestControllerAdvice error envelope',
          description: 'Standardize RFC 7807 ProblemDetail payloads for validation and domain errors.',
          estimatedHours: 3,
          completed: true,
          skillCategory: 'Backend',
          completedAt: '2026-11-29',
        },
        {
          id: 'rm-5',
          title: 'Configure Spring Security 6 with stateless JWT + Refresh Rotation',
          description: 'Add role-based route guards and BCrypt password hashing.',
          estimatedHours: 6,
          completed: false,
          skillCategory: 'Backend',
        },
        {
          id: 'rm-6',
          title: 'Eliminate N+1 queries with EntityGraph & Flyway migrations',
          description: 'Inspect Hibernate SQL logs and optimize join fetch queries in PostgreSQL.',
          estimatedHours: 5,
          completed: false,
          skillCategory: 'Data & SQL',
        },
      ],
    },
    {
      id: 'phase-3',
      phaseNumber: 3,
      title: 'React, TypeScript & Full-Stack Integration',
      timeline: 'Weeks 9 – 12',
      summary: 'Connect Spring Boot APIs to responsive, accessible React TypeScript interfaces with optimistic state.',
      tasks: [
        {
          id: 'rm-7',
          title: 'Build typed API client with AbortController & error boundaries',
          description: 'Share DTO interfaces and handle token expiration gracefully.',
          estimatedHours: 4,
          completed: true,
          skillCategory: 'Frontend',
          completedAt: '2026-12-01',
        },
        {
          id: 'rm-8',
          title: 'Implement accessible data table with URL-synced sorting & filters',
          description: 'Keyboard navigation, empty states, and skeleton loading states.',
          estimatedHours: 5,
          completed: false,
          skillCategory: 'Frontend',
        },
      ],
    },
    {
      id: 'phase-4',
      phaseNumber: 4,
      title: 'Docker, Redis Caching & Interview Readiness',
      timeline: 'Weeks 13 – 16',
      summary: 'Containerize services, add Redis caching, run Testcontainers, and prepare system design interviews.',
      tasks: [
        {
          id: 'rm-9',
          title: 'Write multi-stage Dockerfile & Docker Compose for Spring + Postgres + Redis',
          description: 'Reduce image size below 220MB using Eclipse Temurin JRE Alpine.',
          estimatedHours: 4,
          completed: false,
          skillCategory: 'DevOps & Cloud',
        },
        {
          id: 'rm-10',
          title: 'Complete 2 mock System Design drills (Rate Limiter & URL Shortener)',
          description: 'Document capacity estimation, schema partitioning, and caching strategies.',
          estimatedHours: 4,
          completed: false,
          skillCategory: 'CS Fundamentals',
        },
      ],
    },
  ],
  todayTasks: [
    {
      id: 'td-1',
      title: 'Complete Spring Security 6 JWT filter chain exercise',
      category: 'Roadmap · Phase 2',
      durationLabel: '60 min',
      completed: false,
      linkedRoadmapTaskId: 'rm-5',
    },
    {
      id: 'td-2',
      title: 'Solve "Merge K Sorted Lists" in Java with PriorityQueue',
      category: 'Practice · DSA',
      durationLabel: '35 min',
      completed: true,
    },
    {
      id: 'td-3',
      title: 'Push Flyway migration script for Event Ticket Booking project',
      category: 'Project Milestone',
      durationLabel: '45 min',
      completed: false,
    },
  ],
  weeklyActivity: [
    { day: 'Mon', hours: 2.5, tasksCompleted: 3 },
    { day: 'Tue', hours: 1.8, tasksCompleted: 2 },
    { day: 'Wed', hours: 3.2, tasksCompleted: 4 },
    { day: 'Thu', hours: 2.1, tasksCompleted: 2 },
    { day: 'Fri', hours: 3.6, tasksCompleted: 5 },
    { day: 'Sat', hours: 4.0, tasksCompleted: 4 },
    { day: 'Sun', hours: 1.5, tasksCompleted: 2 },
  ],
  learningResources: [
    {
      id: 'lr-1',
      title: 'Spring Boot 3 Production Architecture Guide',
      provider: 'Spring Academy',
      category: 'Spring Boot',
      duration: '2h 15m',
      level: 'Intermediate',
      summary: 'Controller-service-repository boundaries, DTO mapping, and transactional integrity.',
      url: 'https://spring.io/guides',
      completed: true,
    },
    {
      id: 'lr-2',
      title: 'PostgreSQL Indexing & Query Planner Deep Dive',
      provider: 'Use The Index, Luke',
      category: 'Databases',
      duration: '1h 40m',
      level: 'Intermediate',
      summary: 'B-Tree composite indexes, EXPLAIN ANALYZE diagnostics, and N+1 elimination.',
      url: 'https://use-the-index-luke.com',
      completed: false,
    },
    {
      id: 'lr-3',
      title: 'Java 21 Virtual Threads & Structured Concurrency',
      provider: 'Dev.java',
      category: 'Core Java',
      duration: '1h 10m',
      level: 'Advanced',
      summary: 'High-throughput blocking I/O scaling with Project Loom virtual threads.',
      url: 'https://dev.java',
      completed: false,
    },
    {
      id: 'lr-4',
      title: 'TypeScript Patterns for React Enterprise Apps',
      provider: 'Total TypeScript',
      category: 'React & TS',
      duration: '1h 50m',
      level: 'Intermediate',
      summary: 'Discriminated unions, generic hooks, and type-safe API response handling.',
      url: 'https://react.dev',
      completed: true,
    },
    {
      id: 'lr-5',
      title: 'Designing Idempotent Distributed APIs',
      provider: 'System Design Primer',
      category: 'System Design',
      duration: '55m',
      level: 'Advanced',
      summary: 'Preventing duplicate writes under retries, timeouts, and partial network failures.',
      url: 'https://github.com/donnemartin/system-design-primer',
      completed: false,
    },
  ],
  codingChallenges: [
    {
      id: 'cc-1',
      title: 'Thread-Safe Token Bucket Rate Limiter (Java)',
      category: 'Core Java',
      difficulty: 'Medium',
      prompt:
        'Implement `allowRequest(String clientId)` using `ConcurrentHashMap` and atomic timestamp refill so each client receives 5 requests per second.',
      starterCode: `public class RateLimiter {
  private final int capacity = 5;
  private final ConcurrentHashMap<String, Bucket> buckets = new ConcurrentHashMap<>();

  public boolean allowRequest(String clientId) {
    // Refill tokens based on elapsed time and consume 1 token atomically
    return false;
  }
}`,
      expectedKeywords: ['compute', 'synchronized', 'nanoTime', 'Math.min'],
      solutionExplanation:
        'Use `buckets.compute(clientId, ...)` or synchronize on the per-client `Bucket` instance so token refill and decrement execute atomically without global lock contention.',
      solved: false,
    },
    {
      id: 'cc-2',
      title: 'Spring JPA Optimistic Locking Handler',
      category: 'Spring Boot',
      difficulty: 'Medium',
      prompt:
        'Add `@Version` optimistic locking on a `SeatInventory` entity and handle `ObjectOptimisticLockingFailureException` cleanly.',
      starterCode: `@Entity
public class SeatInventory {
  @Id
  private Long id;
  private int availableSeats;
  // Add version field for optimistic locking
}`,
      expectedKeywords: ['@Version', 'Long version', 'Transactional'],
      solutionExplanation:
        'Annotate a `Long version` field with `@Version` inside `@Entity`. Hibernate increments it on every update and rejects stale writes with `ObjectOptimisticLockingFailureException`.',
      solved: true,
    },
    {
      id: 'cc-3',
      title: 'Debounced Search Hook in TypeScript',
      category: 'React & TS',
      difficulty: 'Easy',
      prompt:
        'Write a generic `useDebounce<T>(value: T, delayMs: number): T` hook that cleans up pending timers on unmount.',
      starterCode: `export function useDebounce<T>(value: T, delayMs: number): T {
  // Maintain debounced state and clearTimeout in cleanup
  return value;
}`,
      expectedKeywords: ['useState', 'useEffect', 'setTimeout', 'clearTimeout'],
      solutionExplanation:
        'Store `debouncedValue` in `useState`, schedule `setTimeout` inside `useEffect`, and return `() => clearTimeout(timer)` to prevent stale updates.',
      solved: false,
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'PulsePay — Idempotent Settlement Engine',
      summary:
        'Double-entry merchant ledger API with Spring Boot 3, PostgreSQL row locks, and automated reconciliation reports.',
      status: 'Shipped',
      stack: ['Java 21', 'Spring Boot 3', 'PostgreSQL', 'Docker', 'JUnit 5'],
      githubUrl: 'https://github.com/aaravmehta-dev/pulsepay-ledger',
      deployUrl: 'https://pulsepay-demo.vercel.app',
      createdAt: '2026-10-14',
      milestones: [
        { id: 'pm-1', title: 'PostgreSQL double-entry schema & Flyway setup', done: true },
        { id: 'pm-2', title: 'Idempotency key validation filter', done: true },
        { id: 'pm-3', title: 'Testcontainers integration test suite', done: true },
      ],
    },
    {
      id: 'proj-2',
      title: 'StagePass — Concurrent Ticket Booking Platform',
      summary:
        'High-concurrency seat reservation engine preventing double bookings using Redis distributed locks and React live seat map.',
      status: 'In Progress',
      stack: ['Spring Boot', 'Redis', 'PostgreSQL', 'React', 'TypeScript'],
      githubUrl: 'https://github.com/aaravmehta-dev/stagepass-booking',
      deployUrl: '',
      createdAt: '2026-11-22',
      milestones: [
        { id: 'pm-4', title: 'Seat hold TTL mechanism in Redis (5 min lock)', done: true },
        { id: 'pm-5', title: 'Spring Security JWT checkout endpoints', done: false },
        { id: 'pm-6', title: 'Interactive React seat grid & optimistic checkout', done: false },
      ],
    },
  ],
  opportunities: [
    {
      id: 'opp-1',
      title: 'Google Cloud & AI Developer Hackathon 2026 (Demo)',
      organizer: 'Google Developer Groups',
      type: 'Hackathon',
      deadline: 'Dec 18, 2026',
      location: 'Online · Global',
      outcome: '$15,000 Prize Pool & Mentorship',
      url: 'https://developers.google.com',
      description:
        'Build practical developer tools or career productivity platforms powered by Gemini models and Cloud Run.',
      focusAreas: ['Gemini API', 'Full Stack', 'Cloud Run'],
      bookmarked: true,
    },
    {
      id: 'opp-2',
      title: 'SpringOne Student Microservices Challenge (Demo)',
      organizer: 'VMware Tanzu / Spring Community',
      type: 'Competition',
      deadline: 'Jan 09, 2027',
      location: 'Remote',
      outcome: 'Spring Certification Vouchers & Showcase',
      url: 'https://spring.io',
      description:
        'Submit a production-grade Spring Boot 3 service demonstrating observability, clean domain modeling, and container readiness.',
      focusAreas: ['Java 21', 'Spring Boot 3', 'Observability'],
      bookmarked: false,
    },
    {
      id: 'opp-3',
      title: 'Google Summer of Code — Apache & CNCF Prep Cohort (Demo)',
      organizer: 'Open Source Collective',
      type: 'Open Source',
      deadline: 'Jan 24, 2027',
      location: 'Remote',
      outcome: 'Stipend + Maintainer Mentorship',
      url: 'https://summerofcode.withgoogle.com',
      description:
        'Guided first-PR bootcamp targeting Java and TypeScript open-source repositories ahead of GSoC 2027 proposals.',
      focusAreas: ['Open Source', 'Java', 'TypeScript'],
      bookmarked: true,
    },
    {
      id: 'opp-4',
      title: 'Distributed Systems & PostgreSQL Performance Workshop (Demo)',
      organizer: 'Systems Engineering Guild',
      type: 'Workshop',
      deadline: 'Dec 12, 2026',
      location: 'Live Virtual Lab',
      outcome: 'Hands-on Benchmark Certificate',
      url: 'https://postgresql.org',
      description:
        'Interactive 3-hour lab analyzing lock contention, connection pooling with HikariCP, and slow query plans.',
      focusAreas: ['PostgreSQL', 'Performance', 'HikariCP'],
      bookmarked: false,
    },
  ],
  internships: [
    {
      id: 'job-1',
      role: 'Software Engineering Intern — Java & Cloud',
      company: 'Atlassian (Demo Listing)',
      location: 'Bengaluru / Remote',
      workMode: 'Hybrid',
      stipend: 'INR 1,10,000 / mo',
      deadline: 'Dec 22, 2026',
      matchScore: 91,
      skills: ['Java 21', 'Spring Boot', 'PostgreSQL', 'REST APIs', 'React'],
      description:
        'Join the Cloud Platform workflow team building high-reliability Java microservices and developer-facing React telemetry consoles.',
      saved: true,
      status: 'Interviewing',
      appliedDate: '2026-11-24',
      notes: 'Completed OA (2/2 optimal). System design round scheduled next Tuesday.',
    },
    {
      id: 'job-2',
      role: 'Full Stack Developer Intern (Spring + React)',
      company: 'Razorpay (Demo Listing)',
      location: 'Bengaluru, India',
      workMode: 'Hybrid',
      stipend: 'INR 95,000 / mo',
      deadline: 'Dec 30, 2026',
      matchScore: 88,
      skills: ['Java', 'Spring Boot', 'Redis', 'TypeScript', 'PostgreSQL'],
      description:
        'Work on merchant payout dashboards and idempotent payment processing APIs.',
      saved: true,
      status: 'Applied',
      appliedDate: '2026-11-29',
      notes: 'Submitted with PulsePay ledger project link.',
    },
    {
      id: 'job-3',
      role: 'Backend Engineering Intern — Payments Core',
      company: 'Stripe (Demo Listing)',
      location: 'Remote (APAC / Global)',
      workMode: 'Remote',
      stipend: '$7,800 / mo',
      deadline: 'Jan 14, 2027',
      matchScore: 82,
      skills: ['Java / Ruby', 'Distributed Systems', 'SQL', 'API Design'],
      description:
        'Design fault-tolerant financial ledger services and automated reconciliation checks.',
      saved: false,
      status: 'Saved',
      notes: 'Review idempotency and double-entry accounting patterns before applying.',
    },
    {
      id: 'job-4',
      role: 'Associate Software Engineer — Platform',
      company: 'Postman (Demo Listing)',
      location: 'Bengaluru / Remote',
      workMode: 'Remote',
      stipend: 'INR 85,000 / mo',
      deadline: 'Jan 20, 2027',
      matchScore: 85,
      skills: ['TypeScript', 'React', 'Node.js / Java', 'OpenAPI'],
      description:
        'Contribute to API testing workspaces, schema validation engines, and collaborative developer workflows.',
      saved: false,
      status: 'Not Applied',
    },
  ],
  aiMessages: [
    {
      id: 'ai-welcome',
      role: 'assistant',
      content:
        'Welcome back, Aarav. Based on your CareerOS profile, you are 50% through your Java Full Stack roadmap with strong Core Java and React fundamentals. Your highest-leverage next step before the Atlassian interview is finishing Spring Security JWT rotation and shipping the checkout flow in StagePass.',
      timestamp: '09:15',
      provider: 'demo',
      suggestedActions: [
        {
          type: 'today_task',
          title: 'Practice Spring Security 6 JWT Filter Chain',
          description: 'Implement OncePerRequestFilter and refresh token rotation.',
          category: 'Roadmap · Phase 2',
        },
        {
          type: 'project',
          title: 'Distributed Rate Limiter Console',
          description: 'Redis sliding-window filter with live Recharts throughput view.',
          category: 'Java 21 · Redis · React',
        },
      ],
    },
  ],
};
