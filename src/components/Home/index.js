import { DownloadResume } from '../Resume'
import { workProjects } from '../helpers/WorkProjects'
import { FiArrowRight } from 'react-icons/fi'
import LogoTitle from '../../assets/images/logo-d.png'
import { Link } from 'react-router-dom'
import './index.scss'
import AnimatedLetters from '../AnimatedLetters'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faCss3,
  faHtml5,
  faJava,
  faJsSquare,
  faReact,
  faPython,
} from '@fortawesome/free-brands-svg-icons'

const Home = () => {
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
        <h2>I build tools for onboarding, fleet billing and travel planning with React, Node.js and MySQL.</h2>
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
            <FontAwesomeIcon icon={faHtml5} color="#F06529" />
          </div>
          <div className="face2">
            <FontAwesomeIcon icon={faCss3} color="#28A4D9" />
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
        </div>
        <div className="home-previews">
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
