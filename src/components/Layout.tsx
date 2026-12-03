import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { site } from '../data/site'
import { t } from '../i18n'
import { StructuredData } from './StructuredData'

function Brand() {
  return (
    <Link className="brand" to="/" aria-label={t('a11y.brandHome', { name: site.name })}>
      <img
        src="/logo_transparent.png"
        width="2170"
        height="725"
        alt={t('a11y.brandAlt', { name: site.name })}
      />
    </Link>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('nav-open', menuOpen)
    return () => document.body.classList.remove('nav-open')
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)
  const navigation = t('nav')

  return (
    <header className={`site-header ${menuOpen ? 'is-open' : ''}`}>
      <div className="container site-header__inner">
        <Brand />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? t('a11y.menuClose') : t('a11y.menuOpen')}</span>
          <span className="menu-toggle__icon" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
        <nav
          id="main-navigation"
          className="main-navigation"
          aria-label={t('a11y.mainNavigation')}
        >
          <div className="main-navigation__links">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? 'nav-link is-active' : 'nav-link'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <Link
            className="button button--primary main-navigation__cta"
            to="/termine"
            onClick={closeMenu}
          >
            {t('common.termin')}
          </Link>
          <p className="main-navigation__meta">{t('a11y.navMeta')}</p>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  const year = new Date().getFullYear()
  const navigation = t('nav')

  return (
    <footer className="site-footer">
      <div className="container site-footer__top">
        <div className="site-footer__brand">
          <img
            className="site-footer__logo"
            src="/logo_transparent.png"
            width="2170"
            height="725"
            alt={site.name}
          />
          <p>{t('footer.claim')}</p>
        </div>
        <div className="site-footer__nav">
          <p className="site-footer__label">{t('footer.navLabel')}</p>
          {navigation.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
          <Link to="/termine">{t('common.termin')}</Link>
        </div>
        <div className="site-footer__contact">
          <p className="site-footer__label">{t('footer.contactLabel')}</p>
          <a href={site.contact.phoneHref}>{site.contact.phoneDisplay}</a>
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          <p>
            {site.contact.street}
            <br />
            {site.contact.postalCode} {site.contact.city}
          </p>
          <p className="site-footer__label site-footer__label--social">
            {t('footer.socialLabel')}
          </p>
          <a
            className="site-footer__social-link"
            href={site.social.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('a11y.instagram', { name: site.name })}
          >
            <svg
              className="site-footer__social-icon"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              aria-hidden="true"
              focusable="false"
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle
                cx="12"
                cy="12"
                r="4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
            </svg>
            <span className="site-footer__social-name">
              {site.social.instagram.handle}
            </span>{' '}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <p>
          © {year} {site.name}
        </p>
        <div>
          <Link to="/impressum">{t('footer.imprint')}</Link>
          <Link to="/datenschutz">{t('footer.privacy')}</Link>
        </div>
        <a href="#main-content">{t('footer.toTop')}</a>
      </div>
    </footer>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

export function Layout() {
  return (
    <>
      <StructuredData />
      <a className="skip-link" href="#main-content">
        {t('a11y.skipLink')}
      </a>
      <ScrollToTop />
      <Header />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
