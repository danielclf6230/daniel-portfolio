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
        <section className="project-section" key={title} aria-labelledby={title}>
          <h2 id={title}>
            {title === 'School' ? <FiBookOpen /> : <FiBriefcase />}
            {title}
          </h2>
          <div
            className={isList ? 'project-list compact' : 'project-list'}
            style={{
              '--columns': Math.min(4, projects.length),
              '--tablet-columns': projects.length === 3 ? 3 : 2,
            }}
          >
            {projects.map((project) => (
              <ProjectItem key={project.id} project={project} listView={isList} />
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}

export default Project
