import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { Menu, X, Globe } from 'lucide-react'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Vision', href: '#vision' },
  { name: 'Agents', href: '#agents' },
  { name: 'Demo', href: '#demo' },
  { name: 'Impact', href: '#impact' },
  { name: 'Technology', href: '#technology' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [lastScroll, setLastScroll] = useState(0)
  const [hidden, setHidden] = useState(false)
  const navRef = useRef(null)
  const linksRef = useRef([])
  const location = useLocation()
  const isDashboard = location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/demo')

  useEffect(() => {
    if (isDashboard) return

    gsap.fromTo(linksRef.current,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, stagger: 0.08, duration: 0.5, delay: 2, ease: 'power3.out' }
    )
  }, [isDashboard])

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY
      setScrolled(currentScroll > 50)
      if (currentScroll > lastScroll && currentScroll > 200) {
        setHidden(true)
      } else {
        setHidden(false)
      }
      setLastScroll(currentScroll)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScroll])

  const scrollToSection = (href) => {
    setMobileOpen(false)
    if (href.startsWith('#')) {
      const el = document.querySelector(href)
      el?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  if (isDashboard) return null

  return (
    <>
      <nav
        ref={navRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '72px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 clamp(16px, 4vw, 64px)',
          zIndex: 1000,
          background: scrolled ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(0, 48, 135, 0.1)' : 'none',
          transition: 'all 0.3s ease, transform 0.3s ease',
          transform: hidden ? 'translateY(-100%)' : 'translateY(0)',
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="18" r="16" stroke="var(--color-sbi-navy)" strokeWidth="1.5" opacity="0.2" />
            <circle cx="18" cy="18" r="10" stroke="var(--color-sbi-cyan)" strokeWidth="1" opacity="0.6" />
            <circle cx="18" cy="18" r="5" fill="var(--color-sbi-navy)" opacity="0.8" />
            <circle cx="18" cy="18" r="2.5" fill="var(--color-sbi-navy)" />
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700 }}>
            <span style={{ color: 'var(--color-sbi-navy)' }}>SBI</span>{' '}
            <span style={{ color: 'var(--color-text-primary)' }}>AI</span>{' '}
            <span style={{ color: 'var(--color-sbi-cyan)', position: 'relative' }}>
              Core
              <span style={{
                position: 'absolute',
                top: '-2px',
                right: '-8px',
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-sbi-cyan)',
                animation: 'pulse-dot 2s infinite',
              }} />
            </span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="hidden md:flex">
          {navLinks.map((link, i) => (
            <button
              key={link.name}
              ref={el => linksRef.current[i] = el}
              onClick={() => scrollToSection(link.href)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--color-text-secondary)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.9rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'color 0.2s',
                opacity: 0,
                padding: '8px 0',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--color-sbi-navy)'}
              onMouseLeave={e => e.target.style.color = 'var(--color-text-secondary)'}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Right Side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            style={{
              background: 'none',
              border: '1px solid rgba(0, 48, 135, 0.1)',
              color: 'var(--color-text-secondary)',
              borderRadius: '8px',
              padding: '6px 10px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.8rem',
              fontFamily: 'var(--font-body)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-sbi-navy)'; e.currentTarget.style.color = 'var(--color-sbi-navy)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0, 48, 135, 0.2)'; e.currentTarget.style.color = 'var(--color-text-secondary)' }}
          >
            <Globe size={14} />
            हिंदी
          </button>
          <Link
            to="/demo"
            className="btn-primary hidden sm:inline-flex"
            style={{ padding: '8px 24px', fontSize: '0.85rem' }}
          >
            Try Live Demo
          </Link>
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: 'none', border: 'none', color: 'var(--color-sbi-navy)', cursor: 'pointer', padding: '4px' }}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 999,
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(24px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '32px',
        }}>
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--color-sbi-navy)',
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {link.name}
            </button>
          ))}
          <Link
            to="/demo"
            className="btn-primary"
            onClick={() => setMobileOpen(false)}
            style={{ marginTop: '16px' }}
          >
            Try Live Demo
          </Link>
        </div>
      )}
    </>
  )
}

