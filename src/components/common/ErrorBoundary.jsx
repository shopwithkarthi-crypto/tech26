import { Component } from 'react'
import { Link } from 'react-router-dom'

/**
 * Catches render errors (including failed lazy-chunk loads after a deploy)
 * and shows a recoverable message instead of a blank page.
 * React still requires a class component for error boundaries.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('Tech26 render error', error, info?.componentStack)
    }
  }

  render() {
    if (!this.state.error) return this.props.children
    if (this.props.fallback !== undefined) return this.props.fallback

    return (
      <section className="shell flex min-h-[70vh] flex-col justify-center py-32" role="alert">
        <p className="font-mono text-sm text-accent">Something went wrong</p>
        <h1 className="mt-4 max-w-[18ch] text-h2">This page didn’t load correctly.</h1>
        <p className="mt-6 max-w-[52ch] text-lead text-muted">
          A newer version of the site may have been published while you were browsing. Reload the
          page to get the latest version.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            data-cursor="stick"
            className="inline-flex h-12 items-center rounded-full bg-primary px-6 font-medium text-white transition-colors hover:bg-electric"
          >
            Reload page
          </button>
          <Link
            to="/"
            onClick={() => this.setState({ error: null })}
            data-cursor="stick"
            className="inline-flex h-12 items-center rounded-full border border-line-strong px-6 font-medium"
          >
            Go to the home page
          </Link>
        </div>
      </section>
    )
  }
}
