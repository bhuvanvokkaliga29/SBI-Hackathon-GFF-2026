import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import StatCounter from '../components/StatCounter'

const indiaStates = [
  { name: 'Mumbai', x: 25, y: 62, users: '4.2M' },
  { name: 'Delhi', x: 42, y: 28, users: '3.8M' },
  { name: 'Bangalore', x: 38, y: 78, users: '2.9M' },
  { name: 'Chennai', x: 48, y: 82, users: '2.1M' },
  { name: 'Kolkata', x: 65, y: 45, users: '1.8M' },
  { name: 'Hyderabad', x: 42, y: 68, users: '1.6M' },
  { name: 'Pune', x: 30, y: 65, users: '1.4M' },
  { name: 'Ahmedabad', x: 24, y: 48, users: '1.2M' },
  { name: 'Jaipur', x: 32, y: 36, users: '0.9M' },
  { name: 'Lucknow', x: 50, y: 35, users: '0.8M' },
  { name: 'Patna', x: 58, y: 38, users: '0.6M' },
  { name: 'Bhopal', x: 40, y: 48, users: '0.5M' },
  { name: 'Guwahati', x: 78, y: 35, users: '0.3M' },
  { name: 'Kochi', x: 33, y: 88, users: '0.4M' },
]

export default function ImpactStats() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.impact-map', {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.impact-map', start: 'top 75%' }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="section"
      style={{
        background: 'linear-gradient(180deg, var(--color-bg-deep) 0%, #071025 100%)',
      }}
    >
      <div className="container">
        <div className="section-eyebrow" style={{ textAlign: 'center' }}>
          PROJECTED IMPACT
        </div>
        <h2 style={{ textAlign: 'center', color: 'var(--color-text-primary)', marginBottom: '56px' }}>
          Numbers That <span className="gradient-text-teal">Matter</span>
        </h2>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '40px',
          marginBottom: '80px',
        }}>
          <StatCounter value={500} suffix="M+" label="Target users across India" color="#FFFFFF" />
          <StatCounter value={2400} prefix="₹" label="Avg annual benefit per user" color="#FFFFFF" />
          <StatCounter value={89} suffix="%" label="Fraud prevention rate" color="#EF4444" />
          <StatCounter value={67} suffix="%" label="Drop-off reduction" color="#A1A1AA" />
          <StatCounter value={22} label="Languages supported" color="#F59E0B" />
          <StatCounter value={4} suffix=".1×" label="Product discovery increase" color="#10B981" />
        </div>

        {/* India Map */}
        <div className="impact-map" style={{
          maxWidth: '600px',
          margin: '0 auto',
          position: 'relative',
          aspectRatio: '1',
        }}>
          {/* Map outline (simplified) */}
          <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', opacity: 0.08 }}>
            <path
              d="M40,5 L55,8 L62,15 L68,12 L75,18 L80,22 L82,30 L78,35 L82,40 L75,42 L70,48 L72,55 L68,60 L62,58 L58,65 L55,72 L50,78 L48,85 L42,90 L38,95 L35,90 L30,85 L28,78 L32,72 L28,65 L22,60 L18,55 L15,48 L18,42 L22,38 L20,30 L25,25 L30,20 L35,15 L38,10 Z"
              fill="none"
              stroke="var(--color-sbi-navy)"
              strokeWidth="0.5"
            />
          </svg>

          {/* City pulses */}
          {indiaStates.map((city, i) => (
            <div
              key={city.name}
              style={{
                position: 'absolute',
                left: `${city.x}%`,
                top: `${city.y}%`,
                transform: 'translate(-50%, -50%)',
                cursor: 'pointer',
              }}
              title={`${city.name}: ${city.users} JanMitra Users`}
            >
              {/* Pulse ring */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.3)',
                animation: `pulse-ring ${3 + Math.random() * 2}s ease-out infinite`,
                animationDelay: `${Math.random() * 3}s`,
              }} />
              {/* Dot */}
              <div style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                boxShadow: '0 0 8px rgba(255,255,255,0.6)',
                position: 'relative',
                zIndex: 1,
              }} />
            </div>
          ))}
        </div>

        <p style={{
          textAlign: 'center',
          color: 'var(--color-text-secondary)',
          fontSize: '0.85rem',
          marginTop: '24px',
          fontStyle: 'italic',
        }}>
          From Ladakh to Kanyakumari — real-time digital adoption spread
        </p>
      </div>
    </section>
  )
}

