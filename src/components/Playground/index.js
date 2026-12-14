import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FiActivity, FiArrowRight, FiDroplet, FiEdit3, FiFileText, FiMap, FiRotateCcw, FiUsers } from 'react-icons/fi'
import AnimatedLetters from '../AnimatedLetters'
import { Fuel, Invoice, Dashboard } from './Fleet'
import { Signature, Permissions, Itinerary } from './Tools'
import { FiClock, FiCheckSquare, FiDollarSign, FiClipboard } from 'react-icons/fi'
import { Scheduler, Training, Receipt, Currency } from './Extras'
import './index.scss'

const demos = [
  ['scheduler', 'Task scheduler', FiClock, Scheduler, 'agent-team', 'Agent Team'],
  ['fuel', 'Fuel calculator', FiDroplet, Fuel, 'fuellink', 'FuelLink'],
  ['invoice', 'Invoice generator', FiFileText, Invoice, 'fuellink', 'FuelLink'],
  ['dashboard', 'Fleet dashboard', FiActivity, Dashboard, 'fuellink', 'FuelLink'],
  ['signature', 'Signature pad', FiEdit3, Signature, 'hr-portal', 'HR Portal'],
  ['permissions', 'Role permissions', FiUsers, Permissions, 'hr-portal', 'HR Portal'],
  ['training', 'Training quiz', FiCheckSquare, Training, 'hr-portal', 'HR Portal'],
  ['itinerary', 'Trip itinerary', FiMap, Itinerary, 'trip-tools', 'Trip Tools'],
  ['receipt', 'Receipt reader', FiClipboard, Receipt, 'trip-tools', 'Trip Tools'],
  ['currency', 'Currency converter', FiDollarSign, Currency, 'trip-tools', 'Trip Tools'],
]

const Playground = () => {
  const [params, setParams] = useSearchParams()
  const [version, reset] = useState(0)
  const [key, title, , Demo, project, name] =
    demos.find(([id]) => id === params.get('demo')) || demos[0]

  const selectDemo = (demo) => setParams({ demo }, { replace: true })

  return (
    <main className="portfolio-section playground">
      <header className="section-heading">
        <div>
          <h1 aria-label="Playground"><AnimatedLetters>Playground</AnimatedLetters></h1>
          <p>Try {demos.length} interactive demos. All data stays in this tab.</p>
        </div>
      </header>
      <div className="demo-layout">
        <select
          className="demo-picker no-print"
          aria-label="Choose a demo"
          value={key}
          onChange={(event) => selectDemo(event.target.value)}
        >
          {demos.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
        <nav className="no-print" aria-label="Interactive demos">
          {demos.map(([id, label, Icon]) => (
            <button className="portfolio-button" key={id} aria-pressed={key === id}
              onClick={() => selectDemo(id)}>
              <Icon />{label}
            </button>
          ))}
        </nav>
        <section className={`demo-panel demo-${key}-panel`}>
          <header className="no-print">
            <div>
              <Link to={'/project/' + project}>{name} <FiArrowRight /></Link>
              <h2>{title}</h2>
            </div>
            <button className="portfolio-button" onClick={() => reset(version + 1)}><FiRotateCcw /> Reset</button>
          </header>
          <Demo key={key + version} />
        </section>
      </div>
    </main>
  )
}
export default Playground
