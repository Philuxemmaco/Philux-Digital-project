export type Project = {
  slug: string;
  title: string;
  label: string;
  summary: string;
  problem: string;
  approach: string[];
  tools: string[];
  outcome: string;
  note: string;
};

export const projects: Project[] = [
  {
    slug: 'ai-voice-receptionist',
    title: 'AI Voice Receptionist for Restaurant Enquiries',
    label: 'AI agent · Demonstration build',
    summary: 'A voice-based assistant concept for handling routine restaurant questions, food orders and reservation requests through connected workflows.',
    problem: 'Restaurants may need to handle repeated questions and collect structured details for orders or table reservations while staff are busy with service.',
    approach: [
      'Designed a voice conversation flow for restaurant information, order details and reservation requests.',
      'Connected the voice experience to n8n for workflow orchestration and structured business actions.',
      'Used Google Calendar to record operational requests and Gmail for confirmation messages.',
      'Separated conversation handling from workflow execution to make the process easier to maintain.'
    ],
    tools: ['ElevenLabs', 'n8n', 'OpenAI', 'Google Calendar', 'Gmail'],
    outcome: 'The build demonstrates an end-to-end flow for collecting requests, writing operational records and sending confirmations. It is presented as a project demonstration, not a quantified client result.',
    note: 'Portfolio project / demonstration build. Features and integrations should be adapted and tested for each restaurant before production use.'
  },
  {
    slug: 'employee-timesheet-automation',
    title: 'Employee Timesheet Automation with Clockify API',
    label: 'Workflow automation · Portfolio build',
    summary: 'An API-led workflow that retrieves time entries, checks employee records and routes matched or unmatched data for appropriate handling.',
    problem: 'Manual timesheet processing can involve repeated exports, employee checks and exception follow-up across separate systems.',
    approach: [
      'Retrieved employee time entries through the Clockify Reports API.',
      'Checked employee records against an Airtable workforce database.',
      'Separated matched and unmatched records for different handling paths.',
      'Created timesheet records for matched entries and notified administrators about exceptions.'
    ],
    tools: ['Clockify Reports API', 'Airtable', 'n8n', 'API integration'],
    outcome: 'The workflow demonstrates a structured process for timesheet retrieval, validation, record creation and exception notification.',
    note: 'Portfolio project. The implementation should be connected to the client’s own Clockify and workforce data with appropriate access controls.'
  },
  {
    slug: 'ai-lead-capture-qualification',
    title: 'AI Lead Capture & Qualification Workflow',
    label: 'Lead operations · Workflow prototype',
    summary: 'A lead intake workflow that classifies incoming enquiries and organises the resulting records for follow-up.',
    problem: 'Capturing a lead is only the first step. Teams also need to review the enquiry, understand its priority and keep the information organised.',
    approach: [
      'Captured website enquiries through a defined intake process.',
      'Classified enquiries into hot, warm and cold categories using agreed rules.',
      'Applied additional priority levels to hot leads based on submitted budget information.',
      'Stored the prototype records in Google Sheets and generated a personalised acknowledgement email.'
    ],
    tools: ['n8n', 'Google Sheets', 'Gmail', 'Conditional routing'],
    outcome: 'The prototype demonstrates automated enquiry classification, record keeping and immediate acknowledgement without claiming a measured conversion uplift.',
    note: 'Workflow prototype. Classification rules and data destinations should be customised to the business using the system.'
  },
  {
    slug: 'grant-intake-automation',
    title: 'Grant Program Intake Automation',
    label: 'No-code automation · Portfolio build',
    summary: 'A form-to-database workflow for capturing grant applications, checking eligibility criteria and sending applicant notifications.',
    problem: 'Grant application intake may require teams to collect applicant details, review eligibility and communicate updates consistently.',
    approach: [
      'Captured application information through a Tally form.',
      'Stored applicant records in Airtable.',
      'Applied defined eligibility checks and updated application records.',
      'Sent personalised email notifications through Gmail.'
    ],
    tools: ['Make.com', 'Airtable', 'Tally', 'Gmail'],
    outcome: 'The workflow demonstrates connected application capture, eligibility routing, record updates and applicant communications.',
    note: 'Portfolio project. Eligibility rules are illustrative and must be approved by the organisation operating the grant programme.'
  },
  {
    slug: 'amira-scent-sparkles',
    title: 'Amira Scent & Sparkles Digital Storefront',
    label: 'Website experience · Portfolio build',
    summary: 'A branded online storefront concept focused on presenting products clearly and guiding visitors through a simple shopping experience.',
    problem: 'A product-led business needs a digital storefront that introduces the brand, organises its catalogue and makes key buying information easy to find.',
    approach: [
      'Structured the storefront around brand introduction and product discovery.',
      'Designed a clean product catalogue experience and responsive layouts.',
      'Organised the key paths from browsing to purchase information.'
    ],
    tools: ['Web design', 'Responsive front-end development', 'E-commerce interface design'],
    outcome: 'The project demonstrates a branded storefront and product catalogue experience. Checkout availability and payment processing depend on the live commerce configuration.',
    note: 'Portfolio build. This is shown as a digital implementation example, not as a claim about sales performance.'
  }
];
