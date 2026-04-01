import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="card">
      <h1 className="page-title">404 - Page Not Found</h1>
      <p className="page-subtitle">
        The route you opened does not exist in this application.
      </p>
      <Link to="/" className="btn btn-secondary">
        Back to Home
      </Link>
    </section>
  )
}
