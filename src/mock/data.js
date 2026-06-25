// Mock data for StartupPilot AI

export const validatorMockData = {
  overview: {
    score: 78,
    tier: "Strong Potential",
    summary: "Your SaaS idea shows solid market fit with a clear value proposition. The document collaboration space is growing rapidly, and your AI-powered features could differentiate in a crowded market.",
    strengths: [
      "Clear problem statement addressing real document chaos",
      "Growing market with increasing remote work adoption",
      "AI integration differentiates from competitors",
      "Subscription model provides recurring revenue"
    ],
    weaknesses: [
      "Heavy competition from established players",
      "Need strong distribution strategy",
      "Technical complexity may slow MVP"
    ]
  },
  marketAnalysis: {
    tam: "$48.2B",
    sam: "$12.5B",
    som: "$2.1B",
    growthRate: 14.2,
    trend: [30, 35, 42, 48, 55, 62, 70, 78, 85, 92, 98, 105]
  },
  competitors: [
    { name: "Notion", initials: "N", strength: "Feature-rich, large user base", weakness: "Complex for new users, expensive", pricing: "Freemium" },
    { name: "Confluence", initials: "C", strength: "Enterprise-grade, Atlassian ecosystem", weakness: "Poor UX, slow", pricing: "Paid" },
    { name: "Slite", initials: "S", strength: "Clean, simple interface", weakness: "Limited features", pricing: "Freemium" },
    { name: "Coda", initials: "Co", strength: "Flexible, powerful blocks", weakness: "Steep learning curve", pricing: "Freemium" }
  ],
  personas: [
    { name: "Sarah Chen", age: "32-38", role: "Product Manager", painPoints: "Scattered docs, version chaos, async communication gaps", motivations: "Efficiency, clarity, team alignment" },
    { name: "Marcus Johnson", age: "28-35", role: "Startup Founder", painPoints: "Onboarding new team members, knowledge transfer", motivations: "Speed, scalability, investor readiness" },
    { name: "Elena Rodriguez", age: "35-45", role: "Operations Lead", painPoints: "Policy documentation, compliance tracking", motivations: "Audit readiness, standardization" }
  ],
  risks: [
    { title: "Market Saturation", severity: "Medium", mitigation: "Focus on AI differentiation and niche vertical targeting" },
    { title: "Competition from Big Tech", severity: "High", mitigation: "Build strong community and early adopter loyalty" },
    { title: "Technical Execution Risk", severity: "Low", mitigation: "Start with MVP, iterate based on user feedback" }
  ],
  revenueModels: [
    { name: "Freemium", pros: "Lower barrier to entry, viral potential", cons: "Low conversion rate, high CAC" },
    { name: "Per-seat Pricing", pros: "Predictable revenue, aligns with value", cons: "Can deter team adoption" },
    { name: "Usage-based", pros: "Scales with customer success", cons: "Revenue unpredictability" }
  ]
};

export const roadmapMockData = {
  phases: [
    {
      id: "ideation",
      title: "Ideation & Validation",
      duration: "2-3 weeks",
      tasks: [
        { id: "t1", title: "Finalize problem statement", completed: true },
        { id: "t2", title: "Conduct 20+ customer interviews", completed: true },
        { id: "t3", title: "Define success metrics", completed: false },
        { id: "t4", title: "Create MVP specification", completed: false }
      ]
    },
    {
      id: "validation",
      title: "Market Validation",
      duration: "3-4 weeks",
      tasks: [
        { id: "t5", title: "Build landing page", completed: false },
        { id: "t6", title: "Launch waitlist campaign", completed: false },
        { id: "t7", title: "Validate willingness to pay", completed: false },
        { id: "t8", title: "Analyze competitor positioning", completed: false }
      ]
    },
    {
      id: "mvp",
      title: "MVP Development",
      duration: "6-8 weeks",
      tasks: [
        { id: "t9", title: "Set up development environment", completed: false },
        { id: "t10", title: "Build core document editor", completed: false },
        { id: "t11", title: "Implement AI summarization", completed: false },
        { id: "t12", title: "Add real-time collaboration", completed: false },
        { id: "t13", title: "Create dashboard & analytics", completed: false }
      ]
    },
    {
      id: "launch",
      title: "Launch Preparation",
      duration: "2-3 weeks",
      tasks: [
        { id: "t14", title: "Beta testing with 50 users", completed: false },
        { id: "t15", title: "Fix critical bugs", completed: false },
        { id: "t16", title: "Create help documentation", completed: false },
        { id: "t17", title: "Set up support channels", completed: false }
      ]
    },
    {
      id: "post-launch",
      title: "Post-Launch Growth",
      duration: "Ongoing",
      tasks: [
        { id: "t18", title: "Monitor user feedback", completed: false },
        { id: "t19", title: "Iterate on top features", completed: false },
        { id: "t20", title: "Build content marketing engine", completed: false },
        { id: "t21", title: "Launch referral program", completed: false }
      ]
    }
  ]
};

export const toolsData = [
  { id: 1, name: "Figma", category: "Design", description: "Collaborative interface design tool", tier: "Freemium", rating: 4.9, url: "https://figma.com" },
  { id: 2, name: "Vercel", category: "Development", description: "Frontend cloud platform for deployments", tier: "Free", rating: 4.8, url: "https://vercel.com" },
  { id: 3, name: "Notion", category: "Productivity", description: "All-in-one workspace for notes & docs", tier: "Freemium", rating: 4.7, url: "https://notion.so" },
  { id: 4, name: "Canva", category: "Design", description: "Easy graphic design platform", tier: "Freemium", rating: 4.6, url: "https://canva.com" },
  { id: 5, name: "ChatGPT", category: "AI Tools", description: "AI assistant for writing & ideation", tier: "Freemium", rating: 4.8, url: "https://chatgpt.com" },
  { id: 6, name: "Stripe", category: "Analytics", description: "Payment infrastructure", tier: "Paid", rating: 4.9, url: "https://stripe.com" },
  { id: 7, name: "Google Analytics", category: "Analytics", description: "Website traffic analytics", tier: "Free", rating: 4.5, url: "https://analytics.google.com" },
  { id: 8, name: "GitHub", category: "Development", description: "Code hosting & collaboration", tier: "Free", rating: 4.8, url: "https://github.com" },
  { id: 9, name: "Linear", category: "Productivity", description: "Issue tracking for software teams", tier: "Freemium", rating: 4.9, url: "https://linear.app" },
  { id: 10, name: "Tailwind CSS", category: "Development", description: "Utility-first CSS framework", tier: "Free", rating: 4.7, url: "https://tailwindcss.com" },
  { id: 11, name: "Supabase", category: "Development", description: "Open source Firebase alternative", tier: "Freemium", rating: 4.6, url: "https://supabase.com" },
  { id: 12, name: "Claude", category: "AI Tools", description: "AI assistant for complex reasoning", tier: "Freemium", rating: 4.8, url: "https://claude.ai" }
];

export const storiesData = [
  {
    id: 1,
    title: "From Zero to $10M ARR: How Notion Became the All-in-One Workspace",
    company: "Notion",
    founder: "Simon Last",
    outcome: "success",
    category: "SaaS",
    readTime: 12,
    excerpt: "The journey of Notion from a failed iOS app to a billion-dollar productivity platform.",
    lessons: [
      "Start with a specific use case, then expand",
      "Community-driven development creates loyal users",
      "Pricing simplicity drives adoption"
    ]
  },
  {
    id: 2,
    title: "The Death of Quibi: Why $1.75B Couldn't Save Mobile Video",
    company: "Quibi",
    founder: "Jeffrey Katzenberg",
    outcome: "failure",
    category: "Media",
    readTime: 8,
    excerpt: "A cautionary tale about wrong timing and misunderstood user behavior.",
    lessons: [
      "Timing is everything in consumer products",
      "Mobile-only was a fundamental mistake",
      "Hollywood pedigree doesn't guarantee tech success"
    ]
  },
  {
    id: 3,
    title: "How Shopify Grew from Snowboard Shop to $150B Giant",
    company: "Shopify",
    founder: "Tobias Lütke",
    outcome: "success",
    category: "E-commerce",
    readTime: 15,
    excerpt: "The accidental e-commerce empire that democratized online selling.",
    lessons: [
      "Solve your own pain point first",
      "Ecosystem > features in long term",
      "Merchant success is the only metric that matters"
    ]
  },
  {
    id: 4,
    title: "Dropbox vs Box: Two Clouds, Two Fates",
    company: "Dropbox",
    founder: "Drew Houston",
    outcome: "pivot",
    category: "SaaS",
    readTime: 10,
    excerpt: "Why Dropbox stayed focused while Box chased enterprise.",
    lessons: [
      "Consumer simplicity scales differently than enterprise",
      "Focus beats feature creep",
      "Community and brand matter in consumer tech"
    ]
  },
  {
    id: 5,
    title: "Theranos: The $9B Valley Girl Dream Turned Nightmare",
    company: "Theranos",
    founder: "Elizabeth Holmes",
    outcome: "failure",
    category: "HealthTech",
    readTime: 14,
    excerpt: "The most infamous fraud in Silicon Valley history.",
    lessons: [
      "Technical claims must be verifiable",
      "Culture of fear destroys quality",
      "Board diversity and oversight matter"
    ]
  },
  {
    id: 6,
    title: "Slack's Growth from Game to $27B Exit",
    company: "Slack",
    founder: "Stewart Butterfield",
    outcome: "success",
    category: "SaaS",
    readTime: 11,
    excerpt: "From building games to building the future of work communication.",
    lessons: [
      "Pivot early and often until product-market fit",
      "Viral loops drive exponential growth",
      "Build for developer happiness"
    ]
  }
];

export const investorsData = [
  { id: 1, name: "Sarah Tavel", firm: "Benchmark", domains: ["SaaS", "Developer Tools"], stages: ["Seed", "Series A"], checkSize: "$500K - $5M", bio: "Focused on early-stage consumer and B2B SaaS. Portfolio includes Duolingo, Figma." },
  { id: 2, name: "Elad Gil", firm: "Self", domains: ["AI/ML", "SaaS", "FinTech"], stages: ["Seed", "Series A", "Series B"], checkSize: "$1M - $10M", bio: "Ex-Google, Twitter exec. High-conviction bets on AI infrastructure." },
  { id: 3, name: "Nivi Basu", firm: "Sequoia", domains: ["SaaS", "Marketplace"], stages: ["Seed", "Series A"], checkSize: "$500K - $3M", bio: "Looking for category-defining companies in emerging markets." },
  { id: 4, name: "Megan Quinn", firm: "Spark Capital", domains: ["Consumer", "SaaS"], stages: ["Seed", "Series A"], checkSize: "$250K - $5M", bio: "Partner focused on creator economy and productivity tools." },
  { id: 5, name: "David Sacks", firm: "Craft Ventures", domains: ["SaaS", "AI/ML"], stages: ["Seed", "Series A", "Series B"], checkSize: "$1M - $25M", bio: "PayPal Mafia member. B2B SaaS and AI-first companies." },
  { id: 6, name: "Anu Duggal", firm: "Clever Ventures", domains: ["FinTech", "E-commerce"], stages: ["Pre-seed", "Seed"], checkSize: "$100K - $1M", bio: "First check writer for diverse founders in fintech and commerce." }
];

export const healthScoreMockData = {
  currentScore: 72,
  lastUpdated: "2 hours ago",
  metrics: [
    { name: "Market Fit", score: 78, description: "Strong problem-solution match" },
    { name: "Execution Readiness", score: 65, description: "Need to finalize tech stack" },
    { name: "Financial Viability", score: 82, description: "Runway and burn rate healthy" },
    { name: "Team Strength", score: 58, description: "Looking for technical co-founder" },
    { name: "Traction", score: 45, description: "Early stage, limited metrics" },
    { name: "Risk Management", score: 75, description: "Good legal and IP coverage" }
  ],
  history: [
    { week: "Week 1", score: 58 },
    { week: "Week 2", score: 62 },
    { week: "Week 3", score: 65 },
    { week: "Week 4", score: 68 },
    { week: "Week 5", score: 70 },
    { week: "Week 6", score: 72 }
  ],
  suggestions: [
    { metric: "Team Strength", tip: "Consider co-founder matching platforms or advisors to strengthen your team skill set." },
    { metric: "Traction", tip: "Launch a beta waitlist and start collecting user data to demonstrate early interest." },
    { metric: "Execution Readiness", tip: "Finalize your technical architecture decisions before writing production code." }
  ]
};

export const marketingPlanMockData = {
  contentIdeas: [
    { format: "Carousel", hook: "5 mistakes SaaS founders make in year one", audience: "Aspiring founders" },
    { format: "Blog", hook: "The complete guide to validating your startup idea", audience: "Early-stage founders" },
    { format: "Video", hook: "Day in the life of a bootstrapped founder", audience: "Remote workers" },
    { format: "Reel", hook: "POV: You just validated your billion-dollar idea", audience: "Gen Z founders" },
    { format: "Thread", hook: "I spent 30 days validating my SaaS idea. Here's what I learned.", audience: "Twitter-savvy founders" },
    { format: "Case Study", hook: "How we went from 0 to 1,000 paying customers", audience: "B2B founders" }
  ],
  socialStrategy: {
    linkedin: { frequency: "3x/week", pillars: ["Educational", "Behind-the-scenes", "Founder journey"], tone: "Professional but approachable" },
    instagram: { frequency: "4x/week", pillars: ["Reels", "Stories", "Carousels"], tone: "Visual, aspirational" },
    twitter: { frequency: "Daily", pillars: ["Hot takes", "Lessons", "Milestones"], tone: "Authentic, conversational" }
  },
  seoKeywords: [
    { keyword: "startup validation checklist", intent: "Informational", difficulty: "Medium" },
    { keyword: "how to validate saas idea", intent: "Informational", difficulty: "Low" },
    { keyword: "startup ideas 2024", intent: "Navigational", difficulty: "High" },
    { keyword: "mvp development guide", intent: "Informational", difficulty: "Medium" }
  ]
};

export const pitchDeckSlides = [
  { id: 1, type: "cover", title: "Cover", fields: ["Startup Name", "Tagline"] },
  { id: 2, type: "problem", title: "Problem", fields: ["Problem Statement", "Pain Points", "Current Solutions"] },
  { id: 3, type: "solution", title: "Solution", fields: ["Your Product", "Key Features", "Unique Value"] },
  { id: 4, type: "market", title: "Market Size", fields: ["TAM", "SAM", "SOM"] },
  { id: 5, type: "business", title: "Business Model", fields: ["Revenue Model", "Pricing", "Unit Economics"] },
  { id: 6, type: "traction", title: "Traction", fields: ["Current Metrics", "Growth Rate", "Milestones"] },
  { id: 7, type: "team", title: "Team", fields: ["Founders", "Advisors", "Key Hires Needed"] },
  { id: 8, type: "funding", title: "Funding Ask", fields: ["Amount", "Use of Funds", "Timeline"] }
];

export const tickerItems = [
  "E-commerce idea scored 78 — Strong potential",
  "SaaS roadmap generated for fintech startup",
  "Pitch deck created for AI assistant startup",
  "Health score improved to 82",
  "New investor match: Sequoia for SaaS",
  "Marketing plan ready for DTC brand",
  "Story: How Notion reached $10M ARR",
  "Tools recommended: Figma, Vercel, Supabase"
];

export const notifications = [
  { id: 1, title: "New investor match", message: "Sequoia is now accepting applications for Seed stage SaaS", time: "2h ago" },
  { id: 2, title: "Roadmap milestone", message: "You've completed Phase 1 of your roadmap!", time: "5h ago" },
  { id: 3, title: "Weekly health score", message: "Your startup health score is up 5 points this week", time: "1d ago" }
];
