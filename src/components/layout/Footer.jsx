import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpIcon } from 'lucide-react'
import Logo, { LogoOutline } from '@/components/common/Logo.jsx'
import Button from '@/components/ui/Button.jsx'
import { footerNav } from '@/data/navigation.js'
import { contact, phoneHref, site, socials, whatsappUrl } from '@/config/site.js'
import { useScrollTo } from '@/hooks/useLenis.js'
import { paths } from '@/routes/paths.js'

function FooterColumn({ title, children, className }) {
  return (
    <div className={className}>
      <h2 className="font-sans text-sm font-semibold text-fg">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm text-muted">{children}</ul>
    </div>
  )
}

function FooterLink({ to, href, children }) {
  const className = 'transition-colors hover:text-fg'
  if (href) {
    const external = /^https?:\/\//.test(href)
    return (
      <a
        href={href}
        className={className}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
        {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      </a>
    )
  }
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  )
}

export default function Footer() {
  const scrollTo = useScrollTo()
  const wordmarkRef = useRef(null)
  const year = new Date().getFullYear()

  // The wordmark fills from left to right as the visitor reaches the end of the page.
  const { scrollYProgress } = useScroll({
    target: wordmarkRef,
    offset: ['start end', 'end end'],
  })
  const clipPath = useTransform(scrollYProgress, (value) => `inset(0 ${100 - value * 100}% 0 0)`)

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="shell pb-14 pt-20">
        <div className="flex flex-col gap-10 border-b border-line pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Logo />
            <p className="mt-6 font-display text-[1.7rem] font-semibold tracking-[-0.035em]">
              {site.tagline}
            </p>
            <p className="mt-3 max-w-[40ch] text-sm text-muted">{site.shortDescription}</p>
          </div>
          <div className="flex flex-col items-start gap-5 lg:items-end">
            <p className="text-lg font-medium text-fg lg:text-right">{site.positioning}</p>
            <div className="flex flex-wrap gap-3">
              <Button to={paths.contact} size="sm" arrow>
                Start your project
              </Button>
              <Button to={paths.products} size="sm" variant="secondary">
                Explore products
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-12 pt-14 md:grid-cols-3 lg:grid-cols-5">
          <FooterColumn title="Products">
            {footerNav.products.map((link) => (
              <li key={link.to}>
                <FooterLink to={link.to}>{link.label}</FooterLink>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Services">
            {footerNav.services.map((link) => (
              <li key={link.to}>
                <FooterLink to={link.to}>{link.label}</FooterLink>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Industries">
            {footerNav.industries.map((link) => (
              <li key={link.to}>
                <FooterLink to={link.to}>{link.label}</FooterLink>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Company">
            {footerNav.company.map((link) => (
              <li key={link.to}>
                <FooterLink to={link.to}>{link.label}</FooterLink>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Contact" className="col-span-2 md:col-span-1">
            <li>
              <FooterLink href={`mailto:${contact.email}`}>
                <span className="[overflow-wrap:anywhere]">{contact.email}</span>
              </FooterLink>
            </li>
            {contact.phone ? (
              <li>
                <FooterLink href={phoneHref}>{contact.phone}</FooterLink>
              </li>
            ) : null}
            {whatsappUrl ? (
              <li>
                <FooterLink href={whatsappUrl}>WhatsApp</FooterLink>
              </li>
            ) : null}
            <li>{contact.address || contact.location}</li>
            {socials.length ? (
              <li className="pt-3">
                <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Social media">
                  {socials.map((profile) => (
                    <li key={profile.id}>
                      <FooterLink href={profile.url}>{profile.label}</FooterLink>
                    </li>
                  ))}
                </ul>
              </li>
            ) : null}
          </FooterColumn>
        </div>
      </div>

      <div className="shell flex flex-col gap-6 border-t border-line py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.legalName}. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {footerNav.legal.map((link) => (
            <FooterLink key={link.to} to={link.to}>
              {link.label}
            </FooterLink>
          ))}
          <button
            type="button"
            onClick={() => scrollTo(0)}
            data-cursor="stick"
            className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-fg transition-colors hover:border-line-strong"
          >
            Back to top
            <ArrowUpIcon
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>

      <div
        ref={wordmarkRef}
        aria-hidden="true"
        className="select-none px-[clamp(1.25rem,4.2vw,3.75rem)] pb-[3.5vw] pt-[1vw]"
      >
        <div className="relative mx-auto max-w-[110rem]">
          <LogoOutline className="w-full" />
          <motion.div style={{ clipPath }} className="absolute inset-0">
            <Logo className="w-full" />
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
