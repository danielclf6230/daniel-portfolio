import AnimatedLetters from '../AnimatedLetters'
import 'leaflet/dist/leaflet.css'
import './index.scss'
import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { CircleMarker, MapContainer, TileLayer } from 'react-leaflet'
import { FiArrowUpRight, FiMail, FiMapPin, FiSend } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

const SERVICE_ID = 'service_u1on40i'
const TEMPLATE_ID = 'template_a9csy48'
const PUBLIC_KEY = '4WR6IuD-U9RdzCu0h'
const calgary = [51.05, -114.07]
const email = 'daniel@allenchow.com'

const Contact = () => {
  const [status, setStatus] = useState('idle')
  const sending = status === 'sending'

  const sendEmail = async (event) => {
    event.preventDefault()
    if (sending) return

    const form = event.currentTarget
    const fields = new FormData(form)
    setStatus('sending')
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: fields.get('name'),
          to_name: 'Daniel Chow',
          from_email: fields.get('email'),
          subject: fields.get('subject'),
          message: fields.get('message'),
        },
        PUBLIC_KEY
      )
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <main className="contact-page">
      <header className="text-zone contact-intro">
        <h1 aria-label="Contact me"><AnimatedLetters>Contact me</AnimatedLetters></h1>
        <p>
          I&rsquo;m interested in frontend and backend roles, especially projects
          built with React. Have a role in mind or a question about my work?
        </p>
        <a className="contact-email" href={`mailto:${email}`}>
          <FiMail /> {email}
        </a>
        <div className="contact-socials">
          <a href="https://www.linkedin.com/in/ling-fung-chow-02645423a/">
            <FaLinkedin /> LinkedIn <FiArrowUpRight />
          </a>
          <a href="https://github.com/danielclf6230">
            <FaGithub /> GitHub <FiArrowUpRight />
          </a>
        </div>
      </header>

      <form
        className="contact-form"
        onSubmit={sendEmail}
        onInput={() => setStatus('idle')}
        aria-labelledby="message-title"
      >
        <h2 id="message-title">Send a message</h2>
        <div className="contact-sender">
          <label>
            Name
            <input name="name" autoComplete="name" placeholder="Your name" required readOnly={sending} />
          </label>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required readOnly={sending} />
          </label>
        </div>
        <label>
          Subject
          <input name="subject" placeholder="What would you like to discuss?" required readOnly={sending} />
        </label>
        <label>
          Message
          <textarea name="message" placeholder="Write your message here..." required readOnly={sending} />
        </label>
        <button className="portfolio-button primary" type="submit" disabled={sending}>
          {sending ? 'Sending...' : 'Send message'} <FiSend />
        </button>
        <div role="status">
          {status === 'sent' && 'Thanks for reaching out! Your message was sent.'}
          {status === 'failed' && (
            <>Your message couldn&rsquo;t be sent. Try again or email <a href={`mailto:${email}`}>{email}</a>.</>
          )}
        </div>
      </form>

      <section className="contact-location" aria-label="Location">
        <h2><FiMapPin /> Calgary, Alberta, Canada</h2>
        <MapContainer center={calgary} zoom={11} scrollWheelZoom={false}>
          <TileLayer
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <CircleMarker
            center={calgary}
            radius={8}
            pathOptions={{ color: '#fff', fillColor: '#ffd700', fillOpacity: 1 }}
          />
        </MapContainer>
      </section>
    </main>
  )
}

export default Contact
