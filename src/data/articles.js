/**
 * Insights articles. Body content is an array of blocks:
 * { type: 'p' | 'h2' | 'list' | 'quote', text | items }.
 */
export const articleCategories = [
  { id: 'software-engineering', name: 'Software Engineering', letter: 'S' },
  { id: 'artificial-intelligence', name: 'Artificial Intelligence', letter: 'A' },
  { id: 'digital-transformation', name: 'Digital Transformation', letter: 'D' },
  { id: 'business-automation', name: 'Business Automation', letter: 'B' },
  { id: 'cloud-devops', name: 'Cloud & DevOps', letter: 'C' },
  { id: 'technology-trends', name: 'Technology Trends', letter: 'T' },
]

export const articles = [
  {
    slug: 'choose-a-boring-stack-on-purpose',
    title: 'Choose a boring stack on purpose',
    category: 'software-engineering',
    excerpt:
      'Business software lives for years. The technology choices that feel least exciting are often the ones that keep it maintainable.',
    readingTime: 5,
    author: 'Tech26 Editorial',
    body: [
      {
        type: 'p',
        text: 'Most business software is not a weekend experiment. An inventory system, a billing platform or a customer portal is expected to run for years, survive several team changes and absorb a steady stream of new requirements. That changes what a “good” technology choice looks like.',
      },
      { type: 'h2', text: 'Proven beats novel for core systems' },
      {
        type: 'p',
        text: 'Mature frameworks and databases come with documentation, answered questions, security patches and a hiring pool. When something breaks at 9 p.m. before a month-end close, you want a problem thousands of developers have already solved — not one you are the first to discover.',
      },
      {
        type: 'list',
        items: [
          'Pick a relational database unless you have a clear reason not to.',
          'Prefer one well-understood backend language over several fashionable ones.',
          'Keep the number of moving parts proportional to the size of the team.',
        ],
      },
      { type: 'h2', text: 'Save novelty for where it pays' },
      {
        type: 'p',
        text: 'This is not an argument against new technology. It is an argument for spending your “innovation budget” where users feel it: an AI feature that removes hours of manual work, a faster interface, a better mobile experience. The plumbing underneath should be the least surprising part of the system.',
      },
      {
        type: 'quote',
        text: 'The best stack is the one your team can still change confidently two years from now.',
      },
      {
        type: 'p',
        text: 'When we start a project, we write down why each major technology was chosen. That short record becomes invaluable later, when someone new asks whether a decision still holds.',
      },
    ],
  },
  {
    slug: 'where-ai-assistants-earn-their-keep',
    title: 'Where AI assistants actually earn their keep',
    category: 'artificial-intelligence',
    excerpt:
      'Not every process needs AI. The ones that benefit most share a few traits — and they are easier to spot than you might think.',
    readingTime: 6,
    author: 'Tech26 Editorial',
    body: [
      {
        type: 'p',
        text: 'Language models can draft, summarise, classify and search. That breadth makes it tempting to add AI everywhere. In practice, the projects that deliver lasting value tend to look alike.',
      },
      { type: 'h2', text: 'Three traits of a good AI use case' },
      {
        type: 'list',
        items: [
          'The work is repetitive and text-heavy: emails, invoices, contracts, support tickets.',
          'A person can check the result quickly, even if producing it takes time.',
          'Mistakes are recoverable, because a human reviews before anything irreversible happens.',
        ],
      },
      {
        type: 'p',
        text: 'Document extraction is a classic example. Reading a supplier invoice and filling twelve fields takes a person minutes; checking that twelve pre-filled fields are correct takes seconds. The AI does the slow part, the person keeps the judgement.',
      },
      { type: 'h2', text: 'Ground answers in your own data' },
      {
        type: 'p',
        text: 'For assistants that answer questions, retrieval-augmented generation (RAG) is usually the right pattern: the system searches your documents first and answers only from what it finds, with citations. That makes answers verifiable and keeps the model from inventing policy.',
      },
      {
        type: 'quote',
        text: 'If nobody can check the answer, the assistant is not ready for production.',
      },
      {
        type: 'p',
        text: 'Before building, we create a small evaluation set — real questions with known good answers. It turns “the demo looked great” into a measurable quality bar, and it tells you when a model change helps or hurts.',
      },
    ],
  },
  {
    slug: 'digital-transformation-starts-with-one-process',
    title: 'Digital transformation starts with one process, not a platform',
    category: 'digital-transformation',
    excerpt:
      'Large transformation programmes stall because they try to change everything at once. Start with the process that hurts most.',
    readingTime: 5,
    author: 'Tech26 Editorial',
    body: [
      {
        type: 'p',
        text: '“Digital transformation” often arrives as a platform purchase and a long implementation plan. Months later, teams are still working the old way, now with one more system to update.',
      },
      { type: 'h2', text: 'Find the process with the most friction' },
      {
        type: 'p',
        text: 'Ask each team where they re-type data, wait for approvals or chase information. One process usually stands out — quotations, purchase approvals, stock transfers, customer onboarding. Digitise that first, end to end.',
      },
      {
        type: 'list',
        items: [
          'Map the process as it really runs today, including the workarounds.',
          'Remove steps before automating them.',
          'Measure one thing before and after: time, errors or turnaround.',
        ],
      },
      { type: 'h2', text: 'Let success fund the next step' },
      {
        type: 'p',
        text: 'A single process that visibly improves builds trust and budget for the next. Over a year, a sequence of focused improvements usually achieves more than one large programme — and every step is useful on its own.',
      },
    ],
  },
  {
    slug: 'automate-the-handoff-not-the-job',
    title: 'Automate the handoff, not the job',
    category: 'business-automation',
    excerpt:
      'The most valuable automation rarely replaces a role. It removes the waiting, chasing and re-keying between people.',
    readingTime: 4,
    author: 'Tech26 Editorial',
    body: [
      {
        type: 'p',
        text: 'Look closely at a slow process and you will usually find that the work itself is quick. The delay lives in the handoffs: an approval waiting in an inbox, data copied from one tool to another, a follow-up nobody sent.',
      },
      { type: 'h2', text: 'Where handoffs hide' },
      {
        type: 'list',
        items: [
          'Form submissions that someone re-enters into another system.',
          'Approvals that depend on a reminder call.',
          'Status updates customers have to ask for.',
        ],
      },
      {
        type: 'p',
        text: 'Each of these can be automated with a simple, reliable workflow: capture the data once, route it to the right person, notify the next step and record what happened. No AI required — although AI can help classify or extract data when the input is unstructured.',
      },
      {
        type: 'quote',
        text: 'Good automation is invisible. People simply notice that things arrive when they should.',
      },
    ],
  },
  {
    slug: 'your-first-deployment-pipeline-should-be-small',
    title: 'Your first deployment pipeline should be small',
    category: 'cloud-devops',
    excerpt:
      'You do not need a platform team to deploy safely. A short, reliable pipeline beats an ambitious one nobody trusts.',
    readingTime: 5,
    author: 'Tech26 Editorial',
    body: [
      {
        type: 'p',
        text: 'Many teams still deploy by connecting to a server and running commands by hand. It works — until the person who knows the steps is on leave, or a missed step takes the site down.',
      },
      { type: 'h2', text: 'Start with four steps' },
      {
        type: 'list',
        items: [
          'Run the tests on every pull request.',
          'Build one artefact (often a container image) per release.',
          'Deploy that same artefact to staging, then production.',
          'Keep the previous version ready for a one-command rollback.',
        ],
      },
      {
        type: 'p',
        text: 'Tools such as GitHub Actions and Docker make this achievable in days, not months. Once it runs reliably, add what you need next: security scanning, preview environments, infrastructure as code.',
      },
      { type: 'h2', text: 'Make it observable' },
      {
        type: 'p',
        text: 'A deployment is not finished when the pipeline turns green. Basic uptime checks, error tracking and a dashboard for key metrics tell you whether the release actually worked for users.',
      },
    ],
  },
  {
    slug: 'five-questions-before-following-a-technology-trend',
    title: 'Five questions to ask before following a technology trend',
    category: 'technology-trends',
    excerpt:
      'New tools appear every week. A short checklist helps separate the ones worth adopting from the ones worth watching.',
    readingTime: 4,
    author: 'Tech26 Editorial',
    body: [
      {
        type: 'p',
        text: 'Technology trends move faster than most businesses can — or should. Before committing budget to something new, it helps to ask the same five questions every time.',
      },
      {
        type: 'list',
        items: [
          'What specific problem does this solve for our customers or team?',
          'What would we stop doing, or stop paying for, if we adopted it?',
          'Who will maintain it in two years?',
          'Can we try it on one small, reversible project first?',
          'How will we know it worked?',
        ],
      },
      {
        type: 'p',
        text: 'If the answers are vague, the trend is worth watching rather than adopting. If they are concrete, run a small pilot with a clear success measure — and decide based on results rather than excitement.',
      },
      {
        type: 'quote',
        text: 'Adopt technology for a reason you can write in one sentence.',
      },
    ],
  },
]

export const getArticle = (slug) => articles.find((article) => article.slug === slug)
export const getCategory = (id) => articleCategories.find((category) => category.id === id)
