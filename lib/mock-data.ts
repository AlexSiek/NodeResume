import type {
  User,
  SkillNode,
  SkillEdge,
  SkillGraphStats,
  JobAnalysis,
  Resume,
  CoverLetter,
  Application,
  ImportSource,
  ImportRecord,
  KpiCard,
  FunnelStep,
  SkillDemand,
  SectorResponse,
  AiInsight,
  WeeklyApplications,
  ActivityItem,
  NextAction,
  ConnectedAccount,
  LlmProvider,
} from "@/types";

// ── User ─────────────────────────────────────────────────────

export const mockUser: User = {
  id: "u1",
  name: "Alex Chen",
  email: "alex.chen@email.com",
  phone: "+1 (555) 234-5678",
  location: "San Francisco, CA",
  summary:
    "Full-stack engineer with 3+ years of experience building scalable web applications. Passionate about developer tools, data visualization, and human-centered AI interfaces.",
  avatarUrl: "",
  plan: "premium",
};

// ── Skill Graph ──────────────────────────────────────────────

export const mockSkillNodes: SkillNode[] = [
  { id: "sn1", label: "Python", type: "technical", proficiency: 85, source: "LinkedIn PDF Export", createdAt: "2024-09-15" },
  { id: "sn2", label: "React", type: "technical", proficiency: 90, source: "GitHub OAuth", createdAt: "2024-09-15" },
  { id: "sn3", label: "TypeScript", type: "technical", proficiency: 88, source: "GitHub OAuth", createdAt: "2024-09-15" },
  { id: "sn4", label: "Go", type: "technical", proficiency: 72, source: "resume.pdf", createdAt: "2024-09-16" },
  { id: "sn5", label: "PostgreSQL", type: "technical", proficiency: 78, source: "resume.pdf", createdAt: "2024-09-16" },
  { id: "sn6", label: "Docker", type: "technical", proficiency: 75, source: "GitHub OAuth", createdAt: "2024-09-17" },
  { id: "sn7", label: "AWS", type: "technical", proficiency: 70, source: "LinkedIn PDF Export", createdAt: "2024-09-17" },
  { id: "sn8", label: "Node.js", type: "technical", proficiency: 82, source: "GitHub OAuth", createdAt: "2024-09-15" },
  { id: "sn9", label: "React Native", type: "technical", proficiency: 65, source: "LinkedIn PDF Export", createdAt: "2024-09-18" },
  { id: "sn10", label: "Kubernetes", type: "technical", proficiency: 60, source: "LinkedIn PDF Export", createdAt: "2024-09-18" },
  { id: "sn11", label: "Terraform", type: "technical", proficiency: 55, source: "resume.pdf", createdAt: "2024-09-19" },
  { id: "sn12", label: "Redis", type: "technical", proficiency: 68, source: "GitHub OAuth", createdAt: "2024-09-19" },
  { id: "sn13", label: "SQL", type: "technical", proficiency: 85, source: "resume.pdf", createdAt: "2024-09-15" },
  { id: "sn14", label: "Tableau", type: "technical", proficiency: 50, source: "LinkedIn PDF Export", createdAt: "2024-09-20" },
  { id: "sn15", label: "Git", type: "technical", proficiency: 92, source: "GitHub OAuth", createdAt: "2024-09-15" },
  { id: "sn16", label: "HTML/CSS", type: "technical", proficiency: 90, source: "resume.pdf", createdAt: "2024-09-15" },
  { id: "sn17", label: "JavaScript", type: "technical", proficiency: 92, source: "GitHub OAuth", createdAt: "2024-09-15" },
  { id: "sn18", label: "Leadership", type: "soft", proficiency: 75, source: "resume.pdf", createdAt: "2024-09-16" },
  { id: "sn19", label: "Communication", type: "soft", proficiency: 80, source: "LinkedIn PDF Export", createdAt: "2024-09-16" },
  { id: "sn20", label: "Problem Solving", type: "soft", proficiency: 88, source: "resume.pdf", createdAt: "2024-09-16" },
  { id: "sn21", label: "Shopee Internship", type: "experience", proficiency: 100, source: "resume.pdf", createdAt: "2024-09-15" },
  { id: "sn22", label: "Stanford University", type: "education", proficiency: 100, source: "transcript.pdf", createdAt: "2024-09-15" },
  { id: "sn23", label: "Data Scraper Tool", type: "project", proficiency: 100, source: "GitHub OAuth", createdAt: "2024-09-17" },
  { id: "sn24", label: "AWS Solutions Architect", type: "certification", proficiency: 100, source: "manual entry", createdAt: "2024-09-20" },
  { id: "sn25", label: "Azure Cloud", type: "technical", proficiency: 58, source: "LinkedIn PDF Export", createdAt: "2024-09-20" },
];

export const mockSkillEdges: SkillEdge[] = [
  { id: "se1", sourceId: "sn1", targetId: "sn23", relationship: "used_in" },
  { id: "se2", sourceId: "sn2", targetId: "sn9", relationship: "related_to" },
  { id: "se3", sourceId: "sn4", targetId: "sn21", relationship: "used_in" },
  { id: "se4", sourceId: "sn5", targetId: "sn21", relationship: "used_in" },
  { id: "se5", sourceId: "sn3", targetId: "sn2", relationship: "related_to" },
  { id: "se6", sourceId: "sn6", targetId: "sn7", relationship: "related_to" },
  { id: "se7", sourceId: "sn8", targetId: "sn2", relationship: "related_to" },
  { id: "se8", sourceId: "sn22", targetId: "sn1", relationship: "learned_at" },
  { id: "se9", sourceId: "sn22", targetId: "sn13", relationship: "learned_at" },
  { id: "se10", sourceId: "sn21", targetId: "sn12", relationship: "used_in" },
  { id: "se11", sourceId: "sn10", targetId: "sn11", relationship: "related_to" },
  { id: "se12", sourceId: "sn7", targetId: "sn24", relationship: "validated_by" },
  { id: "se13", sourceId: "sn23", targetId: "sn8", relationship: "used_in" },
  { id: "se14", sourceId: "sn17", targetId: "sn3", relationship: "related_to" },
  { id: "se15", sourceId: "sn25", targetId: "sn10", relationship: "related_to" },
];

export const mockSkillGraphStats: SkillGraphStats = {
  totalNodes: 142,
  connections: 287,
  categories: 5,
  lastUpdated: "2h ago",
};

// ── Job Analysis ─────────────────────────────────────────────

export const mockJobAnalysis: JobAnalysis = {
  id: "ja1",
  title: "Senior Systems Architect",
  company: "Quantum Dynamics",
  matchScore: 78,
  jobType: "Full-Time",
  location: "Remote",
  posted: "2 days ago",
  requirements: [
    { id: "jr1", label: "Microservices Orchestration", status: "matched" },
    { id: "jr2", label: "Cloud-Native Security", status: "matched" },
    { id: "jr3", label: "Distributed Database Management", status: "partial", detail: "Experience with PostgreSQL but not CockroachDB" },
    { id: "jr4", label: "Go-Lang Expert Proficiency", status: "missing", detail: "Intermediate Go experience, not expert-level" },
    { id: "jr5", label: "CI/CD Pipeline Architecture", status: "matched" },
  ],
  matchBreakdown: [
    { category: "Core Technical Skills", score: 92 },
    { category: "Experience & Seniority", score: 85 },
    { category: "Leadership & Strategy", score: 64 },
    { category: "Domain Knowledge", score: 42 },
  ],
  strongestMatches: ["Kubernetes EKS", "Terraform", "Architecture", "Azure Cloud", "Python"],
  criticalGaps: [
    { skill: "Golang Mastery", detail: "High-performance tuning" },
    { skill: "CockroachDB", detail: "Distributed database layer" },
  ],
  strategy: "Focus on Kubernetes orchestration while highlighting Go-Lang learning roadmap",
};

// ── Resume ───────────────────────────────────────────────────

export const mockResume: Resume = {
  id: "r1",
  name: "Software Engineer 2024",
  template: "Jake's Resume",
  framework: "STAR",
  targetJob: "Frontend Engineer",
  targetCompany: "Stripe",
  matchScore: 82,
  pageCount: 1.2,
  lastEdited: "2024-10-15",
  sections: [
    {
      id: "rs1",
      type: "contact",
      title: "Contact Info",
      order: 0,
      collapsed: true,
      entries: [
        {
          id: "re1",
          title: "Julian Martinez",
          subtitle: "+65 8292 1010 | julian@martinez.io | linkedin.com/in/julian-m",
          location: "",
          startDate: "",
          endDate: "",
          bullets: [],
        },
      ],
    },
    {
      id: "rs2",
      type: "summary",
      title: "Summary",
      order: 1,
      collapsed: true,
      entries: [
        {
          id: "re2",
          title: "",
          subtitle: "",
          location: "",
          startDate: "",
          endDate: "",
          bullets: [
            {
              id: "rb1",
              text: "Full-stack engineer with experience in Go, Python, and TypeScript. Passionate about building scalable systems and developer tools.",
              framework: "STAR",
              aiRefined: false,
            },
          ],
        },
      ],
    },
    {
      id: "rs3",
      type: "experience",
      title: "Work Experience",
      order: 2,
      collapsed: false,
      entries: [
        {
          id: "re3",
          title: "Software Engineering Intern",
          subtitle: "Shopee",
          location: "Singapore",
          startDate: "May 2023",
          endDate: "Aug 2023",
          bullets: [
            {
              id: "rb2",
              text: "Architected and deployed high-performance microservices using Go and PostgreSQL, reducing API latency by 15% across core e-commerce modules.",
              framework: "XYZ",
              aiRefined: true,
            },
            {
              id: "rb3",
              text: "Built internal dashboard with React and Node.js to visualize real-time order metrics, adopted by 3 product teams.",
              framework: "XYZ",
              aiRefined: true,
            },
            {
              id: "rb4",
              text: "Implemented Redis caching layer that reduced database load by 40% during peak traffic periods.",
              framework: "XYZ",
              aiRefined: false,
            },
          ],
        },
      ],
    },
    {
      id: "rs4",
      type: "education",
      title: "Education",
      order: 3,
      collapsed: true,
      entries: [
        {
          id: "re4",
          title: "B.Comp. in Computer Science (Honours)",
          subtitle: "National University of Singapore",
          location: "Singapore",
          startDate: "Aug 2021",
          endDate: "May 2025 (Expected)",
          bullets: [
            {
              id: "rb5",
              text: "Dean's List 2022-2023. Relevant coursework: Distributed Systems, Machine Learning, Database Systems.",
              framework: "STAR",
              aiRefined: false,
            },
          ],
        },
      ],
    },
    {
      id: "rs5",
      type: "skills",
      title: "Skills",
      order: 4,
      collapsed: true,
      entries: [
        {
          id: "re5",
          title: "",
          subtitle: "",
          location: "",
          startDate: "",
          endDate: "",
          bullets: [
            {
              id: "rb6",
              text: "Languages: JavaScript (ES6+), TypeScript, Go, Python, SQL, HTML/CSS",
              framework: "STAR",
              aiRefined: false,
            },
            {
              id: "rb7",
              text: "Tools: React, Node.js, PostgreSQL, Docker, AWS, Git, Redis",
              framework: "STAR",
              aiRefined: false,
            },
          ],
        },
      ],
    },
    {
      id: "rs6",
      type: "projects",
      title: "Projects",
      order: 5,
      collapsed: true,
      entries: [
        {
          id: "re6",
          title: "Data Scraper Tool",
          subtitle: "Personal Project",
          location: "",
          startDate: "Jan 2024",
          endDate: "Mar 2024",
          bullets: [
            {
              id: "rb8",
              text: "Built a Python web scraper with BeautifulSoup and Selenium that aggregates job listings from 5 platforms, processing 10K+ listings daily.",
              framework: "XYZ",
              aiRefined: true,
            },
          ],
        },
      ],
    },
  ],
};

// ── Cover Letter ─────────────────────────────────────────────

export const mockCoverLetter: CoverLetter = {
  id: "cl1",
  jobTitle: "Senior Product Designer",
  company: "DesignFlow Inc.",
  hiringManager: "Sarah Jenkins",
  tone: "Professional",
  length: "M",
  closing: "Sincerely",
  impactScore: 88,
  lastEdited: "2024-10-14",
  paragraphs: [
    {
      id: "clp1",
      section: "Opening Hook",
      text: "I am writing to express my strong interest in the Senior Product Designer position at DesignFlow. As a designer who has followed your evolution since the 2021 rebrand, I am deeply impressed by your commitment to intuitive user workflows.",
    },
    {
      id: "clp2",
      section: "Why This Company",
      text: "Your recent initiative to integrate generative AI into the creative suite aligns perfectly with my own research on human-centered AI interfaces. I believe my background in complex data visualization would specifically benefit the Analytics Dashboard project.",
    },
    {
      id: "clp3",
      section: "Core Experience",
      text: "Over the past 6 years at TechScale, I led the redesign of their flagship B2B platform, resulting in a 40% increase in user retention. My expertise lies in bridging the gap between sophisticated technical requirements and clean, accessible design systems.",
    },
    {
      id: "clp4",
      section: "Call to Action",
      text: "I would welcome the opportunity to discuss how my design philosophy and technical skills could contribute to DesignFlow's future. Thank you for your time and consideration.",
    },
  ],
};

// ── Applications ─────────────────────────────────────────────

export const mockApplications: Application[] = [
  {
    id: "a1",
    jobTitle: "Senior Software Engineer",
    company: "Google",
    location: "Mountain View, CA",
    matchScore: 94,
    status: "saved",
    appliedDate: "",
    lastActivity: "2d ago",
    notes: "",
    tasks: [],
  },
  {
    id: "a2",
    jobTitle: "Product Designer",
    company: "Adobe",
    location: "Remote",
    matchScore: 88,
    status: "saved",
    appliedDate: "",
    lastActivity: "Today",
    notes: "",
    tasks: [],
  },
  {
    id: "a3",
    jobTitle: "Frontend Engineer",
    company: "Stripe",
    location: "San Francisco, CA",
    matchScore: 82,
    status: "saved",
    appliedDate: "",
    lastActivity: "3d ago",
    notes: "",
    tasks: [],
  },
  {
    id: "a4",
    jobTitle: "Full Stack Developer",
    company: "Shopify",
    location: "Remote",
    matchScore: 79,
    status: "saved",
    appliedDate: "",
    lastActivity: "1w ago",
    notes: "",
    tasks: [],
  },
  {
    id: "a5",
    jobTitle: "Data Scientist",
    company: "Netflix",
    location: "Los Gatos, CA",
    matchScore: 91,
    status: "applied",
    appliedDate: "Oct 12",
    lastActivity: "Oct 12",
    notes: "",
    tasks: [],
  },
  {
    id: "a6",
    jobTitle: "Backend Engineer",
    company: "Meta",
    location: "Menlo Park, CA",
    matchScore: 86,
    status: "applied",
    appliedDate: "Oct 10",
    lastActivity: "Oct 11",
    notes: "",
    tasks: [],
  },
  {
    id: "a7",
    jobTitle: "Senior UX Architect",
    company: "Linear",
    location: "Remote",
    matchScore: 90,
    status: "applied",
    appliedDate: "Oct 14",
    lastActivity: "2h ago",
    notes: "Referral from James. Used v4.2 resume.",
    tasks: [],
  },
  {
    id: "a8",
    jobTitle: "Software Engineer II",
    company: "Airbnb",
    location: "San Francisco, CA",
    matchScore: 85,
    status: "applied",
    appliedDate: "Oct 8",
    lastActivity: "Oct 9",
    notes: "",
    tasks: [],
  },
  {
    id: "a9",
    jobTitle: "Platform Engineer",
    company: "Datadog",
    location: "New York, NY",
    matchScore: 80,
    status: "applied",
    appliedDate: "Oct 7",
    lastActivity: "Oct 8",
    notes: "",
    tasks: [],
  },
  {
    id: "a10",
    jobTitle: "DevOps Engineer",
    company: "Cloudflare",
    location: "Remote",
    matchScore: 77,
    status: "applied",
    appliedDate: "Oct 5",
    lastActivity: "Oct 6",
    notes: "",
    tasks: [],
  },
  {
    id: "a11",
    jobTitle: "ML Engineer",
    company: "OpenAI",
    location: "San Francisco, CA",
    matchScore: 74,
    status: "applied",
    appliedDate: "Oct 3",
    lastActivity: "Oct 4",
    notes: "",
    tasks: [],
  },
  {
    id: "a12",
    jobTitle: "Systems Engineer",
    company: "Palantir",
    location: "Denver, CO",
    matchScore: 81,
    status: "applied",
    appliedDate: "Oct 1",
    lastActivity: "Oct 2",
    notes: "",
    tasks: [],
  },
  {
    id: "a13",
    jobTitle: "Solutions Architect",
    company: "Figma",
    location: "San Francisco, CA",
    matchScore: 96,
    status: "screening",
    appliedDate: "Oct 14",
    lastActivity: "Due Soon",
    notes: "",
    tasks: [
      { id: "t1", text: "Update portfolio link", completed: false },
      { id: "t2", text: "Research Figma SDK", completed: true },
    ],
  },
  {
    id: "a14",
    jobTitle: "Senior Frontend Engineer",
    company: "Notion",
    location: "San Francisco, CA",
    matchScore: 89,
    status: "screening",
    appliedDate: "Oct 10",
    lastActivity: "Oct 13",
    notes: "",
    tasks: [],
  },
  {
    id: "a15",
    jobTitle: "Technical Lead",
    company: "Vercel",
    location: "Remote",
    matchScore: 93,
    status: "screening",
    appliedDate: "Oct 6",
    lastActivity: "Oct 12",
    notes: "",
    tasks: [],
  },
  {
    id: "a16",
    jobTitle: "Engineering Lead",
    company: "Stripe",
    location: "New York, NY",
    matchScore: 92,
    status: "interviewing",
    appliedDate: "Sep 28",
    lastActivity: "Tomorrow",
    notes: "Technical interview round 2",
    tasks: [],
  },
  {
    id: "a17",
    jobTitle: "Product Design Lead",
    company: "Airbnb",
    location: "San Francisco, CA",
    matchScore: 87,
    status: "interviewing",
    appliedDate: "Sep 25",
    lastActivity: "Yesterday",
    notes: "Interview confirmed",
    tasks: [],
  },
  {
    id: "a18",
    jobTitle: "Lead AI Researcher",
    company: "Vercel",
    location: "Remote",
    matchScore: 98,
    status: "offer",
    appliedDate: "Sep 15",
    lastActivity: "New",
    notes: "Offer received!",
    tasks: [],
  },
];

// ── Import Sources ───────────────────────────────────────────

export const mockImportSources: ImportSource[] = [
  // Documents
  { id: "is1", name: "Resume/CV", description: "Import existing PDF or DOCX resume", icon: "FileText", category: "Documents", connected: false },
  { id: "is2", name: "Transcript", description: "Academic transcript (PDF)", icon: "GraduationCap", category: "Documents", connected: false },
  { id: "is3", name: "Certificates", description: "Professional certificates and awards", icon: "Award", category: "Documents", connected: false },
  { id: "is4", name: "Reference Letters", description: "Letters of recommendation", icon: "Mail", category: "Documents", connected: false },
  // Developer
  { id: "is5", name: "GitHub", description: "Repositories, contributions, and languages", icon: "Github", category: "Developer", connected: true },
  { id: "is6", name: "GitLab", description: "Enterprise git repository data", icon: "GitBranch", category: "Developer", connected: false },
  { id: "is7", name: "Stack Overflow", description: "Answers, reputation, and tags", icon: "MessageSquare", category: "Developer", connected: false },
  { id: "is8", name: "LeetCode", description: "Problem solving stats and rankings", icon: "Code", category: "Developer", connected: false },
  { id: "is9", name: "HackerRank", description: "Coding challenges and certifications", icon: "Terminal", category: "Developer", connected: false },
  { id: "is10", name: "npm/PyPI", description: "Published packages and libraries", icon: "Package", category: "Developer", connected: false },
  // Professional
  { id: "is11", name: "LinkedIn PDF", description: "Upload your LinkedIn PDF data export", icon: "Linkedin", category: "Professional", connected: true },
  { id: "is12", name: "Portfolio URL", description: "Personal portfolio website", icon: "Globe", category: "Professional", connected: false },
  { id: "is13", name: "Behance", description: "Design portfolio and projects", icon: "Palette", category: "Professional", connected: false },
  { id: "is14", name: "Kaggle", description: "Data science competitions and notebooks", icon: "BarChart", category: "Professional", connected: false },
  // Learning
  { id: "is15", name: "Coursera", description: "Online courses and specializations", icon: "BookOpen", category: "Learning", connected: false },
  { id: "is16", name: "Udemy", description: "Course completions and certificates", icon: "PlayCircle", category: "Learning", connected: false },
  { id: "is17", name: "Credly", description: "Digital badges and credentials", icon: "Shield", category: "Learning", connected: false },
  { id: "is18", name: "Google Scholar", description: "Academic publications and citations", icon: "Search", category: "Learning", connected: false },
  { id: "is19", name: "ORCID", description: "Research output and identifiers", icon: "Fingerprint", category: "Learning", connected: false },
  // Content
  { id: "is20", name: "Dev.to", description: "Blog posts and community engagement", icon: "PenTool", category: "Content", connected: false },
  { id: "is21", name: "Medium/RSS", description: "Articles and publications", icon: "Rss", category: "Content", connected: false },
  { id: "is22", name: "Blog URL", description: "Personal blog or technical writing", icon: "FileEdit", category: "Content", connected: false },
  // Other
  { id: "is23", name: "Manual Entry", description: "Manually add skills and experience", icon: "PlusCircle", category: "Other", connected: false },
  { id: "is24", name: "App/Play Store", description: "Published mobile applications", icon: "Smartphone", category: "Other", connected: false },
  { id: "is25", name: "Volunteer", description: "Volunteer work and community service", icon: "Heart", category: "Other", connected: false },
];

export const mockImportHistory: ImportRecord[] = [
  { id: "ih1", source: "Resume/CV", fileName: "Alex_Chen_Resume_2024.pdf", nodesExtracted: 42, status: "completed", importedAt: "Oct 15, 2024" },
  { id: "ih2", source: "GitHub", fileName: "github.com/alexchen", nodesExtracted: 85, status: "completed", importedAt: "Oct 14, 2024" },
  { id: "ih3", source: "LinkedIn PDF", fileName: "LinkedIn_Profile.pdf", nodesExtracted: 38, status: "completed", importedAt: "Oct 14, 2024" },
  { id: "ih4", source: "Transcript", fileName: "Official_Transcript.pdf", nodesExtracted: 15, status: "completed", importedAt: "Oct 13, 2024" },
  { id: "ih5", source: "Coursera", fileName: "ML Specialization Certificate", nodesExtracted: 0, status: "processing", importedAt: "Oct 15, 2024" },
];

// ── Analytics ────────────────────────────────────────────────

export const mockDashboardKpis: KpiCard[] = [
  { label: "Total Apps", value: "148", change: "+12%", trend: "up" },
  { label: "Interviews", value: "24", change: "+4", trend: "up" },
  { label: "Response Rate", value: "18.4%", change: "-2%", trend: "down" },
  { label: "Nodes Found", value: "215", change: "NEW", trend: "neutral" },
];

export const mockAnalyticsKpis: KpiCard[] = [
  { label: "Total Applications", value: "142", change: "+12% vs LW", trend: "up" },
  { label: "Response Rate", value: "24.8%", change: "+5% vs LW", trend: "up" },
  { label: "Avg Days to Respond", value: "8.4", change: "-2d vs LW", trend: "up" },
  { label: "Interviews Scheduled", value: "12", change: "+2 today", trend: "up" },
];

export const mockWeeklyApplications: WeeklyApplications[] = [
  { day: "Mon", applications: 8 },
  { day: "Tue", applications: 12 },
  { day: "Wed", applications: 6 },
  { day: "Thu", applications: 15 },
  { day: "Fri", applications: 10 },
  { day: "Sat", applications: 3 },
  { day: "Sun", applications: 2 },
];

export const mockFunnel: FunnelStep[] = [
  { label: "Applied", value: 142 },
  { label: "Screening", value: 48 },
  { label: "Interviews", value: 12 },
  { label: "Offers", value: 3 },
];

export const mockSkillDemand: SkillDemand[] = [
  { skill: "Python", demand: 85 },
  { skill: "SQL", demand: 78 },
  { skill: "React", demand: 72 },
  { skill: "Tableau", demand: 55 },
  { skill: "AWS", demand: 68 },
];

export const mockSectorResponse: SectorResponse[] = [
  { sector: "FinTech", rate: 42 },
  { sector: "EdTech", rate: 35 },
  { sector: "SaaS", rate: 28 },
  { sector: "E-Commerce", rate: 12 },
];

export const mockAiInsights: AiInsight[] = [
  {
    id: "ai1",
    type: "warning",
    title: "Critical Skill Gap",
    description: "Python appears in 80% of saved jobs, but only 2 nodes in skill graph (72% exposure risk).",
  },
  {
    id: "ai2",
    type: "tip",
    title: "Response Optimization",
    description: "4x higher response rate on Tuesday mornings before 10 AM.",
  },
  {
    id: "ai3",
    type: "info",
    title: "Persona Match",
    description: '"Full-Stack Architect" persona in FinTech sector (84% alignment).',
  },
];

// ── Dashboard ────────────────────────────────────────────────

export const mockActivityFeed: ActivityItem[] = [
  {
    id: "act1",
    type: "application",
    title: "Application Submitted",
    description: "Senior UX Architect at Linear",
    time: "2h ago",
    metadata: "Referral · v4.2 Resume",
  },
  {
    id: "act2",
    type: "graph",
    title: "Skill Graph Updated",
    description: "15 new nodes parsed from 'Official_Transcript.pdf'",
    time: "5h ago",
  },
  {
    id: "act3",
    type: "interview",
    title: "Interview Confirmed",
    description: "Product Design Lead at Airbnb",
    time: "Yesterday",
  },
];

export const mockNextActions: NextAction[] = [
  {
    id: "na1",
    title: "Technical Interview: Figma",
    detail: "Engineering Team · 2:00 PM",
    date: "Today",
    urgent: true,
  },
  {
    id: "na2",
    title: "Follow up with Airbnb",
    detail: "Application submitted 2 days ago",
    date: "In 2 days",
    urgent: false,
  },
  {
    id: "na3",
    title: "Application Deadline: Stripe",
    detail: "Principal Designer Position",
    date: "June 24",
    urgent: false,
  },
];

// ── Settings ─────────────────────────────────────────────────

export const mockConnectedAccounts: ConnectedAccount[] = [
  { id: "ca1", name: "GitHub", icon: "Github", connected: true, lastSync: "2h ago" },
  { id: "ca2", name: "LinkedIn PDF", icon: "Linkedin", connected: true, lastSync: "1d ago" },
  { id: "ca3", name: "Coursera", icon: "BookOpen", connected: false },
  { id: "ca4", name: "LeetCode", icon: "Code", connected: false },
  { id: "ca5", name: "Stack Overflow", icon: "MessageSquare", connected: false },
  { id: "ca6", name: "Kaggle", icon: "BarChart", connected: false },
];

export const mockLlmProviders: LlmProvider[] = [
  { id: "lp1", name: "Gemini", models: ["Gemini 2.5 Flash-Lite", "Gemini 2.5 Pro"], configured: false },
  { id: "lp2", name: "OpenAI", models: ["GPT-4o", "GPT-4o-mini"], configured: false },
  { id: "lp3", name: "Anthropic", models: ["Claude Sonnet 4", "Claude Haiku"], configured: false },
  { id: "lp4", name: "Groq", models: ["Llama 3 70B", "Mixtral 8x7B"], configured: false },
  { id: "lp5", name: "OpenRouter", models: ["Any supported model"], configured: false },
];
