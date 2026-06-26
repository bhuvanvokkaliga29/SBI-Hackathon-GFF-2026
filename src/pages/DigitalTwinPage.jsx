import DigitalTwinOrb from '../components/DigitalTwinOrb'

const traits = [
  { label: 'Literacy Level', value: 'Intermediate', color: 'var(--color-text-secondary)', desc: 'Understands basic banking, learning investments' },
  { label: 'Risk Appetite', value: 'Conservative', color: '#F59E0B', desc: 'Prefers safe investments, building confidence' },
  { label: 'Life Stage', value: 'Young Professional', color: '#10B981', desc: 'Career growth phase, saving for first home' },
  { label: 'Financial Goal', value: 'Home Ownership', color: 'var(--color-text-primary)', desc: 'Target: ₹35L home loan readiness by 2026' },
  { label: 'Digital Confidence', value: 'Growing', color: '#EC4899', desc: 'Comfortable with UPI, learning net banking' },
  { label: 'Primary Language', value: 'Hindi / English', color: 'var(--color-text-primary)', desc: 'Bilingual, prefers Hindi for complex topics' },
]

const timeline = [
  { month: 'Month 1', event: 'Account opened', detail: 'Literacy score: 32', color: '#94A3B8' },
  { month: 'Month 3', event: 'Completed first SIP', detail: 'Confidence: +15', color: 'var(--color-text-secondary)' },
  { month: 'Month 5', event: 'Blocked first fraud', detail: 'Trust: +20', color: '#EF4444' },
  { month: 'Month 8', event: 'Discovered PM Kisan', detail: 'Opportunity score: +25', color: '#F59E0B' },
  { month: 'Month 10', event: 'Started home loan journey', detail: 'Goal clarity: +30', color: '#10B981' },
  { month: 'Today', event: 'Digital Adoption Score: 74 ↑', detail: 'Steadily improving', color: 'var(--color-text-primary)' },
]

export default function DigitalTwinPage() {
  return (
    <div>
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.5rem',
        fontWeight: 700,
        color: 'var(--color-text-primary)',
        marginBottom: '4px',
      }}>
        My Financial Digital Twin
      </h2>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '32px' }}>
        Your AI representation that learns and evolves with every interaction.
      </p>

      {/* Twin Orb + Traits */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '32px',
        marginBottom: '40px',
        alignItems: 'center',
      }} className="twin-page-grid">
        {/* Orb */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <DigitalTwinOrb size={280} />
        </div>

        {/* Traits */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '12px',
        }}>
          {traits.map((trait, i) => (
            <div key={i} style={{
              padding: '16px',
              borderRadius: '12px',
              background: 'rgba(0,48,135,0.05)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderLeft: `3px solid ${trait.color}`,
            }}>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                letterSpacing: '0.1em',
                color: trait.color,
                textTransform: 'uppercase',
              }}>
                {trait.label}
              </span>
              <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--color-text-primary)', margin: '4px 0' }}>
                {trait.value}
              </p>
              <p style={{ fontSize: '0.7rem', color: '#94A3B8', lineHeight: 1.4 }}>
                {trait.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Evolution Timeline */}
      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.1rem',
        fontWeight: 600,
        color: 'var(--color-text-primary)',
        marginBottom: '20px',
      }}>
        📈 Twin Evolution Timeline
      </h3>

      <div style={{
        display: 'flex',
        gap: '16px',
        overflowX: 'auto',
        paddingBottom: '16px',
        scrollSnapType: 'x mandatory',
      }}>
        {timeline.map((item, i) => (
          <div key={i} style={{
            minWidth: '200px',
            padding: '20px',
            borderRadius: '12px',
            background: i === timeline.length - 1 ? 'rgba(255,255,255,0.08)' : 'rgba(0,48,135,0.05)',
            border: `1px solid ${i === timeline.length - 1 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.06)'}`,
            scrollSnapAlign: 'start',
            position: 'relative',
          }}>
            {/* Connector line */}
            {i < timeline.length - 1 && (
              <div style={{
                position: 'absolute',
                right: '-16px',
                top: '50%',
                width: '16px',
                height: '2px',
                background: 'rgba(0,48,135,0.1)',
              }} />
            )}
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              color: item.color,
              fontWeight: 600,
              letterSpacing: '0.05em',
            }}>
              {item.month}
            </span>
            <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-primary)', margin: '6px 0 4px' }}>
              {item.event}
            </p>
            <p style={{ fontSize: '0.7rem', color: '#94A3B8' }}>
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      {/* What My Twin Does */}
      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.1rem',
        fontWeight: 600,
        color: 'var(--color-text-primary)',
        margin: '40px 0 20px',
      }}>
        ⚡ How My Twin Works For Me
      </h3>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '12px',
      }}>
        {[
          { step: '1', title: 'My Activity', desc: 'Every interaction with SBI is observed', color: '#94A3B8', icon: '👀' },
          { step: '2', title: 'Twin Learns', desc: 'Digital Twin updates my profile in real-time', color: 'var(--color-text-secondary)', icon: '🧠' },
          { step: '3', title: 'Agents Activate', desc: 'Right agent is chosen for the right moment', color: '#F59E0B', icon: '⚡' },
          { step: '4', title: 'Better Outcomes', desc: 'Personalized guidance leads to success', color: 'var(--color-text-primary)', icon: '✅' },
        ].map((item, i) => (
          <div key={i} style={{
            padding: '20px',
            borderRadius: '12px',
            background: 'var(--color-bg-surface)',
            border: '1px solid rgba(255,255,255,0.06)',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>{item.icon}</div>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              color: item.color,
              letterSpacing: '0.1em',
            }}>
              STEP {item.step}
            </span>
            <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-text-primary)', margin: '4px 0' }}>
              {item.title}
            </p>
            <p style={{ fontSize: '0.75rem', color: '#94A3B8' }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .twin-page-grid { grid-template-columns: 300px 1fr !important; }
        }
      `}</style>
    </div>
  )
}

