import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App.jsx'
import { contact } from '@/config/site.js'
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

describe('contact page', () => {
  it('offers email instead of a form', async () => {
    renderAt('/contact')
    expect(await screen.findByRole('heading', { name: 'Reach us directly' })).toBeInTheDocument()
    const main = screen.getByRole('main')
    expect(within(main).getByRole('link', { name: /^Email/ })).toHaveAttribute(
      'href',
      `mailto:${contact.email}?subject=Project%20inquiry`,
    )
    expect(main.querySelector('form')).toBeNull()
  })

  it('names the service the visitor came from in the email subject', async () => {
    renderAt('/contact?service=mobile-apps')
    const link = await within(screen.getByRole('main')).findByRole('link', { name: /^Email/ })
    const service = services.find((item) => item.slug === 'mobile-apps')
    expect(decodeURIComponent(link.getAttribute('href'))).toContain(
      `Project inquiry: ${service.title}`,
    )
  })
})
