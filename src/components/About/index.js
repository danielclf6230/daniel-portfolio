import './index.scss'
import AnimatedLetters from '../AnimatedLetters'
import TimeLine from '../TimeLine'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRight,
  faCode,
  faDatabase,
  faServer,
} from '@fortawesome/free-solid-svg-icons'

const stack = [
  { label: 'Frontend', icon: faCode, tools: 'React, JavaScript, HTML, CSS' },
  { label: 'Backend', icon: faServer, tools: 'Node.js, Express, Java, Spring Boot' },
  { label: 'Data & tools', icon: faDatabase, tools: 'MySQL, Python, Power BI' },
]

const About = () => {
  return (
    <main className="container about-page">
      <div className="text-zone">
        <h1 aria-label="About me">
          <AnimatedLetters>About me</AnimatedLetters>
        </h1>
        <h2>Full Stack Developer<span>.</span></h2>
        <p>
          I’m Daniel Chow. My background in IT support shapes how I build
          software. At New Way Trucking, I built an HR application that lets
          staff manage accounts, tasks, and documents in one place.
        </p>

        <dl className="about-stack">
          {stack.map(({ label, icon, tools }) => (
            <div key={label}>
              <dt>
                <FontAwesomeIcon icon={icon} fixedWidth /> {label}
              </dt>
              <dd>{tools}</dd>
            </div>
          ))}
        </dl>
        <Link className="portfolio-button primary" to="/project">
          View projects <FontAwesomeIcon icon={faArrowRight} />
        </Link>
      </div>
      <TimeLine />
    </main>
  )
}

export default About
