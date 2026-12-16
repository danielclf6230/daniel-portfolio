import documents from '../../assets/images/work/recruit-2.jpg'
import licence from '../../assets/images/work/recruit-3.jpg'
import historyReview from '../../assets/images/work/recruit-9.jpg'
import signature from '../../assets/images/work/recruit-10.jpg'
import jobs from '../../assets/images/work/jobs.jpg'
import posting from '../../assets/images/work/posting.jpg'
import agentTeam from '../../assets/images/work/agent-team.jpg'
import agentSchedule from '../../assets/images/work/agent-schedule.jpg'
import home from '../../assets/images/work/home.jpg'
import train from '../../assets/images/work/train.jpg'
import sign from '../../assets/images/work/sign.jpg'
import review from '../../assets/images/work/review.jpg'
import custom from '../../assets/images/work/custom.jpg'
import access from '../../assets/images/work/access.jpg'
import reports from '../../assets/images/work/reports.jpg'
import api from '../../assets/images/work/api.jpg'
import dash from '../../assets/images/work/dash.jpg'
import prices from '../../assets/images/work/prices.jpg'
import invoice from '../../assets/images/work/invoice.jpg'
import scheduler from '../../assets/images/work/scheduler.jpg'
import editor from '../../assets/images/work/editor.jpg'
import trip from '../../assets/images/work/trip.jpg'
import tripWheel from '../../assets/images/work/trip-wheel.jpg'
import tripNotes from '../../assets/images/work/trip-notes.jpg'
import tripTranslate from '../../assets/images/work/trip-translate.jpg'
import tripShopping from '../../assets/images/work/trip-Shopping.jpg'
import tripExchange from '../../assets/images/work/trip-Exchange.jpg'

export const workProjects = [
  {
    id: 'recruitment-app',
    name: 'Recruitment App',
    category: 'Hiring & onboarding',
    image: jobs,
    summary: 'Candidates search local openings, import work history from a résumé and sign their application online.',
    lead: 'A job board and guided application process for drivers.',
    overview:
      'Applicants can compare openings by city and check job requirements before applying. The onboarding form walks drivers through licence details, qualifications and employment history. They can review imported entries before signing.',
    highlights: ['React', 'Node.js', 'MySQL'],
    skills: ['React', 'Bootstrap', 'Node.js', 'Express', 'MySQL', 'React Signature Canvas'],
    background: 'linear-gradient(135deg, #91d6ed, #22558a)',
    images: [
      {
        url: jobs,
        title: 'Open positions',
        caption: 'Search by job title or browse openings grouped by city.',
      },
      {
        url: posting,
        title: 'Position details',
        caption: 'Read the job description and check the closing date before applying.',
      },
      {
        url: documents,
        title: 'Work permit and U.S. visa',
        caption: 'Drivers can attach a Canadian work permit and a U.S. visa as separate PDF or image files.',
      },
      {
        url: licence,
        title: 'Driver’s licence',
        caption: 'Enter the issuing province, licence class, conditions and expiry date.',
      },
      {
        url: historyReview,
        title: 'Work history review',
        caption: 'Check employment and education dates for gaps across the last ten years.',
      },
      {
        url: signature,
        title: 'Digital signature',
        caption: 'Review or redraw the signature before submitting the application.',
      },
    ],
  },
  {
    id: 'hr-portal',
    name: 'HR Portal',
    lead: 'I built HR Portal to guide employees through onboarding.',
    overview:
      'Employees can finish a course and sign a checklist in the same place. HR staff can then review the submission, check training records and decide who can edit them. The HR assistant uses a local language model to answer staff questions.',
    category: 'Human resources',
    image: home,
    summary:
      'Employees complete training and sign tasks. HR teams review submissions, set permissions and run reports.',
    highlights: ['React', 'Express', 'MySQL'],
    skills: ['React', 'Bootstrap', 'Node.js', 'Express', 'MySQL', 'React Signature Canvas', 'Chart.js', 'Ollama', 'Qwen3'],
    background: 'linear-gradient(135deg, #93e3da, #239999)',
    images: [
      {
        url: home,
        title: 'Employee home',
        caption: 'Employees can see which tasks still need attention.',
      },
      {
        url: train,
        title: 'Training progress',
        caption: 'Track assigned courses, scores and completion dates.',
      },
      {
        url: sign,
        title: 'Electronic signature',
        caption: 'A sample checklist shows how employees sign off on a task.',
      },
      {
        url: review,
        title: 'Task review',
        caption: 'Reviewers can approve a checklist and move to the next task.',
      },
      {
        url: custom,
        title: 'Custom task builder',
        caption: 'Configure reusable forms with attachments, dates and required fields.',
      },
      {
        url: access,
        title: 'Role permissions',
        caption: 'Set view and edit access for each resource by role.',
      },
      {
        url: reports,
        title: 'HR reports',
        caption: 'Browse attendance, recruitment and document reports.',
      },
      {
        url: api,
        title: 'REST API documentation',
        caption: 'Integration guides cover authentication, permissions and error handling.',
      },
    ],
  },
  {
    id: 'fuellink',
    name: 'FuelLink',
    lead: 'I built FuelLink to help fleet teams track fuel costs from purchase to invoice.',
    overview:
      'Managers can compare prices across sites and check daily card activity. A scheduler generates weekly invoices and runs transaction reports for the billing team.',
    category: 'Fleet management',
    image: dash,
    summary:
      'Compare fuel prices, track card activity and schedule weekly invoices and transaction reports.',
    highlights: ['React', 'Node.js', 'MySQL'],
    skills: ['React', 'Vite', 'Node.js', 'Express', 'MySQL', 'node-cron', 'ExcelJS', 'jsPDF'],
    background: 'linear-gradient(135deg, #a9ccff, #4d82da)',
    images: [
      {
        url: dash,
        title: 'Fleet dashboard',
        caption: 'Compare daily spending with fuel prices and active card counts.',
      },
      {
        url: prices,
        title: 'Fuel price breakdown',
        caption: 'Compare reference prices by site and see the base price and tax components per litre.',
      },
      {
        url: invoice,
        title: 'Weekly invoices',
        caption: 'Review generated invoices and export them as PDF or CSV files.',
      },
      {
        url: scheduler,
        title: 'Job scheduler',
        caption: 'Set when reports run, invoices are generated and fuel prices refresh.',
      },
      {
        url: editor,
        title: 'Custom reports',
        caption: 'Choose filters and columns, then preview or export the report.',
      },
    ],
  },
  {
    id: 'trip-tools',
    name: 'Trip Tools',
    lead: 'I built Trip Tools so a group can plan a trip together.',
    overview:
      'Travellers can drag stops into a new order, convert local prices and see how much of their shopping budget remains. Translation tools accept text from photos and voice input.',
    category: 'Travel planning',
    image: trip,
    summary:
      'Build a shared itinerary, reorder stops and track purchases against a travel budget.',
    highlights: ['React', 'Tauri', 'Express'],
    skills: ['React', 'Vite', 'Tauri', 'dnd kit', 'Node.js', 'Express', 'MySQL', 'Tesseract OCR', 'Speech recognition'],
    background: 'linear-gradient(135deg, #ffdaab, #ef9279)',
    images: [
      {
        url: trip,
        title: 'Trip itinerary',
        caption: 'Plan a route day by day and reorder stops by dragging them.',
      },
      {
        url: tripShopping,
        title: 'Shopping budget',
        caption: 'Track purchases and see how much of the budget remains.',
      },
      {
        url: tripExchange,
        title: 'Currency converter',
        caption: 'Enter an amount to see its value in another currency.',
      },
      {
        url: tripWheel,
        title: 'Who pays?',
        caption: 'Spin the wheel to pick who pays and see how often each traveler has been picked.',
      },
      {
        url: tripNotes,
        title: 'Shared trip notes',
        caption: 'Keep meeting points, packing reminders and daily plans in one shared note.',
      },
      {
        url: tripTranslate,
        title: 'Voice and photo translation',
        caption: 'Choose languages for a conversation or upload a photo to translate signs and menus.',
      },
    ],
  },
  {
    id: 'agent-team',
    name: 'Agent Team',
    category: 'Workflow automation',
    image: agentTeam,
    lead: 'I built a visual dashboard for running recurring Python jobs.',
    overview:
      'Each agent has a role and a set of tasks. Operators can schedule imports and reports, follow jobs in the queue and check when a run finished.',
    summary: 'Assign Python jobs to agents, schedule recurring reports and monitor the task queue.',
    highlights: ['Python', 'Flask', 'Playwright'],
    skills: ['Python', 'Flask', 'JavaScript', 'Playwright', 'pandas', 'openpyxl'],
    background: 'linear-gradient(135deg, #cecaff, #877bd1)',
    images: [
      {
        url: agentTeam,
        title: 'Operations dashboard',
        caption: 'The office view shows agents alongside the task queue and recent run times.',
      },
      {
        url: agentSchedule,
        title: 'Task scheduler',
        caption: 'Review recurring jobs and set a run time for each agent.',
      },
    ],
  },
]
