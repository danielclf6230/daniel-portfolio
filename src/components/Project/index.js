import useProjectCarousel from './useProjectCarousel'
import AnimatedLetters from '../AnimatedLetters'
import './index.scss'
import { FiBookOpen, FiBriefcase, FiGrid, FiList } from 'react-icons/fi'
import { useSearchParams } from 'react-router-dom'
import ProjectItem from './ProjectItem'
import { projectSections } from '../helpers/ProjectList'

const Project = () => {
  const [params, setParams] = useSearchParams()
  const isList = params.get('view') === 'list'

  return (
    <main className="project-page">
      <header className="project-hero text-zone">
        <h1 aria-label="Projects"><AnimatedLetters>Projects</AnimatedLetters></h1>
        <div className="project-views" role="group" aria-label="Project layout">
          <button
            aria-label="Grid view"
            title="Grid view"
            aria-pressed={!isList}
            onClick={() => setParams({}, { replace: true })}
          >
            <FiGrid />
          </button>
          <button
            aria-label="List view"
            title="List view"
            aria-pressed={isList}
            onClick={() => setParams({ view: 'list' }, { replace: true })}
          >
            <FiList />
          </button>
        </div>
      </header>
      {projectSections.map(({ title, projects }) => (
        <ProjectSection key={title} title={title} projects={projects} isList={isList} />
      ))}
    </main>
  )
}

export default Project

function ProjectSection({ title, projects, isList }) {
  const carousel = !isList && projects.length > 4
  const { controls, track } = useProjectCarousel(title, carousel)

  return (
    <section className="project-section" aria-labelledby={title}>
      <div className="project-heading">
        <h2 id={title}>
          {title === 'School' ? <FiBookOpen /> : <FiBriefcase />}
          {title}
        </h2>
        {controls}
      </div>
      <div
        {...track}
        className={isList ? 'project-list compact' : carousel ? 'project-list carousel-row' : 'project-list'}
        style={{ '--columns': Math.min(4, projects.length) }}
      >
        {projects.map(project => (
          <ProjectItem key={project.id} project={project} listView={isList} />
        ))}
      </div>
    </section>
  )
}
