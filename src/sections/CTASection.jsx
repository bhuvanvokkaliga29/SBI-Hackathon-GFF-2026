import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Download } from 'lucide-react'

export default function CTASection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-line', {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--color-bg-deep)',
      }}
    >
      {/* Particle network background */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {Array.from({ length: 60 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '2px',
              height: '2px',
              borderRadius: '50%',
              backgroundColor: '#fff',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: 0.15 + Math.random() * 0.2,
              animation: `particle-float ${8 + Math.random() * 8}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 8}s`,
            }}
          />
        ))}
        {/* Connection lines */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04 }}>
          {Array.from({ length: 20 }).map((_, i) => (
            <line
              key={i}
              x1={`${Math.random() * 100}%`}
              y1={`${Math.random() * 100}%`}
              x2={`${Math.random() * 100}%`}
              y2={`${Math.random() * 100}%`}
              stroke="var(--color-sbi-navy)"
              strokeWidth="0.5"
            />
          ))}
        </svg>
      </div>

      <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        {/* Badge */}
        <div className="cta-line" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 20px',
          borderRadius: '100px',
          border: '1px solid rgba(244,196,0,0.3)',
          background: 'rgba(244,196,0,0.08)',
          marginBottom: '40px',
        }}>
          <span style={{ fontSize: '0.85rem' }}>🇮🇳</span>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--color-text-primary)',
            letterSpacing: '0.05em',
          }}>
            Built for Bharat
          </span>
        </div>

        {/* Cinematic Typography */}
        <div style={{ marginBottom: '32px' }}>
          <div className="cta-line" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 6vw, 4.5rem)',
            fontWeight: 700,
            lineHeight: 1.1,
            color: 'transparent',
            WebkitTextStroke: '1px rgba(255,255,255,0.3)',
            marginBottom: '4px',
          }}>
            BANKING FOR
          </div>
          <div className="cta-line" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 6vw, 4.5rem)',
            fontWeight: 700,
            lineHeight: 1.1,
            color: 'var(--color-text-primary)',
          }}>
            EVERY INDIAN,
          </div>
          <div className="cta-line" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 6vw, 4.5rem)',
            fontWeight: 700,
            lineHeight: 1.1,
            color: 'transparent',
            WebkitTextStroke: '1px rgba(255,255,255,0.3)',
            marginBottom: '4px',
          }}>
            NOT JUST
          </div>
          <div className="cta-line" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 6vw, 4.5rem)',
            fontWeight: 700,
            lineHeight: 1.1,
            color: 'var(--color-text-primary)',
          }}>
            SOME INDIANS.
          </div>
        </div>

        <p className="cta-line" style={{
          color: 'var(--color-text-secondary)',
          fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
          lineHeight: 1.7,
          maxWidth: '600px',
          margin: '0 auto 40px',
        }}>
          JanMitra AI ensures that digital banking is not a privilege —
          it is a right. From Ladakh to Kanyakumari, from farmers to
          founders, every customer deserves an intelligent companion.
        </p>

        <div className="cta-line" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/demo" className="btn-primary" style={{ fontSize: '1.05rem', padding: '18px 36px' }}>
            Experience the Full Demo
            <ArrowRight size={18} />
          </Link>
          <button className="btn-ghost" style={{ fontSize: '1.05rem', padding: '18px 36px' }}>
            <Download size={18} />
            Download Pitch Deck
          </button>
        </div>
      </div>
    </section>
  )
}

