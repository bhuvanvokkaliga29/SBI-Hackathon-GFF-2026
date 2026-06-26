import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const steps = [
  {
    title: 'Every customer is unique.',
    description: 'Different literacy levels. Different languages. Different goals. Different fears.',
    visual: 'single',
  },
  {
    title: 'Traditional banking treats everyone the same.',
    description: 'Same interface. Same language. Same complexity. Same abandonment.',
    visual: 'grid',
  },
  {
    title: 'JanMitra AI creates a Financial Digital Twin.',
    description: 'A living AI model that understands YOUR specific context.',
    visual: 'twin',
    labels: ['Literacy Level', 'Risk Appetite', 'Life Stage', 'Financial Goals', 'Digital Confidence', 'Language'],
  },
  {
    title: 'Your Twin learns, evolves, and acts for you.',
    description: 'It continuously adapts. Every interaction makes it smarter.',
    visual: 'agents',
  },
  {
    title: 'Banking that knows you before you ask.',
    description: 'Proactive. Intelligent. Personal. In your language. Always.',
    visual: 'final',
  },
]

function StepVisual({ step, active }) {
  const baseStyle = {
    transition: 'all 0.6s ease',
    opacity: active ? 1 : 0,
    transform: active ? 'scale(1)' : 'scale(0.9)',
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }

  if (step.visual === 'single') {
    return (
      <div style={baseStyle}>
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'rgba(148, 163, 184, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2rem',
        }}>
          👤
        </div>
      </div>
    )
  }

  if (step.visual === 'grid') {
    return (
      <div style={baseStyle}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '12px',
        }}>
          {Array.from({ length: 15 }).map((_, i) => (
            <div key={i} style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'rgba(148, 163, 184, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.8rem',
              opacity: 0.4,
            }}>
              👤
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (step.visual === 'twin') {
    return (
      <div style={baseStyle}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(161,161,170,0.15) 60%, transparent 80%)',
            margin: '0 auto 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.5rem',
            animation: 'glow 3s ease-in-out infinite',
            boxShadow: '0 0 40px rgba(255,255,255,0.3)',
          }}>
            👤
          </div>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            justifyContent: 'center',
            maxWidth: '360px',
          }}>
            {step.labels.map((label, i) => (
              <span key={i} style={{
                padding: '6px 14px',
                borderRadius: '100px',
                border: '1px solid rgba(255,255,255,0.3)',
                background: 'rgba(255,255,255,0.08)',
                color: 'var(--color-text-primary)',
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono)',
                animation: `fadeInUp 0.5s ease-out ${i * 0.1}s both`,
              }}>
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (step.visual === 'agents') {
    const agentEmojis = ['🧭', '📚', '🛡️', '💡', '🌱', '🤝', '❤️', '⚡']
    const agentColors = ['#FFFFFF', '#A1A1AA', '#EF4444', '#F59E0B', '#10B981', '#FFFFFF', '#EC4899', '#6366F1']
    return (
      <div style={baseStyle}>
        <div style={{ position: 'relative', width: '250px', height: '250px' }}>
          {/* Center */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '70px',
            height: '70px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.4), transparent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.8rem',
            animation: 'glow 3s ease-in-out infinite',
          }}>
            👤
          </div>
          {/* Orbiting agents */}
          {agentEmojis.map((emoji, i) => {
            const angle = (i * 45) * (Math.PI / 180)
            const x = 125 + 95 * Math.cos(angle)
            const y = 125 + 95 * Math.sin(angle)
            return (
              <div key={i} style={{
                position: 'absolute',
                left: `${x - 18}px`,
                top: `${y - 18}px`,
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: `${agentColors[i]}20`,
                border: `2px solid ${agentColors[i]}50`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem',
                animation: `float ${3 + i * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.2}s`,
              }}>
                {emoji}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  // final
  return (
    <div style={baseStyle}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(161,161,170,0.2) 50%, rgba(244,196,0,0.1) 80%, transparent 100%)',
          margin: '0 auto 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '3rem',
          animation: 'glow 2s ease-in-out infinite',
          boxShadow: '0 0 60px rgba(255,255,255,0.4), 0 0 120px rgba(161,161,170,0.2)',
        }}>
          ✨
        </div>
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.1rem',
          color: 'var(--color-text-primary)',
          fontWeight: 600,
        }}>
          Financial Digital Twin — Active
        </p>
      </div>
    </div>
  )
}

export default function DigitalTwinExplainer() {
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=300%',
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          const step = Math.min(4, Math.floor(self.progress * 5))
          setActiveStep(step)
        },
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
        position: 'relative',
        background: 'var(--color-bg-deep)',
      }}
    >
      {/* Watermark text */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        textAlign: 'center',
        zIndex: 0,
      }}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(3rem, 10vw, 8rem)',
          fontWeight: 700,
          color: 'transparent',
          WebkitTextStroke: '1px rgba(255,255,255,0.04)',
          lineHeight: 1,
        }}>
          FINANCIAL
        </div>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2rem, 7vw, 6rem)',
          fontWeight: 700,
          color: 'rgba(0,48,135,0.05)',
          lineHeight: 1,
        }}>
          DIGITAL TWIN
        </div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '48px',
          alignItems: 'center',
          maxWidth: '1100px',
          margin: '0 auto',
        }} className="twin-grid">
          {/* Left: Text */}
          <div style={{ textAlign: 'center' }}>
            <div className="section-eyebrow">THE INNOVATION</div>

            {/* Step indicator */}
            <div style={{
              display: 'flex',
              gap: '8px',
              justifyContent: 'center',
              marginBottom: '24px',
            }}>
              {steps.map((_, i) => (
                <div key={i} style={{
                  width: i === activeStep ? '32px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  background: i === activeStep ? '#FFFFFF' : 'rgba(255,255,255,0.15)',
                  transition: 'all 0.4s ease',
                }} />
              ))}
            </div>

            <h2 style={{
              color: 'var(--color-text-primary)',
              marginBottom: '16px',
              transition: 'opacity 0.4s',
              minHeight: 'clamp(60px, 8vw, 100px)',
            }}>
              {steps[activeStep].title}
            </h2>

            <p style={{
              color: 'var(--color-text-secondary)',
              fontSize: '1.05rem',
              lineHeight: 1.6,
              maxWidth: '500px',
              margin: '0 auto 40px',
              transition: 'opacity 0.4s',
            }}>
              {steps[activeStep].description}
            </p>

            {/* Visual Area */}
            <div style={{
              position: 'relative',
              width: '100%',
              maxWidth: '400px',
              height: '300px',
              margin: '0 auto',
            }}>
              {steps.map((step, i) => (
                <StepVisual key={i} step={step} active={i === activeStep} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

