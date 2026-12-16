export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Article = {
  slug: string;
  title: string;
  category: string;
  description: string;
  readingTime: string;
  updated: string;
  intro: string;
  sections: ArticleSection[];
};

export const articles: Article[] = [
  {
    slug: 'practical-workflow-automation',
    title: 'Practical Workflow Automation: Where Should a Business Start?',
    category: 'Workflow Automation',
    description: 'A practical guide to identifying repeatable business tasks, mapping processes and choosing a sensible first automation.',
    readingTime: '6 min read',
    updated: 'December 2026',
    intro: 'Workflow automation is most useful when it removes a clear operational bottleneck. Before choosing a platform or connecting applications, understand the process, the people involved and the exceptions that can occur.',
    sections: [
      { heading: 'Start with a repeated task, not a tool', paragraphs: ['Look for work that happens regularly and follows recognisable steps. Examples include copying enquiry details into a spreadsheet, sending an acknowledgement after a form is submitted, assigning a task when a status changes or notifying a manager when a record needs attention.', 'A good first candidate is frequent enough to matter, structured enough to map and low-risk enough to test safely.'] },
      { heading: 'Map the process from trigger to outcome', paragraphs: ['Write down what starts the process, what information is required, which decisions are made, who receives the result and what should happen when information is missing. This simple map exposes hidden assumptions before they become automation errors.'], bullets: ['Trigger: what event starts the workflow?', 'Inputs: what information must be present?', 'Rules: what conditions change the next step?', 'Actions: which records, messages or tasks are created?', 'Exceptions: when should a person review the case?'] },
      { heading: 'Choose tools around the existing environment', paragraphs: ['Platforms such as n8n, Make.com and Zapier can connect applications and automate defined steps. Airtable and monday.com can provide structured places to store and track work. The right choice depends on the applications already in use, integration access, data sensitivity, maintenance needs and the complexity of the process.', 'Avoid choosing a platform only because it is popular. First confirm that it can connect to the systems involved and that the workflow can be maintained by the people responsible for it.'] },
      { heading: 'Test ordinary cases and exceptions', paragraphs: ['A workflow should be tested with realistic examples, including missing fields, duplicate submissions, invalid values and service interruptions. Decide which errors should be retried, which should stop the process and which should be escalated to a person.', 'For consequential actions, introduce approval steps and keep a record of what the automation did. Automation should make a process more dependable, not hide how decisions are made.'] },
      { heading: 'Improve one process before expanding', paragraphs: ['Start with a small, measurable workflow. Observe whether it is used correctly, whether the data is reliable and whether the hand-offs make sense. Once the process is stable, extend the pattern to the next bottleneck.', 'PHILUX DIGITAL helps businesses map, build and document practical automations around their existing applications and operating needs.'] }
    ]
  },
  {
    slug: 'crm-implementation-small-business',
    title: 'CRM Implementation for Small Businesses: A Clear Starting Framework',
    category: 'CRM Systems',
    description: 'Understand the foundations of a usable CRM: customer records, pipeline stages, ownership, follow-up and reporting.',
    readingTime: '7 min read',
    updated: 'December 2026',
    intro: 'A CRM is more than a place to store names and phone numbers. When it is set up properly, it gives a business a shared view of enquiries, conversations, next steps and customer relationships.',
    sections: [
      { heading: 'Define the job the CRM must do', paragraphs: ['Before choosing software, identify the information your team needs to see and the decisions the CRM should support. A small service business may need to track enquiries, consultations, proposals and follow-up. A different business may need recurring customer records, service requests or account ownership.', 'Keep the first implementation focused. A CRM that tries to model every possible future process can become difficult to use before the team has adopted it.'] },
      { heading: 'Design a pipeline that reflects the real process', paragraphs: ['Pipeline stages should describe meaningful changes in the customer journey. Each stage needs a clear definition so two team members do not classify the same enquiry differently.', 'For every active record, make the next action and its owner visible. This helps prevent enquiries from sitting in the system without a clear follow-up.'] },
      { heading: 'Agree on a simple data standard', paragraphs: ['Decide which fields are essential, how records should be named and how duplicate contacts will be handled. Use tags and custom fields only when they support a practical segment, workflow or report.', 'If information is imported from spreadsheets, review its quality first. Inconsistent phone formats, duplicate rows and unclear field labels can create problems that continue after migration.'] },
      { heading: 'Automate reminders before complex campaigns', paragraphs: ['Useful early automations include notifying an owner when a new enquiry arrives, creating a task when a record reaches a stage and reminding the team when a follow-up date is due. These are easier to test than a large set of overlapping campaigns.', 'Marketing messages should be sent only where the business has an appropriate basis and the contact preferences are respected.'] },
      { heading: 'Make adoption part of the implementation', paragraphs: ['A CRM needs clear ownership, short training and agreed usage habits. Teams should know which records they are expected to update, what each stage means and where to find their daily work.', 'PHILUX DIGITAL supports CRM configuration, pipeline design, contact structures, follow-up workflows and handover documentation for businesses that want a more organised customer process.'] }
    ]
  },
  {
    slug: 'ai-agents-business-workflows',
    title: 'AI Agents in Business Workflows: Useful Tasks, Boundaries and Human Oversight',
    category: 'AI Solutions',
    description: 'Explore practical uses for AI assistants and agents while keeping permissions, accuracy and human hand-off in view.',
    readingTime: '7 min read',
    updated: 'December 2026',
    intro: 'AI assistants can help with defined information and communication tasks, but they work best when their role is narrow, their sources are controlled and their actions are carefully limited.',
    sections: [
      { heading: 'Choose a bounded business task', paragraphs: ['Good starting points include answering routine questions from approved information, collecting details from an enquiry, summarising a support conversation or classifying a request for a human team member.', 'Avoid starting with a broad instruction such as “run customer service”. Break the work into specific tasks with a clear input, expected output and escalation condition.'] },
      { heading: 'Give the assistant reliable information', paragraphs: ['An assistant should draw from current, approved information such as service descriptions, policies, product details or operating procedures. The business must decide who owns that information and how updates are maintained.', 'When the answer is not supported by the available information, the assistant should say so and offer a route to a person rather than inventing details.'] },
      { heading: 'Treat connected tools as permissions', paragraphs: ['An AI system that can create records, send messages or change calendars needs carefully scoped tool access. Give it only the permissions required for the task, and add confirmation steps before high-impact actions.', 'Use logs and test accounts during development. Review what the assistant sends to external tools and decide how failures or repeated requests should be handled.'] },
      { heading: 'Keep people in the loop', paragraphs: ['Human review is important when a request is unusual, sensitive, ambiguous or consequential. Escalation rules should be visible to users and should preserve enough conversation context for the person taking over.', 'AI does not remove the need for clear ownership. A team member or process owner remains responsible for the service being delivered.'] },
      { heading: 'Measure task quality, not just response speed', paragraphs: ['Evaluate whether the assistant collects complete information, provides accurate answers, routes requests correctly and hands off appropriately. A fast response is not helpful if it sends the wrong information or performs an unintended action.', 'PHILUX DIGITAL designs task-focused AI assistants and connected workflows with attention to scope, approved information, permissions and practical testing.'] }
    ]
  },
  {
    slug: 'business-website-foundations',
    title: 'The Foundations of a Business Website That Builds Trust',
    category: 'Web Development',
    description: 'A practical website checklist covering positioning, navigation, service pages, enquiries, accessibility and search foundations.',
    readingTime: '6 min read',
    updated: 'December 2026',
    intro: 'A business website should help visitors understand what the organisation does, who it serves and what to do next. Visual polish matters, but clear information and dependable functionality matter just as much.',
    sections: [
      { heading: 'Explain the offer quickly', paragraphs: ['The first screen should state what the business provides and who it helps. Avoid generic claims that could describe any company. Use clear language, a supporting explanation and a visible next step.', 'A visitor should not have to search through several sections to work out whether the business offers the service they need.'] },
      { heading: 'Give important services their own pages', paragraphs: ['A service overview is useful, but individual service pages provide room to explain deliverables, typical use cases, the implementation approach and common questions. They also create clearer destinations for search engines and referrals.', 'Use page titles, headings and internal links that describe the actual service. Avoid creating multiple thin pages that repeat the same copy with only a keyword changed.'] },
      { heading: 'Make enquiry paths easy to follow', paragraphs: ['Provide a clear contact form and alternatives such as email or WhatsApp where appropriate. Ask only for information needed to understand and respond to the enquiry.', 'Keep optional marketing consent separate from the action required to submit a project enquiry. Explain how submitted information will be used and link to the privacy policy.'] },
      { heading: 'Build for speed and accessibility', paragraphs: ['Use appropriately sized images, readable contrast, semantic headings, descriptive link text and layouts that work on mobile devices. Buttons and forms should be usable with a keyboard and provide clear feedback after submission.', 'Avoid unnecessary animation and large scripts that delay the content a visitor came to see.'] },
      { heading: 'Create a maintainable search foundation', paragraphs: ['A technically sound site uses consistent URLs, unique page titles and descriptions, canonical URLs, an XML sitemap and meaningful internal links. Structured data can clarify the identity of the organisation and the nature of a service when it accurately reflects the page.', 'No website can guarantee search placement. Helpful content, technical quality, reputation and ongoing maintenance all contribute to long-term visibility.'] }
    ]
  }
];
