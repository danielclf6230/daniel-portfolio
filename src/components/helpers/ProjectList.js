import { workProjects } from './WorkProjects'
import Project1 from '../../assets/images/Project1.png'
import Project1a from '../../assets/images/Project1a.png'
import Project1b from '../../assets/images/Project1b.png'
import Project1c from '../../assets/images/Project1c.png'
import Project1d from '../../assets/images/Project1d.png'
import Project1e from '../../assets/images/Project1e.png'
import Project1f from '../../assets/images/Project1f.png'
import Project1g from '../../assets/images/Project1g.png'
import Project2 from '../../assets/images/Project2.png'
import Project2a from '../../assets/images/Project2a.png'
import Project2b from '../../assets/images/Project2b.png'
import Project2c from '../../assets/images/Project2c.png'
import Project2d from '../../assets/images/Project2d.png'
import Project2e from '../../assets/images/Project2e.png'
import Project3 from '../../assets/images/Project3.png'
import Project3a from '../../assets/images/Project3a.png'
import Project3b from '../../assets/images/Project3b.png'
import Project3c from '../../assets/images/Project3c.png'
import Project3d from '../../assets/images/Project3d.png'
import Project3e from '../../assets/images/Project3e.png'
import Project4 from '../../assets/images/Project4.png'
import Project4a from '../../assets/images/Project4a.png'
import Project4b from '../../assets/images/Project4b.png'
import Project4c from '../../assets/images/Project4c.png'
import Project4d from '../../assets/images/Project4d.png'

const schoolProjects = [
  {
    id: '0',
    name: 'Cinematch',
    lead: 'Cinematch helps friends pick a movie together.',
    overview:
      'Everyone joins the same room and votes on films. The group gets a shortlist of three picks for movie night.',
    image: Project1,
    category: 'Entertainment',
    summary: 'Join a room with friends, vote on movies and see your top three picks.',
    highlights: ['React', 'Spring Boot', 'MySQL'],
    background: 'linear-gradient(135deg, #ffda86, #f48551)',
    repository: 'https://github.com/danielclf6230/cinematch',
    skills: ['React', 'Vite', 'Socket.IO', 'JavaScript', 'HTML', 'CSS', 'Spring Boot', 'MySQL'],
    images: [
      { url: Project1, title: 'Movie voting' },
      { url: Project1a, title: 'Sign in' },
      { url: Project1b, title: 'Movie details' },
      { url: Project1c, title: 'Movie catalogue' },
      { url: Project1d, title: 'Create or join a room' },
      { url: Project1e, title: 'Waiting room' },
      { url: Project1f, title: 'Top three picks' },
      { url: Project1g, title: 'Friend list' },
    ],
  },
  {
    id: '1',
    name: 'Off-Road Online Shop',
    lead: 'I built a storefront for outdoor gear and a workspace for the people who run it.',
    overview:
      'Shoppers choose products and quantities from the catalogue. Store staff manage inventory, product categories and customer accounts.',
    image: Project3,
    category: 'E-commerce',
    summary: 'Shop for outdoor gear and manage products, categories and customer accounts.',
    highlights: ['JavaScript', 'Servlets', 'MySQL'],
    background: 'linear-gradient(135deg, #b4efd0, #48b8a6)',
    skills: ['JavaScript', 'HTML', 'CSS', 'Servlet', 'Filter', 'MySQL'],
    images: [
      { url: Project3, title: 'Product catalogue' },
      { url: Project3a, title: 'Sign in' },
      { url: Project3b, title: 'Customer accounts' },
      { url: Project3c, title: 'Inventory' },
      { url: Project3d, title: 'Product categories' },
      { url: Project3e, title: 'Edit account' },
    ],
  },
  {
    id: '2',
    name: 'Pet Places',
    lead: 'Pet Places helps pet owners decide where to go.',
    overview:
      'Visitors can narrow their search to restaurants, parks or hotels, read reviews and share their own experience.',
    image: Project2,
    category: 'Local discovery',
    summary: 'Find pet-friendly restaurants, parks and hotels, then share a review.',
    highlights: ['Adobe XD', 'JavaScript', 'CSS'],
    background: 'linear-gradient(135deg, #a5e4ff, #6292ef)',
    skills: ['Adobe XD', 'HTML', 'CSS', 'JavaScript'],
    images: [
      { url: Project2, title: 'Explore places' },
      { url: Project2a, title: 'Sign in' },
      { url: Project2b, title: 'Place details' },
      { url: Project2c, title: 'Visitor reviews' },
      { url: Project2d, title: 'Account menu' },
      { url: Project2e, title: 'Profile settings' },
    ],
  },
  {
    id: '3',
    name: 'Daily Cost App',
    lead: 'I built Daily Cost App to make everyday spending easier to review.',
    overview:
      'Record a purchase while it is fresh, then open the monthly history to check totals or correct an entry.',
    image: Project4b,
    category: 'Personal finance',
    summary: 'Log daily expenses, edit past entries and review spending by month.',
    highlights: ['React', 'Node.js', 'Express'],
    background: 'linear-gradient(135deg, #dfc6ff, #9184e8)',
    skills: ['React', 'Node.js', 'Express', 'JavaScript', 'HTML', 'CSS'],
    images: [
      { url: Project4, title: 'Sign in' },
      { url: Project4a, title: 'Record an expense' },
      { url: Project4b, title: 'Monthly spending' },
      { url: Project4c, title: 'Edit an expense' },
      { url: Project4d, title: 'Confirm deletion' },
    ],
  },
]

export const projectSections = [
  { title: 'Work', projects: workProjects },
  { title: 'School', projects: schoolProjects },
]

export const projectList = projectSections.flatMap(({ title, projects }) =>
  projects.map((project) => ({ ...project, section: title }))
)
