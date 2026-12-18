import { Resume } from '@/types';

export const resume: Resume = {
  personalInfo: {
    name: 'Fatemeh Rostami',
    role: 'Lead Software Engineer',
    intro: 'In more than 10 years of experience, I have gone from backend and data engineering to building full products, and I now lead the AI pipeline that turns dense legal documents into knowledge people can search and trust.',
    statement: 'Just having a job is not enough! I always look for opportunities where I can contribute meaningfully, continue learning, and grow alongside the people I work with.',
    about: [
      'I learned to code before AI could do it for me. Back then, tracking down a simple bug could take a couple of days: setting breakpoints in the IDE, stepping through the code line by line, and watching every variable until the problem finally showed itself. That slow, patient debugging taught me how software really behaves, and it still shapes how I work today, even with AI tools at my side.',
      'I\'m the lead software engineer on the AI Pipeline at SCOREalytics, a legal regulatory-intelligence platform. I own the company\'s central LLM gateway, run self-hosted open-weight models, and maintain the pipeline that turns legal documents into searchable, summarised knowledge. Before that I led delivery of the customer platform, from the interface to the APIs behind it.',
      'Before that I spent six years on the backend and data side. At Retreat Guru I led the data infrastructure, running ETL pipelines from 1,000+ SaaS sites into Snowflake, and turned legacy PHP into maintainable Laravel and Symfony systems. Earlier, I ran Scrum for a small development team.',
      'I care about the work that makes a team faster over time: clear engineering standards, honest error reporting, solid tests, and helping newer engineers grow. That now includes AI: shipping LLM-powered features, and making sure AI coding tools follow the same rules as everyone else.',
    ],
    location: 'İstanbul, Türkiye',
    email: 'hi@fatemehrostami.dev',
    linkedin: 'linkedin.com/in/frostami',
    github: 'github.com/timi-ro',
    stackoverflow: 'stackoverflow.com/users/5456543/fatemeh-rostami',
    medium: 'medium.com/@foretoldfatima',
  },
  experience: [
    {
      company: 'SCOREalytics',
      companyUrl: 'https://scorealytics.com/',
      context: 'Legal regulatory-intelligence platform',
      role: 'Lead Software Engineer',
      location: 'United States · Full-time remote',
      period: 'May 2026 – Present',
      achievements: [
        {
          title: 'Leading the AI Pipeline and MultiLLM, the company’s central LLM gateway.',
          detail: 'Own the initiative to make the AI pipeline robust and reusable across internal services and useful for customers. I run MultiLLM as a product, with the other engineering teams as its customers.',
        },
        {
          title: 'Built a single ontology for how the platform’s AI reasons.',
          detail: 'Organised instructions scattered across services into one governed, versioned ontology of the AI’s behaviour, so legal experts can shape and test how it answers.',
        },
        {
          title: 'Running self-hosted models and researching quantized ones.',
          detail: 'Run open-weight models on dedicated GPU machines, including one I set up, to cut inference latency and reliance on paid cloud APIs. I’m researching quantized models in a multi-agent setup where models challenge each other’s answers, weighing cost against accuracy compared with full-size models, and building endpoints that measure GPU and inference performance and cost.',
        },
        {
          title: 'Made the legal-document ingest pipeline faster and correct.',
          detail: 'Own the service that turns legal documents into searchable, summarised knowledge. Profiled it to find where the time really goes, which shaped its new concurrency design, and I’m replacing LLM-based document splitting with deterministic parsing for an expected 20–50× speed-up. I also caught a silent misconfiguration that had quietly degraded search quality.',
        },
        {
          title: 'Led delivery of the new customer platform.',
          detail: 'Before moving to AI, owned the client portal from design handoff to production: a reusable component system, the API layer behind it, a self-service onboarding flow, go-to-market integrations, and an error-handling model that cut alert noise to actionable incidents.',
        },
        {
          title: 'Setting standards and growing the team.',
          detail: 'Wrote the team’s engineering standards and codified them in every repository so AI coding assistants follow the same rules as engineers. Built a structured onboarding curriculum, mentor junior engineers, and help hire for open roles.',
        },
      ],
      technologies: [
        'Legal AI',
        'AI Pipelines',
        'LLM Gateway',
        'Prompt Ontology',
        'Self-Hosted LLMs',
        'Quantized Models',
        'Multi-Agent Verification',
        'GPU Inference',
        'Inference Benchmarking',
        'Document Ingestion',
        'Embeddings',
        'Performance Profiling',
        'API Design',
        'Engineering Standards',
        'Mentoring',
      ],
    },
    {
      company: 'HeyDojo.ai',
      companyUrl: 'https://heydojo.ai/',
      context: 'Voice-first AI workspace for coding, research, media and automation',
      role: 'Quality of Experience Tester',
      location: 'Fractional remote',
      period: 'Oct 2025 – Present',
      achievements: [
        {
          title: 'Agentic AI workflow verification.',
          detail: 'Testing the Solo and Duo work lanes, where one AI lane builds while another reviews, along with voice input and switching between AI model providers, and reporting where responses or hand-offs between lanes break down.',
        },
        {
          title: 'Automation and media tools.',
          detail: 'Checking the built-in browser automation and the image, video, music and speech generation tools, verifying that recordings, screenshots and output files are produced and saved correctly.',
        },
        {
          title: 'Cross-platform desktop testing.',
          detail: 'Testing Dojo Workspace releases on macOS, Windows and Linux, checking installation, updates and core workflows on each platform before release.',
        },
        {
          title: 'Remote access.',
          detail: 'Testing Dojo Connect, the Telegram-based remote access with two-way text and voice messaging.',
        },
        {
          title: 'Bug reports and regression checks.',
          detail: 'Writing clear, reproducible bug reports and re-testing fixes before each release.',
        },
      ],
      technologies: [
        'Manual Testing',
        'Exploratory Testing',
        'Regression Testing',
        'Bug Reporting',
        'macOS',
        'Windows',
        'Linux',
        'LLM Applications',
      ],
    },
    {
      company: 'Retreat Guru',
      companyUrl: 'https://retreat.guru/',
      context: 'Wellness retreat marketplace and booking software',
      role: 'Full-Stack Software Engineer | Data Engineer',
      location: 'Canada · Full-time remote',
      period: 'Feb 2021 – Sep 2025',
      tenure: '4 yrs 8 mos',
      achievements: [
        {
          title: 'Rebuilt legacy WordPress code in Laravel.',
          detail: 'Refactored over 3,000 lines of legacy WordPress code into a structured Laravel architecture, enhancing performance by 40%, and removed technical debt and anti-patterns (tight coupling, God objects) to restore code maintainability and developer velocity.',
        },
        {
          title: 'Normalized legacy database schemas.',
          detail: 'Migrated unstructured JSON data into properly indexed relational tables, improving query performance and data integrity.',
        },
        {
          title: 'Owned the data infrastructure as technical lead.',
          detail: 'Architected, built and maintained ETL pipelines processing data from 1,000+ SaaS sites, and the Snowflake data warehouse behind business intelligence and reporting in Metabase dashboards.',
        },
        {
          title: 'Integrated and optimized the analytics stack.',
          detail: 'Brought together Segment, Rudderstack, PostHog and Google Analytics and optimized data collection, reducing costs while improving data quality.',
        },
        {
          title: 'Built the front end in Vue 3.',
          detail: 'Architected 20+ Vue.js components using the Composition API and TypeScript.',
        },
        {
          title: 'Established the testing framework.',
          detail: 'Set up Vitest and Jest, achieving 85% code coverage.',
        },
        {
          title: 'Worked across the product.',
          detail: 'Contributed to the data warehouse and ETL, the marketplace platform and the SaaS offerings.',
        },
        {
          title: 'Thrived in a distributed team.',
          detail: 'Collaborated across a 9-hour timezone gap, proactively adjusting communication for async workflows, and maintained my own Linux environment while the team used macOS.',
        },
        {
          title: 'Used AI tools to ship faster.',
          detail: 'Used Cursor and Claude Code in day-to-day development.',
        },
      ],
      technologies: [
        'PHP',
        'Laravel',
        'WordPress',
        'Vue.js',
        'TypeScript',
        'Snowflake',
        'Elasticsearch',
        'ETL Pipelines',
        'Metabase',
        'Segment',
        'Rudderstack',
        'PostHog',
        'Vitest',
        'Docker',
        'Linux',
        'CI/CD Pipeline'
      ],
    },
    {
      company: 'Agileful',
      companyUrl: 'https://agileful.com/',
      context: 'Custom software and MVP development agency',
      role: 'Back-End Software Engineer',
      location: 'Germany · Full-time remote',
      period: 'Nov 2020 – Jan 2021',
      tenure: '3 mos',
      achievements: [
        {
          title: 'Rescued a failing platform.',
          detail: 'Joined a critical rescue mission for Co-Dressing, turning a failing French codebase into a production-ready system within one month.',
        },
        {
          title: 'Reverse-engineered a complex Symfony application.',
          detail: 'Debugged it from the inside out, keeping the platform stable for the businesses and end-users who relied on it.',
        },
        {
          title: 'Redesigned the database schema.',
          detail: 'Migrated it to a normalized MySQL structure, which improved data query performance.',
        },
        {
          title: 'Refactored the legacy codebase.',
          detail: 'Applied Separation of Concerns principles throughout, improving code readability and maintainability by 60%.',
        },
      ],
      technologies: ['PHP', 'Symfony', 'MySQL', 'Git', 'Docker', 'Linux'],
    },
    {
      company: 'Hirkan',
      context: 'CRM implementation (OroCRM) and marketing solutions for clients',
      role: 'Full-Stack Software Engineer | Scrum Master',
      location: 'Full-time on-site',
      period: 'Jan 2019 – Mar 2020',
      tenure: '1 yr 3 mos',
      achievements: [
        {
          title: 'Ran the team’s scrum.',
          detail: 'Led daily scrum sessions for a 4-person development team, keeping communication and task coordination effective, and fostered a collaborative environment that improved productivity and sprint delivery.',
        },
        {
          title: 'Mentored junior developers.',
          detail: 'Coached them on backend development best practices, Git workflows and code review processes.',
        },
        {
          title: 'Led marketing platform R&D.',
          detail: 'Spearheaded R&D initiatives to optimize a marketing platform for an online travel agency.',
        },
        {
          title: 'Turned user behavior into UX improvements.',
          detail: 'Analyzed user behavior data with Google Tag Manager and Piwik (Matomo) to enhance the user experience.',
        },
        {
          title: 'Automated data collection.',
          detail: 'Developed a Symfony service that automated data collection, reducing manual processing time by 80% and eliminating data entry errors.',
        },
      ],
      technologies: ['PHP', 'Symfony', 'OroCRM', 'MariaDB', 'Linux', 'Scrum', 'Jira', 'Agile', 'Git', 'Google Tag Manager', 'Matomo'],
    },
  ],
  skills: [
    // AI & LLM
    { name: 'LangChain', category: 'AI & LLM' },
    { name: 'RAG Systems', category: 'AI & LLM' },
    { name: 'Vector Databases', category: 'AI & LLM' },
    { name: 'LLM Integration', category: 'AI & LLM' },
    { name: 'FastAPI', category: 'AI & LLM' },
    { name: 'AI Workflow Automation', category: 'AI & LLM' },
    { name: 'Azure OpenAI', category: 'AI & LLM' },
    { name: 'Azure AI Search (Hybrid & Vector)', category: 'AI & LLM' },
    { name: 'Embeddings & Semantic Ranking', category: 'AI & LLM' },
    { name: 'AI-Assisted Development (Cursor, Claude)', category: 'AI & LLM' },

    // Backend
    { name: 'PHP', category: 'Backend' },
    { name: 'Laravel', category: 'Backend' },
    { name: 'Symfony', category: 'Backend' },
    { name: 'Python', category: 'Backend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Express', category: 'Backend' },
    { name: 'Zod', category: 'Backend' },
    { name: 'Payload CMS', category: 'Backend' },
    { name: 'Go', category: 'Backend' },
    { name: 'RESTful API', category: 'Backend' },
    { name: 'API Design', category: 'Backend' },
    { name: 'Microservices', category: 'Backend' },

    // Frontend
    { name: 'JavaScript', category: 'Frontend' },
    { name: 'TypeScript', category: 'Frontend' },
    { name: 'React', category: 'Frontend' },
    { name: 'Next.js (App Router)', category: 'Frontend' },
    { name: 'tRPC', category: 'Frontend' },
    { name: 'TanStack Query', category: 'Frontend' },
    { name: 'Zustand', category: 'Frontend' },
    { name: 'React Hook Form', category: 'Frontend' },
    { name: 'shadcn/ui & Radix', category: 'Frontend' },
    { name: 'Tailwind CSS', category: 'Frontend' },
    { name: 'Storybook', category: 'Frontend' },
    { name: 'Vue.js', category: 'Frontend' },

    // Database & Data
    { name: 'Azure SQL Server (MSSQL)', category: 'Database' },
    { name: 'SQL (T-SQL)', category: 'Database' },
    { name: 'MySQL', category: 'Database' },
    { name: 'MariaDB', category: 'Database' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'Redis', category: 'Database' },
    { name: 'Elasticsearch / OpenSearch', category: 'Database' },
    { name: 'SQLite', category: 'Database' },
    { name: 'Data Modeling', category: 'Database' },
    { name: 'Schema Migrations', category: 'Database' },

    // Architecture & Design
    { name: 'System Design', category: 'Architecture' },
    { name: 'Clean Architecture', category: 'Architecture' },
    { name: 'SOLID Principles', category: 'Architecture' },
    { name: 'Design Patterns', category: 'Architecture' },
    { name: 'Repository Pattern', category: 'Architecture' },
    { name: 'Service Pattern', category: 'Architecture' },
    { name: 'Factory Pattern', category: 'Architecture' },
    { name: 'DTO Pattern', category: 'Architecture' },
    { name: 'Separation of Concerns', category: 'Architecture' },
    { name: 'Event-Driven', category: 'Architecture' },

    // DevOps & Tools
    { name: 'Docker', category: 'DevOps' },
    { name: 'Kubernetes', category: 'DevOps' },
    { name: 'CI/CD', category: 'DevOps' },
    { name: 'Azure DevOps Pipelines', category: 'DevOps' },
    { name: 'Jenkins', category: 'DevOps' },
    { name: 'Git', category: 'DevOps' },
    { name: 'Monorepos', category: 'DevOps' },
    { name: 'GitLab', category: 'DevOps' },
    { name: 'Github', category: 'DevOps' },
    { name: 'Nginx', category: 'DevOps' },
    { name: 'Linux', category: 'DevOps' },

    // Data Engineering
    { name: 'ETL Pipelines', category: 'Data Engineering' },
    { name: 'Snowflake', category: 'Data Engineering' },
    { name: 'Metabase', category: 'Data Engineering' },
    { name: 'Kibana', category: 'Data Engineering' },
    { name: 'Segment', category: 'Data Engineering' },
    { name: 'Rudderstack', category: 'Data Engineering' },
    { name: 'PostHog', category: 'Data Engineering' },
    { name: 'Google Analytics', category: 'Data Engineering' },

    // Cloud & Infrastructure
    { name: 'Amazon S3', category: 'Cloud' },
    { name: 'Azure Blob Storage', category: 'Cloud' },
    { name: 'Azure Storage Queue', category: 'Cloud' },
    { name: 'Azure Key Vault', category: 'Cloud' },
    { name: 'Cloudflare', category: 'Cloud' },

    // Auth & Integrations
    { name: 'Clerk (Auth, Organizations, Webhooks)', category: 'Integrations' },
    { name: 'HubSpot', category: 'Integrations' },
    { name: 'OroCRM', category: 'Integrations' },
    { name: 'Postmark', category: 'Integrations' },

    // Testing & Quality
    { name: 'Vitest', category: 'Testing' },
    { name: 'Jest', category: 'Testing' },
    { name: 'React Testing Library', category: 'Testing' },
    { name: 'Playwright', category: 'Testing' },
    { name: 'Cypress', category: 'Testing' },
    { name: 'RobotFramework', category: 'Testing' },
    { name: 'SonarQube', category: 'Testing' },
    { name: 'Test Plans & QA', category: 'Testing' },

    // Monitoring & Security
    { name: 'Sentry', category: 'Monitoring' },
    { name: 'GlitchTip', category: 'Monitoring' },
    { name: 'Snyk', category: 'Monitoring' },
    { name: 'Observability', category: 'Monitoring' },
    { name: 'Performance Optimization', category: 'Monitoring' },

    // Leadership & Process
    { name: 'Technical Leadership', category: 'Leadership' },
    { name: 'Scrum', category: 'Leadership' },
    { name: 'Agile', category: 'Leadership' },
    { name: 'Jira', category: 'Leadership' },
    { name: 'Code Review', category: 'Leadership' },
    { name: 'Mentoring', category: 'Leadership' },
    { name: 'Legacy Refactoring', category: 'Leadership' },
  ],
};