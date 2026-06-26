import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { agents } from '../data/constants'
import { Eye, Brain, Zap, MessageSquare, RefreshCw } from 'lucide-react'

const pipelineSteps = [
  { icon: <Eye size={24} />, title: 'OBSERVE', color: 'var(--color-text-primary)', desc: 'Customer uses YONO / UPI / Internet Banking. Digital Twin records every interaction.' },
  { icon: <Brain size={24} />, title: 'ANALYZE', color: 'var(--color-text-secondary)', desc: 'Orchestrator processes the Digital Twin state. Detects intent, confusion signals, risk indicators.' },
  { icon: <Zap size={24} />, title: 'DECIDE', color: 'var(--color-text-primary)', desc: 'AI determines which agent should act. Priority scoring across all 8 agents.' },
  { icon: <MessageSquare size={24} />, title: 'INTERVENE', color: '#F59E0B', desc: 'Right agent activates at the right moment. Contextual, non-intrusive, multilingual nudge.' },
  { icon: <RefreshCw size={24} />, title: 'LEARN', color: '#10B981', desc: 'Outcome recorded back to Digital Twin. System improves with every interaction.' },
]

const scenarios = [
  { label: 'Priya (22) abandons her first SIP setup', agents: ['PATHFINDER', 'GURU'] },
  { label: 'Ramesh (68) receives a suspicious call', agents: ['KAVACH'] },
  { label: 'Lakshmi (35) is eligible for PM Kisan', agents: ['PRAGATI', 'SAHYOG'] },
  { label: 'Arjun (28) just got his first job', agents: ['JEEVAN', 'SAMRIDHI'] },
]

export default function HowItWorks() {
  const sectionRef = useRef(null)
  const [activeStep, setActiveStep] = useState(-1)
  const [selectedScenario, setSelectedScenario] = useState(null)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pipeline-step', {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const runScenario = (idx) => {
    if (animating) return
    setSelectedScenario(idx)
    setAnimating(true)
    setActiveStep(-1)

    let step = 0
    const interval = setInterval(() => {
      setActiveStep(step)
      step++
      if (step >= 5) {
        clearInterval(interval)
        setTimeout(() => setAnimating(false), 1000)
      }
    }, 700)
  }

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{
        background: 'linear-gradient(180deg, #071025 0%, var(--color-bg-deep) 100%)',
      }}
    >
      <div className="container">
        <div className="section-eyebrow" style={{ textAlign: 'center' }}>
          THE AGENTIC AI PIPELINE
        </div>
        <h2 style={{ textAlign: 'center', color: 'var(--color-text-primary)', marginBottom: '8px' }}>
          How JanMitra AI
        </h2>
        <h2 style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span className="gradient-text-teal">Works in the Background</span>
        </h2>

        {/* Pipeline Steps */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '12px',
          marginBottom: '56px',
          position: 'relative',
        }}>
          {pipelineSteps.map((step, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                className="pipeline-step"
                style={{
                  padding: '24px 20px',
                  borderRadius: '16px',
                  background: activeStep >= i
                    ? `${step.color}15`
                    : 'rgba(13, 27, 62, 0.6)',
                  border: `1px solid ${activeStep >= i ? step.color + '40' : 'rgba(255,255,255,0.06)'}`,
                  textAlign: 'center',
                  width: '180px',
                  transition: 'all 0.4s ease',
                  boxShadow: activeStep === i ? `0 0 30px ${step.color}20` : 'none',
                }}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: activeStep >= i ? `${step.color}20` : 'rgba(0,48,135,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 12px',
                  color: activeStep >= i ? step.color : '#94A3B8',
                  transition: 'all 0.4s',
                }}>
                  {step.icon}
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  color: activeStep >= i ? step.color : '#94A3B8',
                  marginBottom: '8px',
                  transition: 'color 0.4s',
                }}>
                  {step.title}
                </div>
                <p style={{
                  fontSize: '0.72rem',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.4,
                }}>
                  {step.desc}
                </p>
              </div>
              {i < pipelineSteps.length - 1 && (
                <div style={{
                  width: '24px',
                  height: '2px',
                  background: activeStep > i
                    ? `linear-gradient(90deg, ${pipelineSteps[i].color}, ${pipelineSteps[i+1].color})`
                    : 'rgba(0,48,135,0.1)',
                  transition: 'all 0.4s',
                  flexShrink: 0,
                  display: 'none',
                }} className="pipeline-connector" />
              )}
            </div>
          ))}
        </div>

        {/* Scenario Selector */}
        <div className="glass" style={{ padding: '32px', maxWidth: '800px', margin: '0 auto' }}>
          <h4 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1rem',
            fontWeight: 600,
            color: 'var(--color-text-primary)',
            marginBottom: '16px',
            textAlign: 'center',
          }}>
            🎯 Try a Scenario — Watch Agents Activate
          </h4>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '12px',
          }}>
            {scenarios.map((scenario, i) => (
              <button
                key={i}
                onClick={() => runScenario(i)}
                disabled={animating}
                style={{
                  padding: '14px 16px',
                  borderRadius: '12px',
                  background: selectedScenario === i ? 'rgba(0,48,135,0.1)' : 'rgba(0,48,135,0.05)',
                  border: selectedScenario === i ? '1px solid rgba(255,255,255,0.3)' : '1px solid rgba(255,255,255,0.06)',
                  color: selectedScenario === i ? '#FFFFFF' : 'var(--color-text-secondary)',
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-body)',
                  cursor: animating ? 'wait' : 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s',
                }}
              >
                {scenario.label}
              </button>
            ))}
          </div>

          {/* Active Agents Display */}
          {selectedScenario !== null && activeStep >= 2 && (
            <div style={{
              marginTop: '20px',
              padding: '16px',
              borderRadius: '12px',
              background: 'rgba(0,48,135,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              textAlign: 'center',
            }}>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: 'var(--color-text-primary)',
                letterSpacing: '0.1em',
              }}>
                AGENTS ACTIVATED
              </span>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '12px', flexWrap: 'wrap' }}>
                {scenarios[selectedScenario].agents.map((codename, i) => {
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
                    }}>
                      <span>{agent.icon}</span>
                      <span style={{ fontSize: '0.8rem', color: agent.color, fontWeight: 500 }}>
                        {agent.codename}
                      </span>
                    </div>
                  ) : null
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .pipeline-connector { display: block !important; }
        }
      `}</style>
    </section>
  )
}

