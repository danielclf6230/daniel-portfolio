import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { icons } from '../Project/TechStack'
import { projectList } from '../helpers/ProjectList'
import AnimatedLetters from '../AnimatedLetters'
import './index.scss'

const aiSkills = {
  Ollama: 'HR Portal runs its assistant locally with Ollama.',
  Qwen3: 'Qwen3 is the default language model for the HR assistant.',
  'Tesseract OCR': 'Trip Tools reads text from photos for translation.',
  'Speech recognition': 'Trip Tools converts speech to text for translation in supported browsers.',
}

const groups = [
  ['AI & language', Object.keys(aiSkills)],
  ['Frontend', ['React', 'JavaScript', 'HTML', 'CSS', 'Bootstrap', 'Vite']],
  ['Backend & data', ['Python', 'Flask', 'Node.js', 'Express', 'MySQL', 'Spring Boot', 'Socket.IO', 'Servlet', 'Filter']],
  ['Automation & reports', ['Playwright', 'pandas', 'openpyxl', 'node-cron', 'ExcelJS', 'jsPDF', 'Chart.js']],
  ['Design & interaction', ['Tauri', 'dnd kit', 'React Signature Canvas', 'Adobe XD']],
]

const Skills = () => {
  const [skill, setSkill] = useState('Ollama')
  const matches = projectList.filter((project) => project.skills.includes(skill))
  return (
    <main className="portfolio-section skills-page">
      <header className="section-heading">
        <h1 aria-label="Skills"><AnimatedLetters>Skills</AnimatedLetters></h1>
        <p>Choose a technology to see where I used it.</p>
      </header>
      <div className="skills-browser">
        <div>
          {groups.map(([name, skills]) => (
            <section key={name}>
              <h2>{name}</h2>
              <div className="action-row">
                {skills.map((item) => {
                  const Icon = icons[item]
                  return (
                    <button key={item} className="portfolio-button" aria-pressed={item === skill}
                      onClick={() => setSkill(item)}>
                      <Icon /> {item}
                    </button>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
        <div>
          <aside aria-live="polite">
            <h2>{skill} <span>{matches.length} {matches.length === 1 ? 'project' : 'projects'}</span></h2>
            {aiSkills[skill] && <p className="skill-context">{aiSkills[skill]}</p>}
            {matches.map((project) => (
              <Link key={project.id} to={`/project/${project.id}`}>
                <img src={project.image} alt="" />
                <div>{project.name}<small>{project.category}</small></div>
                <FiArrowRight />
              </Link>
            ))}
          </aside>
          <p>My IT background also includes Python automation, Power BI dashboards and SQL reporting. <Link to="/resume">View experience</Link></p>
        </div>
      </div>
    </main>
  )
}

export default Skills
