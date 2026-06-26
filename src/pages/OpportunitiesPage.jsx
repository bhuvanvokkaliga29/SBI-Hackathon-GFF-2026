import { opportunities } from '../data/constants'
import { ArrowRight, Clock, CheckCircle, Users } from 'lucide-react'

const statusConfig = {
  eligible: { label: 'You Qualify', color: '#10B981', icon: <CheckCircle size={12} /> },
  'pre-approved': { label: 'Pre-approved', color: 'var(--color-text-primary)', icon: <CheckCircle size={12} /> },
  family: { label: 'Family Match', color: 'var(--color-text-secondary)', icon: <Users size={12} /> },
}

export default function OpportunitiesPage() {
  return (
    <div>
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.5rem',
        fontWeight: 700,
        color: 'var(--color-text-primary)',
        marginBottom: '4px',
      }}>
        Opportunities For You 💡
      </h2>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '28px' }}>
        Pragati Agent discovered these schemes and products matching your Digital Twin profile.
      </p>

      {/* Summary Banner */}
      <div style={{
        padding: '16px 24px',
        borderRadius: '12px',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.08), rgba(161,161,170,0.05))',
        border: '1px solid rgba(255,255,255,0.15)',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        marginBottom: '28px',
        flexWrap: 'wrap',
      }}>
        <span style={{ fontSize: '1.5rem' }}>💡</span>
        <div>
          <p style={{ fontWeight: 600, color: 'var(--color-text-primary)', fontSize: '0.9rem' }}>
            {opportunities.filter(o => o.status === 'eligible').length} opportunities match your profile
          </p>
          <p style={{ fontSize: '0.75rem', color: '#94A3B8' }}>
            Estimated combined benefit: <strong style={{ color: 'var(--color-text-primary)' }}>₹94,000+ annually</strong>
          </p>
        </div>
      </div>

      {/* Opportunity Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '16px',
      }}>
        {opportunities.map((opp, i) => {
          const status = statusConfig[opp.status] || statusConfig.eligible
          return (
            <div key={i} style={{
              padding: '24px',
              borderRadius: '16px',
              background: 'var(--color-bg-surface)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderTop: `3px solid ${opp.color}`,
              transition: 'all 0.3s',
              cursor: 'pointer',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = `0 8px 30px ${opp.color}15`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <span style={{ fontSize: '2rem' }}>{opp.icon}</span>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '4px 10px',
                  borderRadius: '100px',
                  background: `${status.color}15`,
                  color: status.color,
                  fontSize: '0.65rem',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                }}>
                  {status.icon}
                  {status.label}
                </div>
              </div>

              <h4 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1rem',
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                marginBottom: '4px',
                lineHeight: 1.3,
              }}>
                {opp.scheme}
              </h4>

              <p style={{
                fontSize: '0.7rem',
                color: '#94A3B8',
                marginBottom: '12px',
                fontFamily: 'var(--font-mono)',
              }}>
                {opp.ministry}
              </p>

              <p style={{
                fontSize: '1rem',
                fontWeight: 600,
                color: opp.color,
                marginBottom: '8px',
              }}>
                {opp.benefit}
              </p>

              <p style={{
                fontSize: '0.75rem',
                color: '#94A3B8',
                marginBottom: '16px',
              }}>
                {opp.eligibility}
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={12} color="#94A3B8" />
                  <span style={{ fontSize: '0.7rem', color: '#94A3B8' }}>{opp.deadline}</span>
                </div>
                <button className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.75rem' }}>
                  Apply Now <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

