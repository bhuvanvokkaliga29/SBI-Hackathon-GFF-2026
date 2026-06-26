import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { Play, ArrowRight, Sparkles } from 'lucide-react'
import DigitalTwinOrb from '../components/DigitalTwinOrb'

const cycleWords = ['For Farmers', 'For Students', 'For Senior Citizens', 'For Small Businesses', 'For Every Indian']

export default function Hero() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const [wordIndex, setWordIndex] = useState(0)
  const wordRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => {
      if (wordRef.current) {
        gsap.to(wordRef.current, {
          opacity: 0,
          y: -20,
          duration: 0.3,
          onComplete: () => {
            setWordIndex(prev => (prev + 1) % cycleWords.length)
            gsap.fromTo(wordRef.current,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.3 }
            )
          }
        })
      }
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-badge',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 2 }
      )
      gsap.fromTo('.hero-title',
        { opacity: 0, y: 40, clipPath: 'inset(100% 0 0 0)' },
        { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)', stagger: 0.12, duration: 0.8, delay: 2.2, ease: 'power3.out' }
      )
      gsap.fromTo('.hero-desc',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 3 }
      )
      gsap.fromTo('.hero-buttons',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 3.2 }
      )
      gsap.fromTo('.hero-orb',
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 1, delay: 2.5, ease: 'power3.out' }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '100px 0 60px',
      }}
    >
      {/* Background Effects */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {/* Animated grid */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(0, 48, 135, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 48, 135, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }} />

        {/* Aurora blurs - Aether Monochrome */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(18, 176, 232, 0.1) 0%, transparent 70%)',
          filter: 'blur(80px)',
          animation: 'float-slow 8s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute',
          top: '30%',
          right: '10%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 212, 170, 0.08) 0%, transparent 70%)',
          filter: 'blur(80px)',
          animation: 'float-slow 10s ease-in-out infinite reverse',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          left: '30%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 48, 135, 0.05) 0%, transparent 70%)',
          filter: 'blur(60px)',
          animation: 'float-slow 12s ease-in-out infinite',
        }} />

        {/* Star particles */}
        {Array.from({ length: 80 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: Math.random() > 0.7 ? '2px' : '1px',
              height: Math.random() > 0.7 ? '2px' : '1px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-sbi-navy)',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: 0.2 + Math.random() * 0.4,
              animation: `particle-float ${6 + Math.random() * 8}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 6}s`,
            }}
          />
        ))}
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '48px',
          alignItems: 'center',
        }} className="hero-grid">
          {/* Left: Text */}
          <div ref={textRef} style={{ maxWidth: '700px' }}>
            <div className="hero-badge" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              borderRadius: '8px', /* Aether control radius */
              border: '1px solid rgba(0, 48, 135, 0.1)',
              background: 'var(--color-bg-surface)',
              marginBottom: '24px',
              opacity: 0,
            }}>
              <Sparkles size={14} color="var(--color-sbi-cyan)" />
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--color-sbi-navy)',
                letterSpacing: '0.05em',
              }}>
                Agentic AI × Digital Adoption
              </span>
            </div>

            {/* Title */}
            <h1 style={{ marginBottom: '12px' }}>
              {['INDIA\'S FIRST', 'AUTONOMOUS', 'FINANCIAL', 'COMPANION'].map((word, i) => (
                <span
                  key={i}
                  className="hero-title"
                  style={{
                    display: 'block',
                    opacity: 0,
                    fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                    fontWeight: 600,
                    letterSpacing: '-0.02em',
                    color: 'var(--color-sbi-navy)',
                    lineHeight: 1.05,
                  }}
                >
                  <span>{word}</span>
                </span>
              ))}
            </h1>

            {/* Animated word cycle */}
            <div style={{ height: '40px', marginBottom: '20px', overflow: 'hidden' }}>
              <div ref={wordRef} style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
                fontWeight: 500,
                color: 'var(--color-text-secondary)',
              }}>
                {cycleWords[wordIndex]}
              </div>
            </div>

            {/* Description */}
            <p className="hero-desc" style={{
              color: 'var(--color-text-secondary)',
              fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
              lineHeight: 1.7,
              maxWidth: '540px',
              marginBottom: '32px',
              opacity: 0,
            }}>
              AI-powered companion agents that guide every SBI customer
              through their digital banking journey — proactively, intelligently,
              and in their own language.
            </p>

            {/* CTA Buttons */}
            <div className="hero-buttons" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', opacity: 0 }}>
              <Link to="/demo" className="btn-primary" style={{ fontSize: '1rem', padding: '16px 32px' }}>
                Experience the Demo
                <ArrowRight size={18} />
              </Link>
              <button className="btn-ghost" style={{ fontSize: '1rem', padding: '16px 32px' }}>
                <Play size={16} />
                Watch How It Works
              </button>
            </div>
          </div>

          {/* Right: Digital Twin Orb */}
          <div className="hero-orb" style={{ display: 'flex', justifyContent: 'center', opacity: 0 }}>
            <DigitalTwinOrb size={Math.min(420, typeof window !== 'undefined' ? window.innerWidth * 0.5 : 420)} />
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}

