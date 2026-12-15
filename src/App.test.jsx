import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App.jsx'
import { services } from '@/data/services.js'

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )

describe('routing and pages', () => {
  it('renders the home page hero, signature story and footer', async () => {
    renderAt('/')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Everything Technology.' }),
    ).toBeInTheDocument()
    // Everything below the hero is a lazy chunk, so wait for it.
    expect(
      await screen.findByRole('heading', { name: 'The story behind 26' }, { timeout: 5000 }),
    ).toBeInTheDocument()
    expect(screen.getByText('Zero-Trust Security Solutions')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('lists every service on the services page', async () => {
    renderAt('/services')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Services, from A to Z.' }),
    ).toBeInTheDocument()
    const main = screen.getByRole('main')
    services.forEach((service) =>
      expect(within(main).getAllByText(service.title).length).toBeGreaterThan(0),
    )
  })

  it('renders a service detail page from its slug', async () => {
    renderAt('/services/cloud-devops')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Cloud Computing & DevOps' }),
    ).toBeInTheDocument()
  })

  it('shows the 404 page for unknown routes and unknown slugs', async () => {
    renderAt('/does-not-exist')
    expect(await screen.findByText('Error 404')).toBeInTheDocument()
  })

  it('shows the 404 page for an unknown case study', async () => {
    renderAt('/portfolio/unknown-project')
    expect(await screen.findByText('Error 404')).toBeInTheDocument()
  })
})

describe('contact form', () => {
  it('says plainly when online submission is not connected', async () => {
    renderAt('/contact')
    expect(await screen.findByLabelText('Full name')).toBeInTheDocument()
    expect(screen.getByText(/Online submission isn’t connected yet/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Continue in your email app/ })).toBeInTheDocument()
  })

  it('shows accessible validation errors when submitted empty', async () => {
    renderAt('/contact')
    const button = await screen.findByRole('button', { name: /Continue in your email app/ })
    fireEvent.click(button)
    expect(await screen.findByText('Enter your full name.')).toBeInTheDocument()
    expect(screen.getByLabelText('Full name')).toHaveAttribute('aria-invalid', 'true')
  })

  it('pre-selects the service from the query string', async () => {
    renderAt('/contact?service=mobile-apps')
    const select = await screen.findByLabelText('Required service')
    expect(select).toHaveValue('mobile-apps')
  })
})
