import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import StatCounter from '../components/StatCounter'
import { AlertTriangle, TrendingDown, ShieldAlert } from 'lucide-react'

const problems = [
  {
    icon: <TrendingDown size={28} />,
    color: '#EF4444',
    title: 'Digital Abandonment',
    stat: '63% of users',
    description: 'abandon loan applications midway due to confusion, language barriers, and lack of guidance. Current systems are reactive — help only arrives after the customer gives up.',
  },
  {
    icon: <AlertTriangle size={28} />,
    color: '#F59E0B',
    title: 'Financial Illiteracy',
    stat: '78% of rural customers',
    description: 'do not understand interest rates, SIP calculations, or loan eligibility — missing life-changing opportunities. Banks explain products, not concepts.',
  },
  {
    icon: <ShieldAlert size={28} />,
    color: '#EF4444',
    title: 'Fraud Vulnerability',
    stat: '₹11,269 Cr',
    description: 'lost to digital banking fraud in FY2023. Senior citizens and first-time digital users are the most vulnerable. Prevention is better than detection.',
  },
]

export default function ProblemStatement() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current, {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="vision"
      ref={sectionRef}
      className="section"
      style={{
        background: 'linear-gradient(180deg, var(--color-bg-deep) 0%, #071025 100%)',
      }}
    >
      <div className="container">
        {/* Eyebrow */}
        <div className="section-eyebrow" style={{ textAlign: 'center' }}>THE CHALLENGE</div>

        <h2 style={{
          textAlign: 'center',
          color: 'var(--color-text-primary)',
          marginBottom: '12px',
        }}>
          The Digital Banking{' '}
          <span style={{ color: '#EF4444' }}>Gap</span>
        </h2>
        <p style={{
          textAlign: 'center',
          color: 'var(--color-text-secondary)',
          maxWidth: '600px',
          margin: '0 auto 56px',
          fontSize: '1rem',
          lineHeight: 1.6,
        }}>
          India has made massive progress in digital banking. But millions are still left behind.
          Current solutions are <strong style={{ color: 'var(--color-text-primary)' }}>reactive</strong> — users must ask for help.
          Banks only respond <strong style={{ color: 'var(--color-text-primary)' }}>after</strong> problems occur.
        </p>

        {/* Large stat counters */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '48px',
          marginBottom: '64px',
          padding: '40px 0',
        }}>
          <StatCounter value={500} suffix="M+" label="Indians with smartphones but low digital adoption" color="#FFFFFF" />
          <StatCounter value={47} suffix="%" label="Drop-off rate on digital banking journeys" color="#F59E0B" />
          <StatCounter value={2.3} suffix="L Cr" prefix="₹" label="Lost annually from abandoned banking journeys" color="#EF4444" />
        </div>

        {/* Problem Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
        }}>
          {problems.map((problem, i) => (
            <div
              key={i}
              ref={el => cardsRef.current[i] = el}
              className="glass"
              style={{
                padding: '32px 28px',
                borderTop: `3px solid ${problem.color}`,
                transition: 'transform 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = `0 8px 40px ${problem.color}15`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '12px',
                background: `${problem.color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
                color: problem.color,
              }}>
                {problem.icon}
              </div>

              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                marginBottom: '4px',
              }}>
                {problem.title}
              </h3>

              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: problem.color,
                fontWeight: 600,
              }}>
                {problem.stat}
              </span>

              <p style={{
                color: 'var(--color-text-secondary)',
                fontSize: '0.85rem',
                lineHeight: 1.6,
                marginTop: '12px',
              }}>
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

