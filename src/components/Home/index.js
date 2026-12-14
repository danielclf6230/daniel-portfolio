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
    <div className="container home-page">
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
        <h2>Full Stack Developer / Java / JavaScript</h2>
        <span className="heading-close-tag">{'</h1>'}</span>
        <Link to="/contact" className="portfolio-button primary">
          Contact me <FiArrowRight />
        </Link>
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
  )
}

export default Home
