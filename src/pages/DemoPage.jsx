import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { demoScenarios, agents } from '../data/constants'
import { ArrowLeft, Eye, Brain, Zap, MessageSquare, RefreshCw, CheckCircle, ChevronDown } from 'lucide-react'

const pipelineNodes = [
  { icon: <Eye size={18} />, label: 'Customer Activity', color: '#94A3B8' },
  { icon: '👤', label: 'Digital Twin Update', color: 'var(--color-text-primary)', isEmoji: true },
  { icon: <Brain size={18} />, label: 'Orchestrator Analysis', color: '#6366F1' },
  { icon: <Zap size={18} />, label: 'Agent Selection', color: '#F59E0B' },
  { icon: <MessageSquare size={18} />, label: 'Intervention', color: 'var(--color-text-secondary)' },
  { icon: <CheckCircle size={18} />, label: 'Outcome', color: '#10B981' },
]

export default function DemoPage() {
  const [selectedId, setSelectedId] = useState(null)
  const [activeNode, setActiveNode] = useState(-1)
  const [animating, setAnimating] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const interventionRef = useRef(null)

  const selected = demoScenarios.find(s => s.id === selectedId)

  const runDemo = (id) => {
    if (animating) return
    setSelectedId(id)
    setActiveNode(-1)
    setShowResult(false)
    setAnimating(true)

    let node = 0
    const interval = setInterval(() => {
      setActiveNode(node)
      node++
      if (node >= 6) {
        clearInterval(interval)
        setTimeout(() => {
          setShowResult(true)
          setAnimating(false)
          if (interventionRef.current) {
            gsap.fromTo(interventionRef.current,
              { opacity: 0, y: 20, scale: 0.95 },
              { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }
            )
          }
        }, 500)
      }
    }, 800)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg-deep)' }}>
      {/* Top Bar */}
      <div style={{
        padding: '16px clamp(16px, 4vw, 64px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(5,10,26,0.9)',
        backdropFilter: 'blur(16px)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: '#94A3B8', fontSize: '0.85rem' }}>
          <ArrowLeft size={18} />
          Back to Home
        </Link>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700 }}>
          <span style={{ color: 'var(--color-text-primary)' }}>SBI</span>{' '}
          <span style={{ color: 'var(--color-text-primary)' }}>JanMitra</span>{' '}
          <span style={{ color: 'var(--color-text-primary)' }}>AI</span>
          <span style={{ color: '#94A3B8', fontWeight: 400, fontSize: '0.85rem' }}> — Agent Demo</span>
        </span>
        <Link to="/dashboard" style={{ color: 'var(--color-text-primary)', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 500 }}>
          View Dashboard →
        </Link>
      </div>

      <div style={{ padding: 'clamp(24px, 4vw, 48px)', maxWidth: '1400px', margin: '0 auto' }}>
        <div className="section-eyebrow" style={{ marginBottom: '8px' }}>INTERACTIVE DEMO</div>
        <h2 style={{ color: 'var(--color-text-primary)', marginBottom: '8px', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}>
          Watch AI Agents <span className="gradient-text-teal">In Action</span>
        </h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '40px', maxWidth: '600px', fontSize: '0.95rem' }}>
          Select a real-world scenario. Watch how the Agentic AI pipeline activates the right agents at the right time.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '32px',
        }} className="demo-grid">
          {/* Left: Scenario Selector */}
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1rem',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: '16px',
            }}>
              Select a Scenario
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '500px', overflowY: 'auto', paddingRight: '8px' }}>
              {demoScenarios.map((scenario) => (
                <button
                  key={scenario.id}
                  onClick={() => runDemo(scenario.id)}
                  disabled={animating}
                  style={{
                    padding: '16px',
                    borderRadius: '12px',
                    background: selectedId === scenario.id ? 'rgba(255,255,255,0.08)' : 'rgba(13,27,62,0.6)',
                    border: selectedId === scenario.id ? '1px solid rgba(255,255,255,0.3)' : '1px solid rgba(255,255,255,0.06)',
                    color: 'var(--color-text-primary)',
                    cursor: animating ? 'wait' : 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{scenario.title}</span>
                    <span style={{
                      fontSize: '0.6rem',
                      padding: '3px 8px',
                      borderRadius: '100px',
                      background: 'rgba(0,48,135,0.1)',
                      color: 'var(--color-text-primary)',
                      fontFamily: 'var(--font-mono)',
                      flexShrink: 0,
                      marginLeft: '8px',
                    }}>
                      {scenario.category}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: '#94A3B8', margin: 0 }}>
                    {scenario.persona}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Center + Right: Pipeline + Result */}
          <div>
            {/* Pipeline Visualization */}
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1rem',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: '20px',
            }}>
              AI Pipeline
            </h3>

            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              justifyContent: 'center',
              marginBottom: '32px',
            }}>
              {pipelineNodes.map((node, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    padding: '12px 16px',
                    borderRadius: '12px',
                    background: activeNode >= i ? `${node.color}15` : 'rgba(0,48,135,0.05)',
                    border: `1px solid ${activeNode >= i ? node.color + '40' : 'rgba(255,255,255,0.06)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.4s ease',
                    boxShadow: activeNode === i ? `0 0 20px ${node.color}20` : 'none',
                    transform: activeNode === i ? 'scale(1.05)' : 'scale(1)',
                  }}>
                    <span style={{ color: activeNode >= i ? node.color : '#64748B', transition: 'color 0.4s' }}>
                      {node.isEmoji ? <span style={{ fontSize: '1.1rem' }}>{node.icon}</span> : node.icon}
                    </span>
                    <span style={{
                      fontSize: '0.7rem',
                      fontFamily: 'var(--font-mono)',
                      color: activeNode >= i ? node.color : '#64748B',
                      fontWeight: 500,
                      transition: 'color 0.4s',
                    }}>
                      {node.label}
                    </span>
                  </div>
                  {i < pipelineNodes.length - 1 && (
                    <div style={{
                      width: '20px',
                      height: '2px',
                      background: activeNode > i ? `linear-gradient(90deg, ${pipelineNodes[i].color}, ${pipelineNodes[i+1].color})` : 'rgba(0,48,135,0.1)',
                      transition: 'all 0.4s',
                    }} />
                  )}
                </div>
              ))}
            </div>

            {/* Active Agents */}
            {selected && activeNode >= 3 && (
              <div style={{
                padding: '16px',
                borderRadius: '12px',
                background: 'rgba(0,48,135,0.08)',
                border: '1px solid rgba(255,255,255,0.15)',
                marginBottom: '24px',
                textAlign: 'center',
              }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--color-text-primary)', letterSpacing: '0.1em' }}>
                  AGENTS ACTIVATED
                </span>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '10px', flexWrap: 'wrap' }}>
                  {selected.agentsActivated.map((codename, i) => {
                    const agent = agents.find(a => a.codename === codename)
                    return agent ? (
                      <div key={i} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 16px',
                        borderRadius: '100px',
                        background: `${agent.color}15`,
                        border: `1px solid ${agent.color}30`,
                        animation: 'fadeInUp 0.4s ease-out both',
                        animationDelay: `${i * 0.15}s`,
                      }}>
                        <span>{agent.icon}</span>
                        <span style={{ fontSize: '0.8rem', color: agent.color, fontWeight: 600 }}>{agent.name}</span>
                      </div>
                    ) : null
                  })}
                </div>
              </div>
            )}

            {/* Intervention Message */}
            {selected && showResult && (
              <div ref={interventionRef} style={{ opacity: 0 }}>
                {/* Trigger */}
                <div style={{
                  padding: '16px 20px',
                  borderRadius: '12px',
                  background: 'rgba(0,48,135,0.05)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  marginBottom: '12px',
                }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#F59E0B', letterSpacing: '0.1em' }}>
                    TRIGGER
                  </span>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-primary)', marginTop: '4px' }}>{selected.trigger}</p>
                </div>

                {/* Intervention Card */}
                <div style={{
                  padding: '24px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.08), rgba(161,161,170,0.05))',
                  border: '1px solid rgba(255,255,255,0.2)',
                  marginBottom: '12px',
                }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--color-text-primary)', letterSpacing: '0.1em' }}>
                    CUSTOMER RECEIVES
                  </span>
                  <p style={{
                    fontSize: '1rem',
                    color: 'var(--color-text-primary)',
                    marginTop: '8px',
                    lineHeight: 1.6,
                    fontWeight: 500,
                  }}>
                    {selected.intervention}
                  </p>
                </div>

                {/* Outcome */}
                <div style={{
                  padding: '16px 20px',
                  borderRadius: '12px',
                  background: 'rgba(16,185,129,0.08)',
                  border: '1px solid rgba(16,185,129,0.2)',
                }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#10B981', letterSpacing: '0.1em' }}>
                    OUTCOME
                  </span>
                  <p style={{ fontSize: '0.85rem', color: '#10B981', marginTop: '4px', fontWeight: 500 }}>{selected.outcome}</p>
                </div>
              </div>
            )}

            {/* Empty State */}
            {!selected && (
              <div style={{
                textAlign: 'center',
                padding: '60px 20px',
                color: '#64748B',
              }}>
                <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>🎯</span>
                <p style={{ fontSize: '1rem', marginBottom: '8px' }}>Select a scenario to begin</p>
                <p style={{ fontSize: '0.8rem' }}>Watch the AI pipeline activate in real-time</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .demo-grid { grid-template-columns: 380px 1fr !important; }
        }
      `}</style>
    </div>
  )
}

