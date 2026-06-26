import { useEffect, useRef } from 'react'
import { agents } from '../data/constants'

export default function DigitalTwinOrb({ size = 320, animate = true }) {
  const svgRef = useRef(null)
  const orbitRadius = size * 0.38

  return (
    <div style={{ position: 'relative', width: size, height: size, margin: '0 auto' }}>
      {/* Glow Background */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: size * 0.5,
        height: size * 0.5,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(161,161,170,0.1) 50%, transparent 70%)',
        filter: 'blur(20px)',
        animation: animate ? 'glow 4s ease-in-out infinite' : 'none',
      }} />

      <svg
        ref={svgRef}
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        {/* Pulse rings */}
        {[0.6, 0.75, 0.9].map((scale, i) => (
          <circle
            key={`ring-${i}`}
            cx={size / 2}
            cy={size / 2}
            r={size * scale * 0.4}
            fill="none"
            stroke="var(--color-sbi-navy)"
            strokeWidth="0.5"
            opacity="0.15"
            style={{
              animation: animate ? `pulse-ring ${3 + i}s ease-out infinite` : 'none',
              animationDelay: `${i * 0.8}s`,
              transformOrigin: 'center',
            }}
          />
        ))}

        {/* Concentric rings */}
        {[0.3, 0.45, 0.6].map((r, i) => (
          <circle
            key={`orbit-ring-${i}`}
            cx={size / 2}
            cy={size / 2}
            r={size * r}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
        ))}

        {/* Dashed connecting lines from center to each agent */}
        {agents.map((agent, i) => {
          const angle = (i * 45) * (Math.PI / 180)
          const x2 = size / 2 + orbitRadius * Math.cos(angle)
          const y2 = size / 2 + orbitRadius * Math.sin(angle)
          return (
            <line
              key={`line-${i}`}
              x1={size / 2}
              y1={size / 2}
              x2={x2}
              y2={y2}
              stroke={agent.color}
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.3"
              style={{
                animation: animate ? 'dash-flow 2s linear infinite' : 'none',
                animationDelay: `${i * 0.2}s`,
              }}
            />
          )
        })}

        {/* Center silhouette */}
        <circle cx={size / 2} cy={size / 2} r={20} fill="var(--color-sbi-navy)" opacity="0.15" />
        <circle cx={size / 2} cy={size / 2} r={12} fill="var(--color-sbi-navy)" opacity="0.3" />
        <circle cx={size / 2} cy={size / 2} r={6} fill="var(--color-sbi-navy)" opacity="0.8" />
        <circle cx={size / 2} cy={size / 2} r={3} fill="var(--color-sbi-navy)" />

        {/* Human silhouette hint */}
        <g transform={`translate(${size / 2}, ${size / 2 - 8})`} opacity="0.6">
          <circle cx="0" cy="-10" r="5" fill="var(--color-sbi-navy)" opacity="0.5" />
          <ellipse cx="0" cy="4" rx="7" ry="10" fill="var(--color-sbi-navy)" opacity="0.3" />
        </g>
      </svg>

      {/* Orbiting agent dots */}
      {agents.map((agent, i) => {
        const angle = i * 45
        return (
          <div
            key={agent.id}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '0',
              height: '0',
              animation: animate ? `orbit ${20 + i * 2}s linear infinite` : 'none',
              animationDelay: `${i * -2.5}s`,
              '--orbit-radius': `${orbitRadius}px`,
            }}
          >
            <div
              style={{
                position: 'absolute',
                transform: 'translate(-50%, -50%)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: `${agent.color}20`,
                border: `2px solid ${agent.color}50`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem',
                backdropFilter: 'blur(4px)',
                transition: 'all 0.3s',
                cursor: 'pointer',
              }}
              title={agent.name}
            >
              {agent.icon}
            </div>
          </div>
        )
      })}

      {/* Data particles */}
      {animate && Array.from({ length: 12 }).map((_, i) => (
        <div
          key={`particle-${i}`}
          style={{
            position: 'absolute',
            width: '3px',
            height: '3px',
            borderRadius: '50%',
            backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#A1A1AA',
            top: `${20 + Math.random() * 60}%`,
            left: `${20 + Math.random() * 60}%`,
            opacity: 0.6,
            animation: `particle-float ${4 + Math.random() * 4}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 4}s`,
          }}
        />
      ))}
    </div>
  )
}

