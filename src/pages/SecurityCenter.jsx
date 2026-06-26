import { useState } from 'react'
import { Shield, CheckCircle, AlertTriangle, XCircle, ChevronDown, ChevronUp } from 'lucide-react'
import FraudAlert from '../components/FraudAlert'

const activityLog = [
  { status: 'normal', icon: <CheckCircle size={14} />, text: '₹2,500 SBI ATM withdrawal — Bangalore', time: '10:23 AM', color: '#10B981' },
  { status: 'normal', icon: <CheckCircle size={14} />, text: '₹450 UPI to Swiggy', time: '9:45 AM', color: '#10B981' },
  { status: 'alert', icon: <XCircle size={14} />, text: 'Login attempt from unknown device — Blocked', time: '8:12 AM', color: '#EF4444' },
  { status: 'normal', icon: <CheckCircle size={14} />, text: '₹15,000 salary credit', time: 'Yesterday 5:30 PM', color: '#10B981' },
  { status: 'normal', icon: <CheckCircle size={14} />, text: '₹1,200 UPI to BigBasket', time: 'Yesterday 2:15 PM', color: '#10B981' },
  { status: 'warning', icon: <AlertTriangle size={14} />, text: 'Unusual login time detected — verified', time: 'Yesterday 1:30 AM', color: '#F59E0B' },
]

const scamTypes = [
  {
    icon: '📞',
    title: 'Fake Bank Calls',
    desc: 'Scammers pose as SBI officials asking for OTP, CVV, or account details. SBI will never ask for these over phone.',
    danger: 'High',
  },
  {
    icon: '🔗',
    title: 'Phishing SMS/Links',
    desc: 'Fake messages with links that look like SBI website. Always check URL — only sbi.co.in is official.',
    danger: 'Very High',
  },
  {
    icon: '🎁',
    title: 'Lottery/Prize Scams',
    desc: '"You won ₹10 lakh! Share account details." No legitimate prize requires your banking credentials.',
    danger: 'Medium',
  },
  {
    icon: '🔄',
    title: 'KYC Update Scams',
    desc: '"Your account will be blocked. Update KYC now." Real KYC updates happen through official SBI branches only.',
    danger: 'High',
  },
]

export default function SecurityCenter() {
  const [showAlert, setShowAlert] = useState(false)
  const [expandedScam, setExpandedScam] = useState(null)

  const circumference = 2 * Math.PI * 45
  const securityScore = 87
  const offset = circumference - (securityScore / 100) * circumference

  return (
    <div>
      <FraudAlert
        show={showAlert}
        onClose={() => setShowAlert(false)}
        message="Suspicious OTP request detected from an unknown device in Kolkata. This doesn't match your usual patterns."
      />

      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.5rem',
        fontWeight: 700,
        color: 'var(--color-text-primary)',
        marginBottom: '4px',
      }}>
        Security Center 🛡️
      </h2>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '28px' }}>
        Kavach Agent monitors your account 24/7 for threats and anomalies.
      </p>

      {/* Status Banner */}
      <div style={{
        padding: '20px 28px',
        borderRadius: '16px',
        background: 'rgba(16, 185, 129, 0.08)',
        border: '1px solid rgba(16, 185, 129, 0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '28px',
        flexWrap: 'wrap',
        gap: '16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Shield size={24} color="#10B981" />
          <div>
            <p style={{ fontWeight: 700, color: '#10B981', fontFamily: 'var(--font-display)', fontSize: '1rem' }}>
              KAVACH ACTIVE — Account Protected
            </p>
            <p style={{ fontSize: '0.75rem', color: '#94A3B8' }}>
              Last scan: 3 minutes ago • Status: No threats detected
            </p>
          </div>
        </div>
        <button
          className="btn-primary"
          onClick={() => setShowAlert(true)}
          style={{ padding: '8px 18px', fontSize: '0.8rem', background: 'linear-gradient(135deg, #EF4444, #DC2626)' }}
        >
          Simulate Fraud Alert
        </button>
      </div>

      {/* Two column: Activity + Score */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '20px',
        marginBottom: '32px',
      }} className="security-grid">
        {/* Activity Log */}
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
            Recent Activity
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {activityLog.map((item, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 14px',
                borderRadius: '10px',
                borderLeft: `3px solid ${item.color}`,
                background: item.status === 'alert' ? 'rgba(239,68,68,0.05)' : 'transparent',
              }}>
                <span style={{ color: item.color, flexShrink: 0 }}>{item.icon}</span>
                <span style={{ flex: 1, fontSize: '0.82rem', color: item.status === 'alert' ? '#EF4444' : '#fff' }}>
                  {item.text}
                </span>
                <span style={{ fontSize: '0.65rem', color: '#94A3B8', whiteSpace: 'nowrap' }}>
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Security Score */}
        <div style={{
          background: 'var(--color-bg-surface)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '16px',
          padding: '28px',
          textAlign: 'center',
        }}>
          <h4 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1rem',
            fontWeight: 600,
            color: 'var(--color-text-primary)',
            marginBottom: '24px',
          }}>
            Security Score
          </h4>
          <svg width="120" height="120" viewBox="0 0 120 120" style={{ margin: '0 auto' }}>
            <circle cx="60" cy="60" r="45" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
            <circle
              cx="60" cy="60" r="45"
              fill="none"
              stroke="#10B981"
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
              style={{ transition: 'stroke-dashoffset 1s ease' }}
            />
            <text x="60" y="55" textAnchor="middle" dominantBaseline="central"
              fill="var(--color-sbi-navy)" fontFamily="var(--font-display)" fontSize="28" fontWeight="700">
              {securityScore}
            </text>
            <text x="60" y="78" textAnchor="middle"
              fill="#94A3B8" fontSize="10">
              out of 100
            </text>
          </svg>
          <p style={{ color: '#10B981', fontSize: '0.85rem', marginTop: '16px', fontWeight: 500 }}>
            Your account is well protected
          </p>
          <div style={{
            marginTop: '16px',
            padding: '12px',
            borderRadius: '10px',
            background: 'rgba(0,48,135,0.05)',
            fontSize: '0.75rem',
            color: '#94A3B8',
            textAlign: 'left',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span>2FA Enabled</span>
              <span style={{ color: '#10B981' }}>✓</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span>Biometric Auth</span>
              <span style={{ color: '#10B981' }}>✓</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span>Transaction Alerts</span>
              <span style={{ color: '#10B981' }}>✓</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Login Monitoring</span>
              <span style={{ color: '#10B981' }}>✓</span>
            </div>
          </div>
        </div>
      </div>

      {/* Fraud Education */}
      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.1rem',
        fontWeight: 600,
        color: 'var(--color-text-primary)',
        marginBottom: '16px',
      }}>
        📚 Know Your Threats — Stay Safe
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
        {scamTypes.map((scam, i) => (
          <div key={i} style={{
            padding: '20px',
            borderRadius: '12px',
            background: 'var(--color-bg-surface)',
            border: '1px solid rgba(255,255,255,0.06)',
            cursor: 'pointer',
          }}
            onClick={() => setExpandedScam(expandedScam === i ? null : i)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{ fontSize: '1.5rem' }}>{scam.icon}</span>
                <div>
                  <p style={{ fontWeight: 600, color: 'var(--color-text-primary)', fontSize: '0.9rem' }}>{scam.title}</p>
                  <span style={{
                    fontSize: '0.6rem',
                    padding: '2px 8px',
                    borderRadius: '100px',
                    background: scam.danger === 'Very High' ? 'rgba(239,68,68,0.15)' : scam.danger === 'High' ? 'rgba(245,158,11,0.15)' : 'rgba(148,163,184,0.15)',
                    color: scam.danger === 'Very High' ? '#EF4444' : scam.danger === 'High' ? '#F59E0B' : '#94A3B8',
                    fontFamily: 'var(--font-mono)',
                  }}>
                    {scam.danger} Risk
                  </span>
                </div>
              </div>
              {expandedScam === i ? <ChevronUp size={16} color="#94A3B8" /> : <ChevronDown size={16} color="#94A3B8" />}
            </div>
            {expandedScam === i && (
              <p style={{
                fontSize: '0.8rem',
                color: '#94A3B8',
                marginTop: '12px',
                lineHeight: 1.6,
                paddingTop: '12px',
                borderTop: '1px solid rgba(255,255,255,0.06)',
              }}>
                {scam.desc}
              </p>
            )}
          </div>
        ))}
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .security-grid { grid-template-columns: 1.5fr 1fr !important; }
        }
      `}</style>
    </div>
  )
}

