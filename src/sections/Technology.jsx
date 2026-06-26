import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { techStack } from '../data/constants'
import { Check } from 'lucide-react'

export default function Technology() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tech-card', {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="technology"
      ref={sectionRef}
      className="section"
      style={{ background: 'var(--color-bg-deep)' }}
    >
      <div className="container">
        <div className="section-eyebrow" style={{ textAlign: 'center' }}>
          TECHNOLOGY STACK
        </div>
        <h2 style={{ textAlign: 'center', color: 'var(--color-text-primary)', marginBottom: '8px' }}>
          Powered by
        </h2>
        <h2 style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="gradient-text-teal">Advanced AI Infrastructure</span>
        </h2>

        {/* Tech Cards - Horizontal scroll on mobile, grid on desktop */}
        <div style={{
          display: 'flex',
          gap: '20px',
          overflowX: 'auto',
          paddingBottom: '16px',
          scrollSnapType: 'x mandatory',
        }}>
          {techStack.map((stack, i) => (
            <div
              key={i}
              className="tech-card glass"
              style={{
                minWidth: '260px',
                flex: '1',
                padding: '28px 24px',
                borderTop: `3px solid ${stack.color}`,
                scrollSnapAlign: 'start',
                transition: 'transform 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = `0 8px 40px ${stack.color}15`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <h4 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1rem',
                fontWeight: 600,
                color: stack.color,
                marginBottom: '20px',
              }}>
                {stack.category}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {stack.items.map((item, j) => (
                  <li key={j} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    fontSize: '0.8rem',
                    color: 'var(--color-text-secondary)',
                    lineHeight: 1.4,
                  }}>
                    <Check size={14} style={{ color: stack.color, flexShrink: 0, marginTop: '2px' }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

