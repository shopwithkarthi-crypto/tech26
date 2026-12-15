/** Technology stack, grouped by layer. */
export const techCategories = [
  {
    id: 'frontend',
    name: 'Frontend',
    description: 'Fast, accessible interfaces built from reusable components.',
    items: ['React.js', 'Next.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    name: 'Backend',
    description: 'Dependable services and APIs, chosen for the problem at hand.',
    items: ['Node.js', 'Express.js', 'Spring Boot', 'Python', 'REST APIs'],
  },
  {
    id: 'mobile',
    name: 'Mobile',
    description: 'Cross-platform apps for iOS and Android from one codebase.',
    items: ['Flutter', 'React Native'],
  },
  {
    id: 'database',
    name: 'Database',
    description: 'Relational, document and in-memory stores matched to the data.',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'],
  },
  {
    id: 'cloud',
    name: 'Cloud & Infrastructure',
    description: 'Containerised, automated and observable infrastructure.',
    items: ['AWS', 'Microsoft Azure', 'Docker', 'Kubernetes', 'NGINX', 'GitHub Actions'],
  },
  {
    id: 'ai',
    name: 'AI & Automation',
    description: 'Language models and automation, applied with guardrails.',
    items: ['OpenAI', 'Claude', 'Gemini', 'AI Agents', 'RAG Systems', 'Workflow Automation'],
  },
]

export const allTechnologies = techCategories.flatMap((category) => category.items)
