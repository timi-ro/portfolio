// The role shown on the hidden /join page. The page is public to anyone with the link.
export const positionTitle = 'Junior Software Engineer';

export interface JobDescription {
  stack?: string[];
  role: string[];
  responsibilities: string[];
  firstSixMonths?: { title: string; detail: string }[];
  required: string[];
  preferred: string[];
}

// The tracks within it. Candidates pick one, and its title is what lands in Notion's Role column.
export interface OpenRole {
  id: string;
  label: string;
  title: string;
  openings: number;
  job: JobDescription;
}

// The two things every candidate must be able to do, shown prominently and confirmed in the form
export const mustHaves = [
  {
    title: 'English-speaking',
    detail: 'You work in English every day: in code reviews, meetings and messages with the team.',
  },
  {
    title: 'Istanbul-based, hybrid remote',
    detail: 'You live in Istanbul. Work remotely most of the time, and meet the team in person every two weeks.',
  },
];

export const company =
  'Scorealytics is a legal technology startup building software that uses AI to help organizations understand the risks and opportunities created by changing laws and regulations. We’re a small, growing engineering team: you’ll learn quickly, own real features and have a meaningful impact on the product.';

// Requirements every track shares
const sharedRequired = {
  first: [
    'Comfortable working in English, spoken and written.',
    'Based in Istanbul, and able to meet the team in person every two weeks.',
  ],
  last: [
    'Experience with Git.',
    'Experience with a team chat tool such as Microsoft Teams or Slack.',
    'A strong willingness to learn, experiment and contribute ideas.',
  ],
};
const earlyCareer =
  'You don’t need years of professional experience. Recent graduates, current students with relevant experience and developers early in their careers are all welcome.';

// From the company's job description
const frontendJob: JobDescription = {
  stack: ['React', 'Next.js', 'TypeScript'],
  role: [
    `${earlyCareer} What matters most is a solid foundation in frontend development, curiosity, initiative and a willingness to learn.`,
    'We use AI-powered development tools every day. You should be comfortable using AI to help design, build, debug and improve frontend applications, while understanding the code you produce.',
  ],
  responsibilities: [
    'Develop and maintain frontend features using React, Next.js and TypeScript.',
    'Turn Figma designs into user interfaces.',
    'Use AI-powered development tools to speed up your work.',
    'Collaborate with other engineers using Git.',
    'Work with APIs and data from backend services, and build interfaces on top of databases and search.',
    'Take part in discussions about product features, usability and technical improvements, and suggest ideas.',
  ],
  firstSixMonths: [
    {
      title: 'Improve the customer-facing portal',
      detail: 'Gather customer feedback and make changes to the portal based on what customers need.',
    },
    {
      title: 'Improve email notifications',
      detail: 'Refine our notification templates, and help design a flexible system for managing many types of them.',
    },
    {
      title: 'Make it faster with caching',
      detail: 'Refine our caching layer so the portal renders, and email templates fill with data, much faster.',
    },
    {
      title: 'Design templates for AI deliverables',
      detail: 'Help build the templates our AI agents use for customer deliverables, with a consistent look and feel.',
    },
  ],
  required: [
    ...sharedRequired.first,
    'Familiarity with React and Next.js, and experience with TypeScript.',
    'Experience working from Figma designs.',
    'Experience with AI-powered development tools, and able to explain why you’d choose one model or tool over another.',
    ...sharedRequired.last,
  ],
  preferred: [
    'MongoDB',
    'Elasticsearch or OpenSearch',
    'SQL or Microsoft SQL Server',
    'Exposure to legal tech, regulatory compliance or legal research',
    'Building AI-assisted applications',
    'Cursor or similar AI-powered IDEs',
  ],
};

// Draft: written for this page, not from a company job description
const aiJob: JobDescription = {
  role: [
    'AI agents are at the heart of our product: they help customers make sense of changing laws and regulations, and produce the deliverables they rely on. You’ll focus on the AI agent, improving how it reasons, what it produces and how reliable its answers are, working alongside the engineers who run our AI pipeline and LLM infrastructure.',
    `${earlyCareer} What matters most is a solid programming foundation, real curiosity about how large language models behave, and a willingness to learn.`,
  ],
  responsibilities: [
    'Build and improve the AI agent at the heart of the product.',
    'Write, test and refine the prompts and instructions the agent follows.',
    'Check the agent’s answers for accuracy and consistency, and help build ways to measure them.',
    'Develop the templates the agent uses for customer deliverables, together with the frontend engineers.',
    'Work with the APIs, data and search systems that feed the agent.',
    'Take part in discussions about product features and technical improvements, and suggest ideas.',
  ],
  required: [
    ...sharedRequired.first,
    'A solid foundation in programming and software development.',
    'Hands-on experience building something with large language models, in a job, a course or a project of your own.',
    'Experience with AI-powered development tools, and able to explain why you’d choose one model or tool over another.',
    ...sharedRequired.last,
  ],
  preferred: [
    'Prompt engineering, retrieval-augmented generation (RAG) or embeddings',
    'Evaluating or testing LLM output',
    'Elasticsearch or OpenSearch',
    'MongoDB',
    'Exposure to legal tech, regulatory compliance or legal research',
  ],
};

export const openRoles: OpenRole[] = [
  { id: 'frontend', label: 'Frontend', title: 'Junior Software Engineer – Frontend', openings: 2, job: frontendJob },
  { id: 'ai', label: 'AI', title: 'Junior Software Engineer – AI', openings: 1, job: aiJob },
];

// The candidates Worker (workers/candidates), which files each application in Notion. Fill this
// in with the URL `wrangler deploy` prints. Until then the form says applications aren't open yet.
export const CANDIDATES_ENDPOINT = 'https://candidates.fatemehrostami.workers.dev';
