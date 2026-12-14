import { useRef, useState } from 'react'
import {
  FiChevronLeft, FiChevronRight, FiMaximize2, FiX, FiZoomIn, FiZoomOut,
} from 'react-icons/fi'

const ImageSlider = ({ slides, name }) => {
  const [index, setIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const viewer = useRef(null)
  const { url, title, caption } = slides[index]
  const move = (step) => {
    setZoomed(false)
    setIndex((current) => (current + step + slides.length) % slides.length)
  }

  const controls = (
    <div className="gallery-controls">
      <button className="portfolio-button" aria-label="Previous screenshot" onClick={() => move(-1)}>
        <FiChevronLeft />
      </button>
      <button className="portfolio-button" aria-label="Next screenshot" onClick={() => move(1)}>
        <FiChevronRight />
      </button>
    </div>
  )

  return (
    <figure className="project-gallery">
      <button
        className="gallery-preview"
        aria-label={`Expand screenshot: ${title}`}
        aria-haspopup="dialog"
        onClick={() => viewer.current.showModal()}
      >
        <img src={url} alt={`${name} - ${title}`} />
        <span className="portfolio-button"><FiMaximize2 /></span>
      </button>
      <figcaption>
        <div aria-live="polite" aria-atomic="true">
          <strong>
            <span>{index + 1} / {slides.length}</span>
            {title}
          </strong>
          {caption && <p>{caption}</p>}
        </div>
        {controls}
      </figcaption>
      <dialog
        ref={viewer}
        className="gallery-viewer"
        aria-label={`${name} screenshots`}
        onClose={() => setZoomed(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) viewer.current.close()
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') move(-1)
          if (event.key === 'ArrowRight') move(1)
        }}
      >
        <header>
          <button className="portfolio-button close-viewer" onClick={() => viewer.current.close()}>
            <FiX /> Close
          </button>
          <button
            className="portfolio-button"
            aria-label={zoomed ? 'Fit screenshot' : 'Zoom in'}
            onClick={() => setZoomed(!zoomed)}
          >
            {zoomed ? <FiZoomOut /> : <FiZoomIn />}
          </button>
          {controls}
        </header>
        <div className="viewer-image" key={index}>
          <img className={zoomed ? 'zoomed' : ''} src={url} alt={title} />
        </div>
        <footer aria-live="polite">{index + 1} / {slides.length} &middot; {title}</footer>
      </dialog>
    </figure>
  )
}

export default ImageSlider
