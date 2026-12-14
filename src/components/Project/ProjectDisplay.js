import AnimatedLetters from '../AnimatedLetters'
import { FaGithub } from 'react-icons/fa'
import TechStack from './TechStack'
import { FiArrowLeft, FiShield } from 'react-icons/fi'
import { Link, useLocation, useParams } from 'react-router-dom'
import { projectList } from '../helpers/ProjectList'
import ImageSlider from '../helpers/ImageSlider'
import './ProjectDisplay.scss'

const ProjectDisplay = () => {
  const { id } = useParams()
  const { state } = useLocation()
  const project = projectList.find((item) => item.id === id)

  return (
    <main className="project-detail">
      <Link className="portfolio-button" to={state?.listView ? '/project?view=list' : '/project'}>
        <FiArrowLeft /> All projects
      </Link>
      {project ? (
        <div className="project-detail-body">
          <ImageSlider key={id} slides={project.images} name={project.name} />
          <section className="project-story">
            <span className="project-category">{project.section} / {project.category}</span>
            <h1 aria-label={project.name}><AnimatedLetters>{project.name}</AnimatedLetters></h1>
            <p className="project-lead">{project.lead}</p>
            <p>{project.overview}</p>
            <TechStack skills={project.skills} />
            {project.section === 'Work' ? (
              <p className="demo-note"><FiShield /> All screenshots use sample data.</p>
            ) : (
              <a
                className="portfolio-button"
                target="_blank"
                rel="noreferrer"
                href={project.repository || 'https://github.com/danielclf6230'}
              >
                <FaGithub />
                {project.repository ? 'View repository' : 'My GitHub profile'}
              </a>
            )}
          </section>
        </div>
      ) : (
        <h1>Project not found</h1>
      )}
    </main>
  )
}

export default ProjectDisplay
