import { useRef } from 'react'
import { gsap } from 'gsap'
import { Check } from 'lucide-react'

export default function AgentCard({ agent, onClick }) {
  const cardRef = useRef(null)

  const handleMouseEnter = () => {
    gsap.to(cardRef.current, {
      y: -8,
      duration: 0.3,
      ease: 'power2.out',
    })
  }

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      duration: 0.3,
      ease: 'power2.out',
    })
  }

  return (
    <div
      ref={cardRef}
      className="shimmer-card"
      onClick={() => onClick?.(agent)}
      role="button"
      tabIndex={0}
      aria-label={`${agent.name} - ${agent.mission}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={e => e.key === 'Enter' && onClick?.(agent)}
      style={{
        background: 'rgba(13, 27, 62, 0.7)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderTop: `3px solid ${agent.color}`,
        borderRadius: '16px',
        padding: '28px 24px',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        animation: 'float 6s ease-in-out infinite',
        animationDelay: `${agent.id * 0.3}s`,
        transition: 'border-color 0.3s, box-shadow 0.3s',
        minHeight: '380px',
        display: 'flex',
        flexDirection: 'column',
      }}
      onMouseOver={e => {
        e.currentTarget.style.borderColor = agent.color
        e.currentTarget.style.boxShadow = `0 8px 40px ${agent.color}25, 0 0 60px ${agent.color}10`
      }}
      onMouseOut={e => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
        e.currentTarget.style.borderTopColor = agent.color
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Icon */}
      <div style={{
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        background: `${agent.color}15`,
        border: `2px solid ${agent.color}30`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '2rem',
        marginBottom: '16px',
      }}>
        {agent.icon}
      </div>

      {/* Codename */}
      <span style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.7rem',
        letterSpacing: '0.15em',
        color: agent.color,
        opacity: 0.8,
        textTransform: 'uppercase',
        marginBottom: '4px',
      }}>
        {agent.codename}
      </span>

      {/* Name */}
      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.15rem',
        fontWeight: 700,
        color: 'var(--color-text-primary)',
        marginBottom: '8px',
        lineHeight: 1.3,
      }}>
        {agent.name}
      </h3>

      {/* Mission */}
      <p style={{
        color: 'var(--color-text-secondary)',
        fontSize: '0.85rem',
        lineHeight: 1.5,
        marginBottom: '16px',
      }}>
        {agent.mission}
      </p>

      {/* Capabilities */}
      <ul style={{
        listStyle: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        flex: 1,
      }}>
        {agent.capabilities.slice(0, 4).map((cap, i) => (
          <li key={i} style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '8px',
            fontSize: '0.8rem',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.4,
          }}>
            <Check size={14} style={{ color: agent.color, flexShrink: 0, marginTop: '2px' }} />
            {cap}
          </li>
        ))}
      </ul>

      {/* Bottom: AI Model + Status */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '16px',
        paddingTop: '16px',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.65rem',
          color: 'var(--color-text-secondary)',
          opacity: 0.7,
        }}>
          {agent.impact}
        </span>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '0.7rem',
          color: '#10B981',
          fontFamily: 'var(--font-mono)',
        }}>
          <span style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: '#10B981',
            animation: 'pulse-dot 2s infinite',
          }} />
          ACTIVE
        </div>
      </div>
    </div>
  )
}

