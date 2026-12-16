import { useEffect, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import './carousel.scss'

export default function useProjectCarousel(title, carousel) {
  const row = useRef(null)
  const drag = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  function move(direction, from = row.current.scrollLeft) {
    const track = row.current
    const step = track.children[1].offsetLeft - track.children[0].offsetLeft
    track.scrollTo({ left: (Math.round(from / step) + direction) * step })
  }

  function start(event) {
    drag.current = null
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    drag.current = { x: event.clientX, left: row.current.scrollLeft }
  }

  function slide(event) {
    const state = drag.current
    if (!state || !event.buttons) return
    const delta = state.x - event.clientX
    if (!state.active) {
      if (Math.abs(delta) < 6) return
      state.active = true
      row.current.setPointerCapture(event.pointerId)
      row.current.classList.add('dragging')
    }
    row.current.scrollLeft = state.left + delta
  }

  function finish(event) {
    const state = drag.current
    if (!state?.active) return
    state.active = false
    const delta = state.x - event.clientX
    const step = row.current.children[1].offsetLeft - row.current.children[0].offsetLeft
    const count = Math.abs(delta) < 35 ? 0 : Math.sign(delta) * Math.max(1, Math.round(Math.abs(delta) / step))
    row.current.classList.remove('dragging')
    move(count, state.left)
  }

  useEffect(() => {
    if (!carousel) return
    const el = row.current
    function update() {
      const start = el.scrollLeft < 1
      const end = el.scrollWidth - el.clientWidth - el.scrollLeft < 1
      setEdges(old => old.start === start && old.end === end ? old : { start, end })
    }
    const observer = new ResizeObserver(update)
    observer.observe(el)
    el.addEventListener('scroll', update)
    return () => {
      observer.disconnect()
      el.removeEventListener('scroll', update)
    }
  }, [carousel])

  const handlers = carousel ? {
    onPointerDown: start,
    onPointerMove: slide,
    onPointerUp: finish,
    onPointerCancel: finish,
    onLostPointerCapture: finish,
    onDragStart: event => event.preventDefault(),
  } : {}

  const controls = carousel && (
    <div className="project-views project-arrows">
      <button aria-label={`Previous ${title} projects`} disabled={edges.start} onClick={() => move(-1)}>
        <FiChevronLeft />
      </button>
      <button aria-label={`Next ${title} projects`} disabled={edges.end} onClick={() => move(1)}>
        <FiChevronRight />
      </button>
    </div>
  )
  return { controls, track: { ref: row, ...handlers } }
}
