import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App.jsx'
import { contact } from '@/config/site.js'
import { services } from '@/data/services.js'
import { products } from '@/data/products.js'
import { openInNewTab, openMailto } from '@/utils/openLink.js'

// Opening the email app or WhatsApp is the browser's job; record it instead.
vi.mock('@/utils/openLink.js', () => ({ openInNewTab: vi.fn(() => true), openMailto: vi.fn() }))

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

describe('products', () => {
  it('lists every product on the products page and filters by category', async () => {
    renderAt('/products')
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'One Technology Brand. Solutions for Every Business.',
      }),
    ).toBeInTheDocument()
    const main = screen.getByRole('main')
    products.forEach((product) =>
      expect(
        within(main).getAllByRole('link', { name: `Explore ${product.name}` }).length,
      ).toBeGreaterThan(0),
    )
    const filters = within(main).getByRole('group', { name: 'Filter products by category' })
    fireEvent.click(within(filters).getByRole('button', { name: 'Property' }))
    expect(within(filters).getByRole('button', { name: 'Property' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(await within(main).findByText('1 product in Property')).toBeInTheDocument()
  })

  it.each(products.map((product) => [product.slug, product]))(
    'renders the %s page from its configuration',
    async (slug, product) => {
      renderAt(`/products/${slug}`)
      expect(
        await screen.findByRole(
          'heading',
          { level: 1, name: new RegExp(product.name) },
          { timeout: 5000 },
        ),
      ).toBeInTheDocument()
      const main = screen.getByRole('main')
      expect(within(main).getByText(product.tagline)).toBeInTheDocument()
      product.workflow.forEach((step) =>
        expect(within(main).getAllByText(step.title).length).toBeGreaterThan(0),
      )
      expect(within(main).getByRole('link', { name: /Contact sales/ })).toHaveAttribute(
        'href',
        `/contact?product=${slug}`,
      )
      const whatsapp = within(main).getByRole('link', { name: /WhatsApp enquiry/ })
      expect(new URL(whatsapp.getAttribute('href')).searchParams.get('text')).toContain(
        `learning more about ${product.name} for my business`,
      )
    },
  )

  it('shows the 404 page for an unknown product', async () => {
    renderAt('/products/unknown-product')
    expect(await screen.findByText('Error 404')).toBeInTheDocument()
  })

  it('opens the demo request with the product already chosen, and checks the fields', async () => {
    renderAt('/products/stay26')
    const main = await screen.findByRole('main')
    const [demoButton] = await within(main).findAllByRole(
      'button',
      { name: 'Request a demo' },
      { timeout: 5000 },
    )
    fireEvent.click(demoButton)
    const dialog = await screen.findByRole('dialog', { name: 'Request a demo' }, { timeout: 5000 })
    expect(within(dialog).getByLabelText('Interested product')).toHaveValue('stay26')

    fireEvent.click(within(dialog).getByRole('button', { name: 'Send by email' }))
    expect(await within(dialog).findByText('Enter your full name.')).toBeInTheDocument()
    expect(within(dialog).getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true')
    expect(within(dialog).getByText('Check 3 fields below to continue.')).toBeInTheDocument()

    fireEvent.keyDown(dialog, { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })

  it('hands a valid request to the email app and says what happens next', async () => {
    renderAt('/products/pos26')
    const main = await screen.findByRole('main')
    const [demoButton] = await within(main).findAllByRole(
      'button',
      { name: 'Request a demo' },
      { timeout: 5000 },
    )
    fireEvent.click(demoButton)
    const dialog = await screen.findByRole('dialog', { name: 'Request a demo' }, { timeout: 5000 })
    fireEvent.change(within(dialog).getByLabelText('Full name'), { target: { value: 'Asha Rao' } })
    fireEvent.change(within(dialog).getByLabelText('Email'), {
      target: { value: 'asha@example.com' },
    })
    fireEvent.change(within(dialog).getByLabelText(/Mobile/), { target: { value: '9876543210' } })
    fireEvent.click(within(dialog).getByRole('button', { name: 'Send by email' }))

    expect(openMailto).toHaveBeenCalledTimes(1)
    const [url] = openMailto.mock.calls[0]
    expect(decodeURIComponent(url)).toContain('subject=Demo request: POS26')
    expect(openInNewTab).not.toHaveBeenCalled()

    // Without a sign that the email app opened, the visitor gets the fallbacks.
    const heading = await within(dialog).findByRole(
      'heading',
      { name: 'Your request is ready in your email app' },
      { timeout: 3000 },
    )
    expect(heading).toHaveFocus()
    expect(within(dialog).getByText(/Nothing is sent until you do/)).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: /Open email/ })).toHaveAttribute('href', url)

    // Escape works even when focus is outside the dialog.
    document.body.focus()
    fireEvent.keyDown(document.body, { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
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
