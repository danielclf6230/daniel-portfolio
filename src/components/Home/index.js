import useProjectCarousel from '../Project/useProjectCarousel'
import { DownloadResume } from '../Resume'
import { workProjects } from '../helpers/WorkProjects'
import { FiArrowRight } from 'react-icons/fi'
import LogoTitle from '../../assets/images/logo-d.png'
import codexIcon from '../../assets/images/codex.svg'
import { Link } from 'react-router-dom'
import './index.scss'
import AnimatedLetters from '../AnimatedLetters'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faJava,
  faJsSquare,
  faReact,
  faPython,
} from '@fortawesome/free-brands-svg-icons'

const Home = () => {
  const carousel = workProjects.length > 4
  const { controls, track } = useProjectCarousel('selected work', carousel)
  return (
    <main className="home-page">
      <div className="home-hero">
      <div className="text-zone">
        <h1 aria-label="Hi, I'm Daniel, Full Stack Developer.">
          <AnimatedLetters>Hi,</AnimatedLetters>
          <br />
          <AnimatedLetters start={3}>I'm</AnimatedLetters>
          <span className="name-lockup">
            <img className="title-letter" style={{ '--order': 6 }} src={LogoTitle} alt="D" />
            <AnimatedLetters start={7}>aniel</AnimatedLetters>
          </span>
          <br />
          <span className="job-lockup">
            <AnimatedLetters start={12}>Full Stack</AnimatedLetters>{' '}
            <span className="job-break" />
            <AnimatedLetters start={21}>Developer.</AnimatedLetters>
          </span>
        </h1>
        <h2>I design and build web applications that help teams automate routine work, from onboarding new hires to generating invoices.</h2>
        <div className="action-row">
          <Link to="/project" className="portfolio-button primary">
            View my work <FiArrowRight />
          </Link>
          <DownloadResume />
        </div>
      </div>

      <div className="stage-cube-cont">
        <div className="cubespinner">
          <div className="face1">
            <img src={codexIcon} alt="OpenAI Codex" style={{ width: '1em', height: '1em' }} />
          </div>
          <div className="face2">
            <svg width="1em" height="1em" viewBox="0 0 100 100" role="img" aria-label="REST API">
              <title>REST API</title>
              <g fill="none" stroke="#075e71" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 32A44 44 0 0 1 87 25l-1-15m1 15-15-1" />
                <path d="M90 68A44 44 0 0 1 13 75l1 15m-1-15 15 1" />
              </g>
              <text x="50" y="45" textAnchor="middle" fill="#063e53" fontFamily="var(--display)" fontSize="20" fontWeight="700">REST</text>
              <text x="50" y="71" textAnchor="middle" fill="#063e53" fontFamily="var(--display)" fontSize="29" fontWeight="700">API</text>
            </svg>
          </div>
          <div className="face3">
            <FontAwesomeIcon icon={faReact} color="#5ED4F4" />
          </div>
          <div className="face4">
            <FontAwesomeIcon icon={faJava} color="#DD0031" />
          </div>
          <div className="face5">
            <FontAwesomeIcon icon={faJsSquare} color="#EFD81D" />
          </div>
          <div className="face6">
            <FontAwesomeIcon icon={faPython} color="#9896f0" />
          </div>
        </div>
      </div>
      </div>
      <section className="home-featured">
        <div className="section-heading">
          <h2>Selected work</h2>
          <Link to="/playground">Try the demos <FiArrowRight /></Link>
          {controls}
        </div>
        <div {...track} className={carousel ? "home-previews carousel-row" : "home-previews"}>
          {workProjects.map(({ id, image, name, category }) => (
            <Link key={id} to={'/project/' + id}>
              <img src={image} alt="" />
              <div><small>{category}</small>{name}</div>
              <FiArrowRight />
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Home
