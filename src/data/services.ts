export type Service = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  description: string;
  icon: 'workflow' | 'crm' | 'agent' | 'web' | 'lead';
  category: string;
  idealFor: string[];
  capabilities: { title: string; description: string }[];
  process: string[];
  tools: string[];
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: 'ai-workflow-automation',
    title: 'AI & Workflow Automation',
    eyebrow: 'SMART BUSINESS SYSTEMS',
    summary: 'Connect the tools you already use and automate repeatable work so your team can focus on higher-value tasks.',
    description: 'PHILUX DIGITAL maps the way work moves through your business, identifies repetitive steps and designs practical automations around your real process. We build workflows that move information between tools, route tasks, trigger notifications and support consistent operations.',
    icon: 'workflow',
    category: 'Smart Business Systems',
    idealFor: ['Teams copying information between apps', 'Businesses managing enquiries manually', 'Operations with repetitive approvals or notifications', 'Organisations that need more reliable data hand-offs'],
    capabilities: [
      { title: 'Process mapping', description: 'Document triggers, decisions, hand-offs and exceptions before automating a process.' },
      { title: 'App integrations', description: 'Connect business applications through supported integrations, webhooks and APIs.' },
      { title: 'Data movement & routing', description: 'Capture, validate, transform and route information to the right system or person.' },
      { title: 'AI-assisted workflows', description: 'Introduce AI for defined tasks such as classification, summarisation or information extraction, with human review where needed.' },
      { title: 'Testing & documentation', description: 'Test normal and exception paths, document the workflow and hand over operating guidance.' }
    ],
    process: ['Discover the current process and its pain points.', 'Map the desired workflow, conditions and exception paths.', 'Build and connect the agreed tools.', 'Test the workflow with realistic scenarios.', 'Document the setup and provide agreed handover or support.'],
    tools: ['n8n', 'Make.com', 'Zapier', 'Airtable', 'monday.com', 'APIs & webhooks'],
    faqs: [
      { question: 'Can you automate a process that uses several different apps?', answer: 'Yes, where the applications provide a supported integration, API or webhook. We first confirm the available access and technical limits, then map the hand-offs.' },
      { question: 'Do I need to replace my existing software?', answer: 'Not necessarily. The first option is usually to improve and connect tools you already use. A replacement is considered only when the current tool cannot meet the requirement.' },
      { question: 'Will the workflow run without supervision?', answer: 'Routine steps can run automatically, but sensitive decisions, unusual cases and high-impact actions may need human approval. The workflow is designed around the level of control your process requires.' }
    ]
  },
  {
    slug: 'crm-implementation',
    title: 'CRM Implementation',
    eyebrow: 'CUSTOMER & PIPELINE SYSTEMS',
    summary: 'Organise contacts, sales pipelines and follow-up activities inside a CRM configured around the way your business works.',
    description: 'A CRM should make customer information easier to understand and act on. PHILUX DIGITAL helps configure customer records, pipelines, fields, stages, follow-up rules and reporting so your team can manage enquiries and relationships with more consistency.',
    icon: 'crm',
    category: 'Smart Business Systems',
    idealFor: ['Small businesses moving away from scattered spreadsheets', 'Teams that need a clear view of enquiries and follow-ups', 'Businesses setting up a CRM for the first time', 'Organisations that need better contact and pipeline organisation'],
    capabilities: [
      { title: 'CRM setup & configuration', description: 'Configure the workspace, users, permissions and core settings for the agreed use case.' },
      { title: 'Pipeline design', description: 'Create stages and movement rules that reflect how enquiries become customers.' },
      { title: 'Contact data structure', description: 'Set up fields, tags and record conventions that keep information usable.' },
      { title: 'Follow-up automation', description: 'Configure appropriate task reminders, notifications and communication triggers.' },
      { title: 'Reporting & handover', description: 'Create useful views and provide guidance for day-to-day CRM use.' }
    ],
    process: ['Review current customer and lead management practices.', 'Design the CRM structure and pipeline.', 'Configure records, fields, users and workflows.', 'Test key user journeys and reporting.', 'Provide handover notes and agreed optimisation support.'],
    tools: ['GoHighLevel', 'Airtable', 'ActiveCampaign', 'Salesforce', 'Other supported CRM platforms'],
    faqs: [
      { question: 'Can you set up GoHighLevel?', answer: 'Yes. Scope can include account configuration, pipelines, contact organisation, forms, calendars and agreed automation workflows.' },
      { question: 'Can you work with an existing CRM?', answer: 'Yes. We can review the current setup, identify configuration gaps and recommend a practical improvement plan before making changes.' },
      { question: 'Will you migrate all our customer data?', answer: 'Data migration can be included when the source data, destination system and access permissions are confirmed. The scope should account for data quality, duplicates and field mapping.' }
    ]
  },
  {
    slug: 'ai-agents',
    title: 'AI Agents & Intelligent Assistants',
    eyebrow: 'AI-POWERED BUSINESS SUPPORT',
    summary: 'Build task-focused AI assistants that can answer questions, collect information and support defined business workflows.',
    description: 'PHILUX DIGITAL designs AI assistants around specific business tasks rather than adding AI without a clear purpose. Depending on the use case, an assistant may work with a knowledge source, collect structured details, call approved tools or pass a conversation to a human team member.',
    icon: 'agent',
    category: 'Smart Business Systems',
    idealFor: ['Businesses answering recurring customer questions', 'Teams that need structured enquiry collection', 'Operations that need an AI-assisted internal knowledge interface', 'Businesses exploring voice or chat-based automation'],
    capabilities: [
      { title: 'Use-case definition', description: 'Define the assistant’s role, boundaries, expected inputs and escalation points.' },
      { title: 'Knowledge-grounded responses', description: 'Organise approved business information for retrieval and use in responses.' },
      { title: 'Task execution & integrations', description: 'Connect supported tools for specific actions such as logging an enquiry or checking a calendar.' },
      { title: 'Conversation design', description: 'Design clear prompts, information collection steps and human hand-off behaviour.' },
      { title: 'Evaluation & safeguards', description: 'Test typical and edge-case conversations, restrict actions and define when the assistant should defer.' }
    ],
    process: ['Choose a specific task and define success criteria.', 'Prepare the approved knowledge and connected tools.', 'Design the assistant instructions and conversation flow.', 'Test for accuracy, boundaries and hand-off behaviour.', 'Deploy within the agreed channel and review performance.'],
    tools: ['OpenAI', 'n8n', 'ElevenLabs', 'APIs & webhooks', 'Approved knowledge sources'],
    faqs: [
      { question: 'Can an AI agent take actions, not just answer questions?', answer: 'It can perform defined actions when connected to approved tools and APIs. Permissions, confirmation steps and activity logging should be designed around the risk of each action.' },
      { question: 'Can the assistant use our company documents?', answer: 'Yes, subject to the file formats, access rights and quality of the source material. Only information approved for the assistant should be included.' },
      { question: 'Does an AI assistant replace staff?', answer: 'The goal is to support defined tasks and reduce routine workload. Human oversight remains important for complex, sensitive or consequential decisions.' }
    ]
  },
  {
    slug: 'web-development',
    title: 'Website Development',
    eyebrow: 'WEB & DIGITAL PRESENCE',
    summary: 'Create a professional website that explains your value, builds trust and gives visitors a clear next step.',
    description: 'Your website is often the first detailed interaction someone has with your business. PHILUX DIGITAL plans and develops responsive websites with clear information architecture, accessible layouts, search-friendly page structure and practical enquiry journeys.',
    icon: 'web',
    category: 'Web & Digital Presence',
    idealFor: ['Startups and small businesses establishing an online presence', 'Businesses refreshing an outdated website', 'Service providers that need clearer service pages', 'Organisations that need landing pages for campaigns'],
    capabilities: [
      { title: 'Website planning', description: 'Define audiences, page structure, content priorities and conversion paths.' },
      { title: 'WordPress development', description: 'Build and configure WordPress websites suited to the agreed content and maintenance needs.' },
      { title: 'Responsive design', description: 'Create layouts that work across desktop, tablet and mobile screen sizes.' },
      { title: 'On-page SEO foundations', description: 'Implement page titles, descriptions, headings, internal links and structured content.' },
      { title: 'Launch & handover', description: 'Check core pages and forms, then provide an agreed handover for routine updates.' }
    ],
    process: ['Discuss audience, objectives and content requirements.', 'Plan the sitemap, navigation and page content.', 'Design and develop the agreed website.', 'Review responsive behaviour, links, metadata and forms.', 'Prepare the launch package and handover.'],
    tools: ['WordPress', 'HTML & CSS', 'JavaScript', 'Astro', 'TypeScript', 'Tailwind CSS'],
    faqs: [
      { question: 'Do you build WordPress websites?', answer: 'Yes. WordPress development is a core service, including business websites, service pages and landing pages.' },
      { question: 'Can you redesign an existing website?', answer: 'Yes. We can review the current site, preserve useful content and URLs where practical, then plan an improved structure and user experience.' },
      { question: 'Will SEO be included?', answer: 'The agreed build can include technical and on-page SEO foundations. Search rankings depend on competition, content quality, authority and ongoing optimisation; they cannot be guaranteed.' }
    ]
  },
  {
    slug: 'lead-generation',
    title: 'Lead Generation & Prospect Research',
    eyebrow: 'BUSINESS GROWTH SOLUTIONS',
    summary: 'Build organised, relevant prospect lists and lead processes that give your team a clearer starting point for outreach.',
    description: 'Effective lead generation starts with understanding who a business wants to reach. PHILUX DIGITAL supports prospect research, business data organisation and lead capture processes so teams can work from structured, relevant information rather than scattered lists.',
    icon: 'lead',
    category: 'Business Growth Solutions',
    idealFor: ['B2B businesses defining a target account list', 'Teams that need structured prospect research', 'Businesses organising inbound enquiries', 'Companies that want CRM-ready lead information'],
    capabilities: [
      { title: 'Target audience definition', description: 'Clarify industries, roles, locations and other criteria for the ideal prospect.' },
      { title: 'Prospect research', description: 'Identify relevant companies and contacts using approved research methods and sources.' },
      { title: 'Data organisation', description: 'Structure records, source notes and fields for practical use and review.' },
      { title: 'Lead capture systems', description: 'Connect enquiry forms and lead sources to a CRM or agreed database.' },
      { title: 'Handover & quality checks', description: 'Review records against agreed criteria and provide the resulting dataset or workflow.' }
    ],
    process: ['Agree the ideal customer profile and target criteria.', 'Research and collect prospects using permitted sources.', 'Validate and organise the available information.', 'Deliver the agreed list or connect it to the client’s system.', 'Review quality against the agreed acceptance criteria.'],
    tools: ['LinkedIn Sales Navigator', 'Airtable', 'CRM platforms', 'SalesQL', 'Spreadsheet workflows'],
    faqs: [
      { question: 'Can you research prospects in Nigeria and other markets?', answer: 'Yes. The target location and prospect criteria are agreed before research begins. Availability and verification depth vary by market and source.' },
      { question: 'Can the leads be delivered in our CRM?', answer: 'Where the CRM supports an approved import or integration, records can be prepared or connected to the agreed fields and format.' },
      { question: 'Do you guarantee a specific number of sales?', answer: 'No. Lead research can improve targeting and organisation, but sales outcomes depend on offer, timing, outreach, pricing and the client’s sales process.' }
    ]
  }
];

export const servicePillars = [
  {
    title: 'Smart Business Systems',
    number: '01',
    description: 'Connect your tools, organise customer information and reduce repetitive work with practical automation and AI-enabled systems.',
    serviceSlugs: ['ai-workflow-automation', 'crm-implementation', 'ai-agents']
  },
  {
    title: 'Web & Digital Presence',
    number: '02',
    description: 'Build a clear, credible online presence with responsive websites and structured digital experiences.',
    serviceSlugs: ['web-development']
  },
  {
    title: 'Business Growth Solutions',
    number: '03',
    description: 'Give your business a more organised starting point for prospect research, lead capture and customer acquisition.',
    serviceSlugs: ['lead-generation']
  }
];
