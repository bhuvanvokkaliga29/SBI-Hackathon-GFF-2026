import { Link } from 'react-router-dom'
import { Globe, Mail, ExternalLink, MessageCircle } from 'lucide-react'

const footerLinks = {
  Product: [
    { name: 'Vision', href: '#vision' },
    { name: 'Agents', href: '#agents' },
    { name: 'Demo', href: '/demo' },
    { name: 'Dashboard', href: '/dashboard' },
  ],
  Technology: [
    { name: 'AI Architecture', href: '#technology' },
    { name: 'Data Security', href: '#' },
    { name: 'Compliance', href: '#' },
    { name: 'API Docs', href: '#' },
  ],
  Company: [
    { name: 'About SBI', href: '#' },
    { name: 'Press', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Partners', href: '#' },
  ],
  Connect: [
    { name: 'Hackathon 2025', href: '#' },
    { name: 'Team', href: '#' },
    { name: 'Contact', href: '#' },
    { name: 'Support', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer style={{
      position: 'relative',
      background: 'var(--color-bg-deep)',
      borderTop: '1px solid #52525B',
      overflow: 'hidden',
    }}>
      {/* Grid background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(0,48,135,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,48,135,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        animation: 'grid-pulse 8s ease-in-out infinite',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, padding: '64px 24px 32px' }}>
        {/* Top: Logo + Tagline */}
        <div style={{ marginBottom: '48px', textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '12px' }}>
            <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="16" stroke="rgba(0, 48, 135, 0.2)" strokeWidth="1.5" opacity="0.4" />
              <circle cx="18" cy="18" r="10" stroke="var(--color-sbi-navy)" strokeWidth="1" opacity="0.6" />
              <circle cx="18" cy="18" r="5" fill="#52525B" opacity="0.8" />
              <circle cx="18" cy="18" r="2.5" fill="var(--color-sbi-navy)" />
            </svg>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700 }}>
              <span style={{ color: 'var(--color-text-primary)' }}>SBI</span>{' '}
              <span style={{ color: 'var(--color-text-secondary)' }}>JanMitra</span>{' '}
              <span style={{ color: 'var(--color-text-primary)' }}>AI</span>
            </span>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', fontStyle: 'italic', fontSize: '0.95rem' }}>
            "An AI teammate for every Indian"
          </p>
        </div>

        {/* Links Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '32px',
          marginBottom: '48px',
        }}>
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                marginBottom: '16px',
                letterSpacing: '0.05em',
              }}>
                {category}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {links.map(link => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      style={{
                        color: 'var(--color-text-secondary)',
                        textDecoration: 'none',
                        fontSize: '0.85rem',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={e => e.target.style.color = '#FFFFFF'}
                      onMouseLeave={e => e.target.style.color = 'var(--color-text-secondary)'}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ width: '100%', height: '1px', background: 'rgba(255,255,255,0.06)', marginBottom: '24px' }} />

        {/* Bottom bar */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
        }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem' }}>
            © 2025 State Bank of India × JanMitra AI Initiative
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem' }}>
            Built for SBI Hackathon — Agentic AI × Digital Adoption Track
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            {[Globe, ExternalLink, MessageCircle, Mail].map((Icon, i) => (
              <a key={i} href="#" style={{
                color: 'var(--color-text-secondary)',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = '#FFFFFF'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

