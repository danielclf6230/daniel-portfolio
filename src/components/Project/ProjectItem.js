import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

const ProjectItem = ({ project, listView }) => (
  <Link
    className="project-card"
    to={`/project/${project.id}`}
    state={{ listView }}
    aria-label={`View ${project.name} project`}
  >
    <div className="project-preview" style={{ background: project.background }}>
      <div className="project-window">
        <img src={project.image} alt="" />
      </div>
    </div>
    <div className="project-info">
      <span className="project-category">{project.category}</span>
      <h3>{project.name}</h3>
      <p>{project.summary}</p>
      <ul>
        {project.highlights.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
    </div>
    <span className="portfolio-button project-action">
      View project <FiArrowRight aria-hidden="true" />
    </span>
  </Link>
)

export default ProjectItem
