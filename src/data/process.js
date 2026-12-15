/** The delivery lifecycle — a true sequence, so it is numbered. */
export const processStages = [
  {
    id: 'discover',
    number: '01',
    name: 'Discover',
    summary:
      'We learn how your business works today, who the users are and what success should look like.',
    outputs: ['Stakeholder interviews', 'Process and data audit', 'Success measures'],
    glyph: 'discover',
  },
  {
    id: 'strategize',
    number: '02',
    name: 'Strategize',
    summary:
      'We turn findings into a scoped plan: priorities, architecture, milestones and a realistic budget.',
    outputs: ['Scope and roadmap', 'Solution architecture', 'Estimate and milestones'],
    glyph: 'strategize',
  },
  {
    id: 'design',
    number: '03',
    name: 'Design',
    summary:
      'Flows, wireframes and prototypes are tested with real users before a line of production code.',
    outputs: ['User flows', 'Clickable prototype', 'Design system'],
    glyph: 'design',
  },
  {
    id: 'develop',
    number: '04',
    name: 'Develop',
    summary:
      'We build in short iterations with code reviews and a working demo at the end of every cycle.',
    outputs: ['Iterative releases', 'Code reviews', 'Regular demos'],
    glyph: 'develop',
  },
  {
    id: 'test',
    number: '05',
    name: 'Test',
    summary:
      'Automated and manual testing covers functionality, performance, accessibility and security.',
    outputs: ['Automated test suites', 'Performance checks', 'Security review'],
    glyph: 'test',
  },
  {
    id: 'deploy',
    number: '06',
    name: 'Deploy',
    summary:
      'Releases go out through automated pipelines with monitoring, backups and a rollback plan.',
    outputs: ['CI/CD pipeline', 'Monitoring and alerts', 'Launch checklist'],
    glyph: 'deploy',
  },
  {
    id: 'scale',
    number: '07',
    name: 'Scale',
    summary:
      'After launch we measure, improve and extend — so the product grows with your business.',
    outputs: ['Usage analytics', 'Improvement backlog', 'Ongoing support'],
    glyph: 'scale',
  },
]
