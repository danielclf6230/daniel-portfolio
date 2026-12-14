import './index.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBriefcase,
  faChevronDown,
  faGraduationCap,
} from '@fortawesome/free-solid-svg-icons'
import timelineElements from './timelineElements'

const TimeLine = () => (
  <section className="timeline" aria-labelledby="timeline-heading">
    <h2 id="timeline-heading">Experience &amp; education</h2>
    {timelineElements.map((entry) => {
      const heading = (
        <>
          <span className="timeline-icon">
            <FontAwesomeIcon
              icon={entry.icon === 'work' ? faBriefcase : faGraduationCap}
            />
          </span>
          <span>
            <span className="timeline-date">{entry.date}</span>
            <strong>{entry.title}</strong>
            {entry.location}
          </span>
        </>
      )

      if (!entry.description.length) {
        return (
          <div key={entry.id} className="timeline-entry">
            <div className="timeline-row">{heading}</div>
          </div>
        )
      }

      return (
        <details key={entry.id} className="timeline-entry">
          <summary className="timeline-row">
            {heading}
            <FontAwesomeIcon className="timeline-chevron" icon={faChevronDown} />
          </summary>
          <ul>
            {entry.description.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </details>
      )
    })}
  </section>
)

export default TimeLine
