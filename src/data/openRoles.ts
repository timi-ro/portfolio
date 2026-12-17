// Roles shown on the hidden /join page. Keep the wording high level: the page is public to anyone
// with the link.
export interface OpenRole {
  id: string;
  title: string;
  openings: number;
  summary: string;
}

export const openRoles: OpenRole[] = [
  {
    id: 'junior-software-developer',
    title: 'Junior Software Developer',
    openings: 3,
    summary:
      'Early in your career and eager to grow? Join a growing engineering team building a legal AI platform, working anywhere from the customer-facing product to the AI behind it, with mentoring along the way. Tell me where you’re strongest and we’ll find the right fit.',
  },
];

// The candidates Worker (workers/candidates), which files each application in Notion. Fill this
// in with the URL `wrangler deploy` prints. Until then the form says applications aren't open yet.
export const CANDIDATES_ENDPOINT = 'https://candidates.fatemehrostami.workers.dev';
