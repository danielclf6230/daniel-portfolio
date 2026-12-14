import {
  SiAdobexd, SiBootstrap, SiChartdotjs, SiCss3, SiExpress, SiHtml5,
  SiJavascript, SiMysql, SiNodedotjs, SiReact, SiSocketdotio,
  SiSpringboot, SiTauri, SiVite,
} from 'react-icons/si'
import {
  FiClock, FiCode, FiEdit3, FiFileText, FiFilter, FiGrid, FiMove, FiServer,
} from 'react-icons/fi'

const icons = {
  React: SiReact,
  Vite: SiVite,
  'Node.js': SiNodedotjs,
  Express: SiExpress,
  MySQL: SiMysql,
  'node-cron': FiClock,
  ExcelJS: FiGrid,
  jsPDF: FiFileText,
  Bootstrap: SiBootstrap,
  'React Signature Canvas': FiEdit3,
  'Chart.js': SiChartdotjs,
  'Socket.IO': SiSocketdotio,
  JavaScript: SiJavascript,
  HTML: SiHtml5,
  CSS: SiCss3,
  'Spring Boot': SiSpringboot,
  'Adobe XD': SiAdobexd,
  Tauri: SiTauri,
  'dnd kit': FiMove,
  Servlet: FiServer,
  Filter: FiFilter,
}

const TechStack = ({ skills }) => (
  <div className="tech-stack">
    <h2>Built with</h2>
    <ul>
      {skills.map((skill) => {
        const Icon = icons[skill] || FiCode
        return (
          <li key={skill}>
            <Icon aria-hidden="true" /> {skill}
          </li>
        )
      })}
    </ul>
  </div>
)

export default TechStack
