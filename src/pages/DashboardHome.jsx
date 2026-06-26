import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import AgentFeed from '../components/AgentFeed'
import { TrendingUp, Shield, Gift, BookOpen } from 'lucide-react'

const metrics = [
  { label: 'Digital Adoption Score', value: 74, max: 100, color: 'var(--color-text-primary)', icon: <TrendingUp size={20} />, trend: '+12 this month' },
  { label: 'Financial Literacy Score', value: 61, max: 100, color: 'var(--color-text-secondary)', icon: <BookOpen size={20} />, trend: '+8 this month' },
  { label: 'Fraud Shield Status', value: 'ACTIVE', color: '#10B981', icon: <Shield size={20} />, trend: '0 threats blocked today' },
  { label: 'Opportunities Waiting', value: 3, color: '#F59E0B', icon: <Gift size={20} />, trend: 'New schemes available' },
]

const radarData = [
  { subject: 'Savings', current: 72, recommended: 90 },
  { subject: 'Investments', current: 45, recommended: 80 },
  { subject: 'Insurance', current: 30, recommended: 75 },
  { subject: 'Emergency Fund', current: 65, recommended: 85 },
  { subject: 'Debt Health', current: 80, recommended: 90 },
  { subject: 'Digital Fluency', current: 74, recommended: 95 },
]

export default function DashboardHome() {
  return (
    <div>
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.5rem',
        fontWeight: 700,
        color: 'var(--color-text-primary)',
        marginBottom: '4px',
      }}>
        Welcome back, Rahul 👋
      </h2>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '28px' }}>
        Your Digital Twin has been busy. Here's what's happening.
      </p>

      {/* Metric Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '16px',
        marginBottom: '28px',
      }}>
        {metrics.map((m, i) => (
          <div key={i} className="metric-card" style={{ '--agent-color': m.color }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: `${m.color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: m.color,
              }}>
                {m.icon}
              </div>
              {typeof m.value === 'number' && (
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: 'var(--color-text-primary)',
                  lineHeight: 1,
                }}>
                  {m.value}
                </span>
              )}
              {typeof m.value === 'string' && (
                <span style={{
                  padding: '4px 12px',
                  borderRadius: '100px',
                  background: `${m.color}15`,
                  color: m.color,
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                }}>
                  {m.value}
                </span>
              )}
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-primary)', fontWeight: 500, marginBottom: '4px' }}>
              {m.label}
            </p>
            <p style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>
              {m.trend}
            </p>
          </div>
        ))}
      </div>

      {/* Two Column: Feed + Radar */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '20px',
      }} className="dashboard-two-col">
        {/* Agent Feed */}
        <AgentFeed maxItems={6} />

        {/* Radar Chart */}
        <div style={{
          background: 'var(--color-bg-surface)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '16px',
          padding: '20px',
        }}>
          <h4 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1rem',
            fontWeight: 600,
            color: 'var(--color-text-primary)',
            marginBottom: '16px',
          }}>
            Financial Health Radar
          </h4>
          <div style={{ height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <Radar name="Current" dataKey="current" stroke="var(--color-sbi-navy)" fill="var(--color-sbi-navy)" fillOpacity={0.2} strokeWidth={2} />
                <Radar name="Recommended" dataKey="recommended" stroke="var(--color-text-secondary)" fill="#A1A1AA" fillOpacity={0.1} strokeWidth={1} strokeDasharray="4 4" />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '3px', borderRadius: '2px', background: '#FFFFFF' }} />
              <span style={{ fontSize: '0.7rem', color: '#94A3B8' }}>Current</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '3px', borderRadius: '2px', background: '#A1A1AA' }} />
              <span style={{ fontSize: '0.7rem', color: '#94A3B8' }}>Recommended</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .dashboard-two-col { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </div>
  )
}

