import { useState } from 'react'
import { FiArrowRight, FiPlay, FiRepeat, FiCheck } from 'react-icons/fi'
import './Extras.scss'

const clock = (minutes) =>
  [Math.floor(minutes / 60) % 24, minutes % 60]
    .map((n) => String(n).padStart(2, '0')).join(':')

export const Scheduler = () => {
  const [job, setJob] = useState('Import fuel prices')
  const [start, setStart] = useState('08:00')
  const [hours, setHours] = useState(4)
  const [runs, setRuns] = useState(0)
  const [hh, mm] = start.split(':').map(Number)
  const slot = (index) => {
    const time = hh * 60 + mm + index * hours * 60
    return 'Day ' + (1 + Math.floor(time / 1440)) + ' / ' + clock(time)
  }

  return (
    <>
      <p>Set a recurring job, then step through its schedule. This simulation runs no background tasks.</p>
      <div className="extra-fields" onChange={() => setRuns(0)}>
        <label>Job
          <select value={job} onChange={(e) => setJob(e.target.value)}>
            <option>Import fuel prices</option>
            <option>Build fleet report</option>
            <option>Sync training records</option>
          </select>
        </label>
        <label>Start time
          <input type="time" value={start} onChange={(e) => setStart(e.target.value)} />
        </label>
        <label>Repeat every
          <select value={hours} onChange={(e) => setHours(Number(e.target.value))}>
            {[2, 4, 8, 12, 24].map((h) => <option key={h} value={h}>{h} hours</option>)}
          </select>
        </label>
      </div>
      {start ? (
        <div className="run-list" aria-live="polite">
          {[0, 1, 2].map((i) => (
            <div key={i}><span>{i ? 'Queued' : 'Next run'}</span>{job}<time>{slot(runs + i)}</time></div>
          ))}
        </div>
      ) : <p>Choose a start time.</p>}
      <div className="action-row">
        <button className="portfolio-button primary" disabled={!start} onClick={() => setRuns(runs + 1)}>
          <FiPlay /> Simulate next run
        </button>
        {runs > 0 && <span role="status">Completed {runs} &middot; Last run {slot(runs - 1)}</span>}
      </div>
    </>
  )
}

const questions = [
  ['Who should be able to edit a training record?', ['Every employee', 'An authorized reviewer', 'Anyone with the link'], 1, 'Editing requires the right role and permission.'],
  ['A required course is incomplete. What should you do?', ['Finish the course before signing', 'Skip the lesson', 'Sign for a colleague'], 0, 'A signature confirms your own completed work.'],
  ['What belongs in a public product demo?', ['Employee records', 'A customer invoice', 'Fictional sample data'], 2, 'Sample records protect personal and business information.'],
]

export const Training = () => {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState([])
  const score = answers.filter((answer, i) => questions[i][2] === answer).length
  if (step === questions.length) {
    return (
      <>
        <p role="status">You answered {score} of {questions.length} correctly.</p>
        <button className="portfolio-button" onClick={() => { setStep(0); setAnswers([]) }}>Try again</button>
      </>
    )
  }
  const [question, options, correct, feedback] = questions[step]
  const answered = answers.length > step
  return (
    <>
      <p>Workplace basics &middot; Question {step + 1} of {questions.length}</p>
      <h3>{question}</h3>
      <div className="quiz-options">
        {options.map((option, i) => (
          <button key={option} className="portfolio-button" disabled={answered}
            aria-pressed={answers[step] === i} onClick={() => setAnswers([...answers, i])}>
            {answered && i === correct && <FiCheck />}{option}
          </button>
        ))}
      </div>
      {answered && (
        <>
          <p role="status">{answers[step] === correct ? 'Correct.' : 'Incorrect.'} {feedback}</p>
          <button className="portfolio-button primary" onClick={() => setStep(step + 1)}>
            {step + 1 === questions.length ? 'See score' : 'Next question'} <FiArrowRight />
          </button>
        </>
      )}
    </>
  )
}

const rates = { CAD: 1, USD: 0.74, EUR: 0.68, GBP: 0.58, JPY: 110, HKD: 5.75 }
const format = (value, currency) =>
  value.toLocaleString('en-CA', { style: 'currency', currency, currencyDisplay: 'code' })

export const Currency = () => {
  const [amount, setAmount] = useState('250')
  const [from, setFrom] = useState('CAD')
  const [to, setTo] = useState('JPY')
  const rate = rates[to] / rates[from]
  const options = Object.keys(rates).map((code) => <option key={code}>{code}</option>)
  return (
    <>
      <p>Plan a travel budget with fixed sample rates. Actual rates vary.</p>
      <div className="extra-fields">
        <label>Amount<input type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} /></label>
        <label>From<select value={from} onChange={(e) => setFrom(e.target.value)}>{options}</select></label>
        <label>To<select value={to} onChange={(e) => setTo(e.target.value)}>{options}</select></label>
      </div>
      <div className="extra-output" aria-live="polite">
        1 {from} = {Number(rate.toPrecision(5))} {to}
        <strong>{amount !== '' && amount >= 0 && amount <= 100000000 ? format(amount * rate, to) : 'Enter an amount from 0 to 100 million.'}</strong>
      </div>
      <button className="portfolio-button" onClick={() => { setTo(from); setFrom(to) }}><FiRepeat /> Swap currencies</button>
    </>
  )
}

const sample = ['Harbour Cafe', 'Coffee 4.50', 'Sandwich 12.00', 'Tax 0.83', 'Total 17.33'].join('\n')

export const Receipt = () => {
  const [text, setText] = useState(sample)
  const [merchant, ...lines] = text.trim().split(/\r?\n/)
  const entries = lines.filter((line) => line.trim()).map((line) =>
    line.trim().match(/^(.+?)\s+\$?(\d{1,7})(?:\.(\d{2}))?$/)
  )
  const cents = (match) => Number(match[2]) * 100 + Number(match[3] || 0)
  const isTotal = (match) => match && /^total:?$/i.test(match[1])
  const totals = entries.filter(isTotal)
  const items = entries.filter((entry) => entry && !isTotal(entry))
  const sum = items.reduce((total, item) => total + cents(item), 0)
  const valid = items.length && !entries.includes(null) && totals.length === 1
  return (
    <>
      <p>Edit a sample receipt to check its total. Use one item per line with a price in CAD.</p>
      <div className="receipt-check">
        <textarea aria-label="Receipt text" rows={7} maxLength={1500} value={text} onChange={(e) => setText(e.target.value)} />
        <div className="extra-output" aria-live="polite">
          {merchant}
          <strong>{format(sum / 100, 'CAD')}</strong>
          {!valid ? 'Include an item, a single Total line and a price on every line after the store name.'
            : sum === cents(totals[0]) ? 'Receipt total matches.'
            : 'Mismatch of ' + format(Math.abs(sum - cents(totals[0])) / 100, 'CAD')}
        </div>
      </div>
      <button className="portfolio-button" onClick={() => setText(sample.replace('17.33', '19.33'))}>Try a mismatched receipt</button>
    </>
  )
}
