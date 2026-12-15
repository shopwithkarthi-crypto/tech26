import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpIcon } from 'lucide-react'
import Logo from '@/components/common/Logo.jsx'
import Button from '@/components/ui/Button.jsx'
import { footerNav } from '@/data/navigation.js'
import { contact, phoneHref, site, socials, whatsappUrl } from '@/config/site.js'
import { useScrollTo } from '@/hooks/useLenis.js'
import { paths } from '@/routes/paths.js'
import { cn } from '@/utils/cn.js'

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
      <div className="shell grid gap-12 pb-14 pt-20 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo />
          <p className="mt-6 font-display text-[1.7rem] font-semibold tracking-[-0.035em]">
            {site.tagline}
          </p>
          <p className="mt-3 max-w-[36ch] text-sm text-muted">{site.shortDescription}</p>
          <Button to={paths.contact} size="sm" arrow className="mt-8">
            Start your project
          </Button>
        </div>

        <FooterColumn title="Company" className="lg:col-span-2">
          {footerNav.company.map((link) => (
            <li key={link.to}>
              <FooterLink to={link.to}>{link.label}</FooterLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Services" className="lg:col-span-2">
          {footerNav.services.map((link) => (
            <li key={link.to}>
              <FooterLink to={link.to}>{link.label}</FooterLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Industries" className="lg:col-span-2">
          {footerNav.industries.map((link) => (
            <li key={link.to}>
              <FooterLink to={link.to}>{link.label}</FooterLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Contact" className="lg:col-span-2">
          <li>
            <FooterLink href={`mailto:${contact.email}`}>{contact.email}</FooterLink>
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
        className="relative select-none overflow-hidden px-[2vw] pb-[0.5vw]"
      >
        <p className={cn(wordmarkClass, 'text-outline')}>TECH26</p>
        <motion.p
          style={{ clipPath }}
          className={cn(wordmarkClass, 'text-gradient absolute inset-x-[2vw] top-0')}
        >
          TECH26
        </motion.p>
      </div>
    </footer>
  )
}

const wordmarkClass =
  'whitespace-nowrap text-center font-display text-[clamp(4.5rem,22.4vw,25rem)] font-bold leading-[0.8] tracking-[-0.065em] py-[0.07em]'
