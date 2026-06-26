import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

export default function PageLoader({ onComplete }) {
  const loaderRef = useRef(null)
  const logoRef = useRef(null)
  const taglineRef = useRef(null)
  const barRef = useRef(null)
  const [show, setShow] = useState(true)

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setShow(false)
        onComplete?.()
      }
    })

    tl.fromTo(logoRef.current, 
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.5, delay: 0.2, ease: 'power3.out' }
    )
    .fromTo(taglineRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }
    )
    .to(barRef.current,
      { width: '100%', duration: 0.6, ease: 'power2.inOut' }
    )
    .to(loaderRef.current,
      { opacity: 0, duration: 0.4, ease: 'power2.in' },
      '+=0.1'
    )
  }, [])

  if (!show) return null

  return (
    <div ref={loaderRef} className="loader-screen">
      <div ref={logoRef} style={{ opacity: 0, textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '8px' }}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="22" stroke="var(--color-sbi-navy)" strokeWidth="2" opacity="0.3" />
            <circle cx="24" cy="24" r="16" stroke="var(--color-sbi-navy)" strokeWidth="1.5" opacity="0.5" />
            <circle cx="24" cy="24" r="8" fill="var(--color-sbi-navy)" opacity="0.8" />
            <circle cx="24" cy="24" r="4" fill="var(--color-sbi-navy)" />
          </svg>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>
            <span style={{ color: 'var(--color-text-primary)', fontWeight: 700 }}>SBI</span>{' '}
            <span style={{ color: 'var(--color-text-primary)', fontWeight: 700 }}>JanMitra</span>{' '}
            <span style={{ color: 'var(--color-text-primary)', fontWeight: 700 }}>AI</span>
          </div>
        </div>
      </div>
      <div ref={taglineRef} style={{ opacity: 0, fontFamily: 'var(--font-body)', color: '#94A3B8', fontSize: '0.9rem', letterSpacing: '0.05em', marginTop: '8px' }}>
        An AI teammate for every Indian
      </div>
      <div className="loader-bar" style={{ marginTop: '32px' }}>
        <div ref={barRef} className="loader-bar-fill" style={{ width: 0 }} />
      </div>
    </div>
  )
}

