import { FiDownload, FiPrinter } from 'react-icons/fi'
import AnimatedLetters from '../AnimatedLetters'
import resume from './content.json'
import './index.scss'

export const DownloadResume = () => (
  <a className="portfolio-button" href="/Daniel-Chow-Resume.pdf" download>
    <FiDownload /> Download resume
  </a>
)

const Resume = () => (
  <main className="portfolio-section resume-page">
    <header className="section-heading">
      <h1 aria-label="Resume"><AnimatedLetters>Resume</AnimatedLetters></h1>
      <div className="action-row">
        <DownloadResume />
        <button className="portfolio-button" onClick={() => window.print()}><FiPrinter /> Print</button>
      </div>
    </header>
    <article className="resume-paper printable">
      <header className="resume-contact">
        <div>
          Calgary, Alberta<br />
          Email: <a href="mailto:daniel@allenchow.com">daniel@allenchow.com</a>
        </div>
        <h2>Ling Fung Chow</h2>
        <div>
          Portfolio: <a href="https://daniel.allenchow.com">https://daniel.allenchow.com</a><br />
          <a href="https://github.com/danielclf6230">https://github.com/danielclf6230</a>
        </div>
      </header>
      <section>
        <h3>Introduction</h3>
        <p>{resume.intro}</p>
      </section>
      <section>
        <h3>Employment</h3>
        {resume.jobs.map(({ title, company, dates, details }) => (
          <div className="resume-job" key={company}>
            <h4><span>{title}</span><span>{company}</span><span>{dates}</span></h4>
            <ul>{details.map((line) => <li key={line}>{line}</li>)}</ul>
          </div>
        ))}
      </section>
      <section>
        <h3>Education</h3>
        {resume.education.map(({ degree, dates }) => (
          <p className="resume-degree" key={degree}>{degree}<em>{dates}</em></p>
        ))}
      </section>
      <section className="resume-skills">
        <h3>Tech skills -</h3>
        <p>{resume.skills}</p>
      </section>
    </article>
  </main>
)

export default Resume
