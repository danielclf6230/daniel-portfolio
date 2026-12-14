import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Loader from 'react-loaders'
import Sidebar from '../Sidebar'
import './index.scss'

const Page = () => {
  const [loading, setLoading] = useState(
    () => !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    if (!loading) return
    const timer = setTimeout(() => setLoading(false), 750)
    return () => clearTimeout(timer)
  }, [loading])

  if (loading) {
    return (
      <div className="page-loader" role="status" aria-label="Loading page">
        <Loader type="pacman" />
      </div>
    )
  }

  return (
    <div className="page">
      <span className="tags top-tags">&lt;body&gt;</span>
      <Outlet />
      <span className="tags bottom-tags">
        &lt;/body&gt;
        <br />
        <span className="bottom-tag-html">&lt;/html&gt;</span>
      </span>
    </div>
  )
}

const Layout = () => {
  const { pathname } = useLocation()
  return (
    <div className="App">
      <Sidebar />
      <Page key={pathname} />
    </div>
  )
}

export default Layout
