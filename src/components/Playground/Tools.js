import { useRef, useState } from 'react'
import { FiArrowUp, FiArrowDown, FiMove, FiTrash2 } from 'react-icons/fi'

export const Signature = () => {
  const canvas = useRef(null)
  const [drawn, setDrawn] = useState(false)
  const draw = (event) => {
    const pad = canvas.current
    const rect = pad.getBoundingClientRect()
    const x = (event.clientX - rect.left) * pad.width / rect.width
    const y = (event.clientY - rect.top) * pad.height / rect.height
    const ctx = pad.getContext('2d')
    if (event.type === 'pointerdown') {
      pad.setPointerCapture(event.pointerId)
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.strokeStyle = '#073b57'
      ctx.lineWidth = 5
      ctx.lineCap = 'round'
    } else if (!pad.hasPointerCapture(event.pointerId)) return
    ctx.lineTo(x + 0.01, y + 0.01)
    ctx.stroke()
    setDrawn(true)
  }

  return (
    <>
      <p>Draw a doodle with your mouse or finger. Nothing is uploaded.</p>
      <canvas width="1080" height="330" ref={canvas} aria-label="Practice signature pad"
        onPointerDown={draw} onPointerMove={draw} />
      <button className="portfolio-button" disabled={!drawn} onClick={() => {
        canvas.current.getContext('2d').clearRect(0, 0, 1080, 440)
        setDrawn(false)
      }}><FiTrash2 /> Clear pad</button>
    </>
  )
}

export const Permissions = () => {
  const [roles, setRoles] = useState({ Employee: [true, false, false], Reviewer: [true, true, false] })
  const [role, setRole] = useState('Employee')
  const actions = ['View assignments', 'Review tasks', 'Export reports']
  const allowed = actions.filter((_, i) => roles[role][i])
  return (
    <>
      <p>Switch between sample roles and change which actions each person can use.</p>
      <div className="action-row">
        {Object.keys(roles).map((item) => (
          <button key={item} className="portfolio-button" aria-pressed={role === item} onClick={() => setRole(item)}>{item}</button>
        ))}
      </div>
      {actions.map((action, i) => (
        <label key={action} className="demo-toggle">
          {action}
          <input type="checkbox" checked={roles[role][i]} onChange={() =>
            setRoles({ ...roles, [role]: roles[role].map((value, j) => j === i ? !value : value) })
          } />
        </label>
      ))}
      <p aria-live="polite"><strong>{role} access</strong> &middot; {allowed.join(', ') || 'No actions available'}</p>
    </>
  )
}

export const Itinerary = () => {
  const [stops, setStops] = useState(['Stanley Park', 'Granville Island', 'Science World', 'Gastown'])
  const move = (from, to) => {
    const next = [...stops]
    next.splice(to, 0, ...next.splice(from, 1))
    setStops(next)
  }
  return (
    <>
      <p>Plan a day in Vancouver. Drag a stop or use the arrows to change the order.</p>
      <ol aria-live="polite">
        {stops.map((stop, i) => (
          <li key={stop} draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', stop)}
            onDragOver={(e) => e.preventDefault()} onDrop={(e) => {
              e.preventDefault()
              const from = stops.indexOf(e.dataTransfer.getData('text/plain'))
              if (from >= 0) move(from, i)
            }}>
            <FiMove />
            <span>{['09:00', '12:00', '14:00', '17:00'][i]}</span>
            <strong>{stop}</strong>
            <button aria-label={`Move ${stop} up`} className="portfolio-button" disabled={!i} onClick={() => move(i, i - 1)}><FiArrowUp /></button>
            <button aria-label={`Move ${stop} down`} className="portfolio-button" disabled={i === stops.length - 1} onClick={() => move(i, i + 1)}><FiArrowDown /></button>
          </li>
        ))}
      </ol>
    </>
  )
}
