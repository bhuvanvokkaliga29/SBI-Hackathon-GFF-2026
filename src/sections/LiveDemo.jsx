import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import AgentFeed from '../components/AgentFeed'
import { opportunities } from '../data/constants'
import { Monitor, Activity, Heart, Gift, Globe } from 'lucide-react'

const tabs = [
  { id: 'twin', label: 'My Digital Twin', icon: <Monitor size={16} /> },
  { id: 'activity', label: 'Agent Activity', icon: <Activity size={16} /> },
  { id: 'health', label: 'Financial Health', icon: <Heart size={16} /> },
  { id: 'opportunities', label: 'Opportunities', icon: <Gift size={16} /> },
  { id: 'language', label: 'Accessibility', icon: <Globe size={16} /> },
]

const radarData = [
  { subject: 'Savings', current: 72, recommended: 90 },
  { subject: 'Investments', current: 45, recommended: 80 },
  { subject: 'Insurance', current: 30, recommended: 75 },
  { subject: 'Emergency Fund', current: 65, recommended: 85 },
  { subject: 'Debt Health', current: 80, recommended: 90 },
  { subject: 'Digital Fluency', current: 74, recommended: 95 },
]

const twinMetrics = [
  { label: 'Literacy Score', value: 61, max: 100, color: 'var(--color-text-secondary)' },
  { label: 'Adoption Score', value: 74, max: 100, color: 'var(--color-text-primary)' },
  { label: 'Fraud Risk', value: 12, max: 100, color: '#EF4444', invert: true },
  { label: 'Wellness Score', value: 68, max: 100, color: '#EC4899' },
]

const languages = ['English', 'Hindi', 'Tamil', 'Telugu', 'Bengali', 'Marathi', 'Gujarati', 'Kannada',
  'Malayalam', 'Punjabi', 'Odia', 'Assamese', 'Urdu', 'Maithili', 'Sanskrit', 'Santali',
  'Kashmiri', 'Nepali', 'Sindhi', 'Konkani', 'Dogri', 'Bodo']

function CircularProgress({ value, max, color, size = 80, label }) {
  const circumference = 2 * Math.PI * 32
  const offset = circumference - (value / max) * circumference

  return (
    <div style={{ textAlign: 'center' }}>
      <svg width={size} height={size} viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
        <circle
          cx="40" cy="40" r="32"
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 40 40)"
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
        <text x="40" y="40" textAnchor="middle" dominantBaseline="central"
          fill="var(--color-sbi-navy)" fontFamily="var(--font-display)" fontSize="16" fontWeight="700">
          {value}
        </text>
      </svg>
      <p style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', marginTop: '4px' }}>{label}</p>
    </div>
  )
}

function TwinTab() {
  return (
    <div style={{ padding: '20px' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        marginBottom: '24px',
      }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.5rem',
          animation: 'glow 3s ease-in-out infinite',
          boxShadow: '0 0 30px rgba(255,255,255,0.3)',
        }}>
          👤
        </div>
        <div>
          <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>Rahul's Digital Twin</p>
          <span style={{ fontSize: '0.7rem', color: '#10B981', fontFamily: 'var(--font-mono)' }}>
            ● Updated 2 minutes ago
          </span>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
        {twinMetrics.map((m, i) => (
          <CircularProgress key={i} value={m.value} max={m.max} color={m.color} label={m.label} />
        ))}
      </div>
    </div>
  )
}

function HealthTab() {
  return (
    <div style={{ padding: '20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '16px' }}>
        <CircularProgress value={74} max={100} color="#FFFFFF" size={100} label="Financial Health Score" />
      </div>
      <div style={{ height: '200px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData}>
            <PolarGrid stroke="rgba(0,48,135,0.1)" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#94A3B8', fontSize: 10 }} />
            <Radar name="Current" dataKey="current" stroke="var(--color-sbi-navy)" fill="var(--color-sbi-navy)" fillOpacity={0.2} strokeWidth={2} />
            <Radar name="Recommended" dataKey="recommended" stroke="var(--color-text-secondary)" fill="#A1A1AA" fillOpacity={0.1} strokeWidth={1} strokeDasharray="4 4" />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div style={{
        marginTop: '12px',
        padding: '12px',
        borderRadius: '10px',
        background: 'rgba(255,255,255,0.08)',
        border: '1px solid rgba(255,255,255,0.15)',
      }}>
        <span style={{ fontSize: '0.7rem', color: 'var(--color-text-primary)', fontFamily: 'var(--font-mono)' }}>NEXT BEST ACTION</span>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-primary)', marginTop: '4px' }}>
          ❤️ Samridhi suggests: Start a ₹2,000/month emergency fund SIP to reach 85% wellness.
        </p>
      </div>
    </div>
  )
}

function OpportunitiesTab() {
  return (
    <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {opportunities.slice(0, 3).map((opp, i) => (
        <div key={i} style={{
          padding: '14px',
          borderRadius: '12px',
          background: 'rgba(0,48,135,0.05)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderLeft: `3px solid ${opp.color}`,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: '1.1rem', marginRight: '8px' }}>{opp.icon}</span>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>{opp.scheme}</span>
            </div>
            <span style={{
              fontSize: '0.6rem',
              padding: '3px 8px',
              borderRadius: '100px',
              background: `${opp.color}15`,
              color: opp.color,
              fontFamily: 'var(--font-mono)',
            }}>
              {opp.status.toUpperCase()}
            </span>
          </div>
          <p style={{ fontSize: '0.75rem', color: opp.color, fontWeight: 500, marginTop: '6px' }}>{opp.benefit}</p>
        </div>
      ))}
    </div>
  )
}

function LanguageTab() {
  const [selectedLang, setSelectedLang] = useState('English')
  return (
    <div style={{ padding: '20px' }}>
      <h4 style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '12px' }}>🌐 Select Language</h4>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
        {languages.slice(0, 8).map(lang => (
          <button key={lang} onClick={() => setSelectedLang(lang)} style={{
            padding: '6px 14px',
            borderRadius: '100px',
            border: selectedLang === lang ? '1px solid #FFFFFF' : '1px solid rgba(0,48,135,0.1)',
            background: selectedLang === lang ? 'rgba(0,48,135,0.1)' : 'transparent',
            color: selectedLang === lang ? '#FFFFFF' : '#94A3B8',
            fontSize: '0.75rem',
            cursor: 'pointer',
            fontFamily: 'var(--font-body)',
          }}>
            {lang}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {[
          { icon: '🎙️', label: 'Voice Mode', desc: 'Speak to JanMitra in your language' },
          { icon: '🔤', label: 'Large Text', desc: 'Increase font size for readability' },
          { icon: '🌗', label: 'High Contrast', desc: 'Enhanced visibility mode' },
        ].map((item, i) => (
          <div key={i} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 14px',
            borderRadius: '10px',
            background: 'rgba(0,48,135,0.05)',
          }}>
            <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
            <div>
              <p style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>{item.label}</p>
              <p style={{ fontSize: '0.65rem', color: '#94A3B8' }}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function LiveDemo() {
  const [activeTab, setActiveTab] = useState('twin')
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.demo-laptop', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const renderTab = () => {
    switch (activeTab) {
      case 'twin': return <TwinTab />
      case 'activity': return <AgentFeed maxItems={5} />
      case 'health': return <HealthTab />
      case 'opportunities': return <OpportunitiesTab />
      case 'language': return <LanguageTab />
      default: return <TwinTab />
    }
  }

  return (
    <section
      id="demo"
      ref={sectionRef}
      className="section"
      style={{ background: 'var(--color-bg-deep)' }}
    >
      <div className="container">
        <div className="section-eyebrow" style={{ textAlign: 'center' }}>
          LIVE DASHBOARD PREVIEW
        </div>
        <h2 style={{ textAlign: 'center', color: 'var(--color-text-primary)', marginBottom: '8px' }}>
          Experience the
        </h2>
        <h2 style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="gradient-text-teal">Customer Dashboard</span>
        </h2>

        {/* Laptop Mockup */}
        <div className="demo-laptop" style={{
          maxWidth: '800px',
          margin: '0 auto',
          borderRadius: '16px',
          border: '2px solid rgba(0,48,135,0.1)',
          background: 'var(--color-bg-surface)',
          overflow: 'hidden',
          boxShadow: '0 20px 80px rgba(0,0,0,0.5), 0 0 60px rgba(0,48,135,0.08)',
        }}>
          {/* Laptop Top Bar */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            background: 'rgba(0,0,0,0.2)',
          }}>
            <div style={{ display: 'flex', gap: '6px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }} />
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F59E0B' }} />
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981' }} />
            </div>
            <div style={{
              flex: 1,
              textAlign: 'center',
              fontSize: '0.7rem',
              color: '#94A3B8',
              fontFamily: 'var(--font-mono)',
            }}>
              janmitra.sbi.co.in/dashboard
            </div>
          </div>

          {/* Tabs */}
          <div style={{
            display: 'flex',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            overflow: 'auto',
          }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '12px 16px',
                  background: activeTab === tab.id ? 'rgba(255,255,255,0.08)' : 'transparent',
                  border: 'none',
                  borderBottom: activeTab === tab.id ? '2px solid #FFFFFF' : '2px solid transparent',
                  color: activeTab === tab.id ? '#FFFFFF' : '#94A3B8',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s',
                }}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div style={{ minHeight: '400px' }}>
            {renderTab()}
          </div>
        </div>
      </div>
    </section>
  )
}

