import './index.scss'

const AnimatedLetters = ({ children, start = 0 }) =>
  children.split(' ').map((word, index, words) => {
    const offset = start + words.slice(0, index).join('').length
    return (
      <span key={index}>
        {index > 0 && ' '}
        <span className="title-word">
          {Array.from(word, (char, i) => (
            <span className="title-letter" key={i} style={{ '--order': offset + i }}>
              <span>{char}</span>
            </span>
          ))}
        </span>
      </span>
    )
  })

export default AnimatedLetters
