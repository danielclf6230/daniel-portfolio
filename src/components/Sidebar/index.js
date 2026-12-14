import { Link, NavLink } from 'react-router-dom'
import { FiHome, FiUser, FiLayers, FiBriefcase, FiPlayCircle, FiFileText, FiMail } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import logo from '../../assets/images/logo-d.png'
import './index.scss'

const links = [
  ['/', 'Home', FiHome],
  ['/about', 'About', FiUser],
  ['/skills', 'Skills', FiLayers],
  ['/project', 'Projects', FiBriefcase],
  ['/playground', 'Playground', FiPlayCircle],
  ['/resume', 'Resume', FiFileText],
  ['/contact', 'Contact', FiMail],
]

const Sidebar = () => (
  <aside className="nav-bar">
    <Link to="/" aria-label="Daniel Chow"><img src={logo} alt="" /></Link>
    <nav aria-label="Portfolio">
      {links.map(([to, label, Icon]) => (
        <NavLink key={to} to={to}><Icon />{label}</NavLink>
      ))}
    </nav>
    <div>
      <a href="https://www.linkedin.com/in/ling-fung-chow-02645423a/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedin /></a>
      <a href="https://github.com/danielclf6230" aria-label="GitHub" target="_blank" rel="noreferrer"><FaGithub /></a>
    </div>
  </aside>
)

export default Sidebar
