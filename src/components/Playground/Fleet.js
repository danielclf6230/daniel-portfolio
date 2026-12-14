import { useState } from 'react'
import { FiPrinter } from 'react-icons/fi'

const money = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' })
const cad = (value) => money.format(value)
const cents = (value) => Math.round(value * 100) / 100

export const Fuel = () => {
  const [volume, setVolume] = useState(400)
  const [price, setPrice] = useState(1.62)
  const [discount, setDiscount] = useState(8)
  const total = cents(volume * price)
  const saving = cents(volume * discount / 100)

  return (
    <>
      <p>Adjust a sample fill to see how a per-litre discount changes the total.</p>
      {[
        ['Volume', volume, setVolume, 10, 1200, 10, volume + ' L'],
        ['Pump price', price, setPrice, 1, 2.5, 0.01, cad(price) + '/L'],
        ['Fleet discount', discount, setDiscount, 0, 30, 1, discount + ' cents/L'],
      ].map(([label, value, update, min, max, step, display]) => (
        <label key={label}>
          {label} <b>{display}</b>
          <input aria-label={label} type="range" value={value} min={min} max={max} step={step}
            onChange={(event) => update(Number(event.target.value))} />
        </label>
      ))}
      <div className="demo-metrics" aria-live="polite">
        <div>Pump total<strong>{cad(total)}</strong></div>
        <div>Fleet total<strong>{cad(total - saving)}</strong></div>
        <div>Savings<strong>{cad(saving)}</strong></div>
      </div>
    </>
  )
}

export const Invoice = () => {
  const [litres, setLitres] = useState('800')
  const [rate, setRate] = useState('1.54')
  const valid = litres > 0 && litres <= 100000 && rate > 0 && rate <= 10
  return (
    <>
      <div className="no-print">
        <p>Edit the delivery details, then print or save as PDF.</p>
        <div className="action-row">
          <label>Litres<input type="number" min="1" max="100000" value={litres} onChange={(e) => setLitres(e.target.value)} /></label>
          <label>CAD per litre<input type="number" min="0.01" step="0.01" max="10" value={rate} onChange={(e) => setRate(e.target.value)} /></label>
        </div>
      </div>
      {valid ? (
        <div className="demo-invoice printable">
          <small>SAMPLE INVOICE &middot; DEMO-001</small>
          <h3>Example Fleet</h3>
          Diesel &middot; {litres} litres &times; {rate} CAD/L
          <hr />
          <strong>Subtotal &nbsp; {cad(litres * rate)} CAD</strong>
          <p>Sample only. No payment due.</p>
        </div>
      ) : <p role="alert">Enter a positive volume up to 100,000 litres and a price up to $10 per litre.</p>}
      <button disabled={!valid} className="portfolio-button primary no-print" onClick={() => window.print()}><FiPrinter /> Print invoice</button>
    </>
  )
}

const series = {
  Calgary: [430, 250, 580, 430, 810, 670, 930],
  Edmonton: [610, 510, 350, 720, 650, 540, 460],
}
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export const Dashboard = () => {
  const [city, setCity] = useState('Calgary')
  const values = series[city]
  const total = values.reduce((sum, amount) => sum + amount, 0)
  return (
    <>
      <p>Compare daily fuel spending for two sample fleets.</p>
      <div className="action-row">
        {Object.keys(series).map((location) => (
          <button key={location} aria-pressed={city === location} className="portfolio-button" onClick={() => setCity(location)}>{location}</button>
        ))}
      </div>
      <div className="demo-metrics">
        <div>Weekly spend<strong>{cad(total)}</strong></div>
        <div>Daily average<strong>{cad(total / 7)}</strong></div>
      </div>
      <div className="demo-chart" aria-label="Daily spending in Canadian dollars">
        {values.map((value, index) => (
          <div key={days[index]}>
            ${value}<span style={{ height: value / 10 + '%' }} />{days[index]}
          </div>
        ))}
      </div>
    </>
  )
}
