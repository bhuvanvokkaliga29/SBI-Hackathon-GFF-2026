import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { X } from 'lucide-react'
import AgentCard from '../components/AgentCard'
import { agents } from '../data/constants'

function AgentModal({ agent, onClose }) {
  const modalRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(modalRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.3, ease: 'power3.out' }
    )
  }, [])

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(0,0,0,0.8)',
        backdropFilter: 'blur(8px)',
        padding: '24px',
      }}
      onClick={onClose}
    >
      <div
        ref={modalRef}
        onClick={e => e.stopPropagation()}
        className="glass-strong"
        style={{
          maxWidth: '600px',
          width: '100%',
          maxHeight: '85vh',
          overflow: 'auto',
          padding: '40px',
          borderTop: `4px solid ${agent.color}`,
          position: 'relative',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'none',
            border: 'none',
            color: '#94A3B8',
            cursor: 'pointer',
          }}
        >
          <X size={20} />
        </button>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '24px',
        }}>
          <div style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: `${agent.color}15`,
            border: `2px solid ${agent.color}40`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.2rem',
          }}>
            {agent.icon}
          </div>
          <div>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.15em',
              color: agent.color,
              textTransform: 'uppercase',
            }}>
              {agent.codename}
            </span>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.5rem',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
            }}>
              {agent.name}
            </h3>
          </div>
        </div>

        <p style={{
          color: 'var(--color-text-primary)',
          fontSize: '1rem',
          fontWeight: 500,
          marginBottom: '20px',
          fontStyle: 'italic',
        }}>
          "{agent.mission}"
        </p>

        <h4 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.9rem',
          fontWeight: 600,
          color: 'var(--color-text-primary)',
          marginBottom: '12px',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
        }}>
          Capabilities
        </h4>
        <ul style={{ listStyle: 'none', marginBottom: '20px' }}>
          {agent.capabilities.map((cap, i) => (
            <li key={i} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 0',
              borderBottom: '1px solid rgba(255,255,255,0.04)',
              fontSize: '0.9rem',
              color: 'var(--color-text-secondary)',
            }}>
              <span style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: agent.color,
                flexShrink: 0,
              }} />
              {cap}
            </li>
          ))}
        </ul>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '16px',
        }}>
          <div style={{
            padding: '16px',
            borderRadius: '12px',
            background: 'rgba(0,48,135,0.05)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              color: 'var(--color-text-secondary)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}>
              AI Model
            </span>
            <p style={{ color: 'var(--color-text-primary)', fontSize: '0.85rem', marginTop: '4px', fontWeight: 500 }}>
              {agent.aiModel}
            </p>
          </div>
          <div style={{
            padding: '16px',
            borderRadius: '12px',
            background: `${agent.color}08`,
            border: `1px solid ${agent.color}20`,
          }}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              color: 'var(--color-text-secondary)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}>
              Impact
            </span>
            <p style={{ color: agent.color, fontSize: '0.85rem', marginTop: '4px', fontWeight: 600 }}>
              {agent.impact}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AgentsEcosystem() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])
  const [selectedAgent, setSelectedAgent] = useState(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.agent-card-wrapper', {
        y: 60,
        opacity: 0,
        stagger: 0.1,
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
      id="agents"
      ref={sectionRef}
      className="section"
      style={{ background: 'var(--color-bg-deep)' }}
    >
      <div className="container">
        <div className="section-eyebrow" style={{ textAlign: 'center' }}>
          THE AGENTIC AI ECOSYSTEM
        </div>
        <h2 style={{ textAlign: 'center', color: 'var(--color-text-primary)', marginBottom: '8px' }}>
          8 Intelligent Agents.
        </h2>
        <h2 style={{
          textAlign: 'center',
          marginBottom: '16px',
        }}>
          <span className="gradient-text-teal">One Unified Mission.</span>
        </h2>
        <p style={{
          textAlign: 'center',
          color: 'var(--color-text-secondary)',
          maxWidth: '560px',
          margin: '0 auto 56px',
          fontSize: '1rem',
          lineHeight: 1.6,
        }}>
          Each agent is an autonomous AI specialist. Together, they form a comprehensive
          financial companion network that proactively serves every SBI customer.
        </p>

        {/* Agent Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '24px',
        }}>
          {agents.map((agent) => (
            <div key={agent.id} className="agent-card-wrapper">
              <AgentCard
                agent={agent}
                onClick={setSelectedAgent}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedAgent && (
        <AgentModal
          agent={selectedAgent}
          onClose={() => setSelectedAgent(null)}
        />
      )}
    </section>
  )
}

