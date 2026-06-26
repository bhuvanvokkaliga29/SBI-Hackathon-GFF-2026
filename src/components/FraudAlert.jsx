import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Shield, X, AlertTriangle } from 'lucide-react'

export default function FraudAlert({ show, onClose, message = "Suspicious activity detected on your account!" }) {
  const overlayRef = useRef(null)
  const cardRef = useRef(null)

  useEffect(() => {
    if (show) {
      gsap.fromTo(overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3 }
      )
      gsap.fromTo(cardRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.7)' }
      )
      // Shake
      gsap.to(cardRef.current, {
        x: -5,
        duration: 0.05,
        repeat: 5,
        yoyo: true,
        delay: 0.5,
      })
    }
  }, [show])

  if (!show) return null

  return (
    <div
      ref={overlayRef}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10000,
        padding: '24px',
      }}
      onClick={onClose}
    >
      <div
        ref={cardRef}
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--color-bg-surface)',
          border: '2px solid #EF4444',
          borderRadius: '20px',
          padding: '40px',
          maxWidth: '480px',
          width: '100%',
          textAlign: 'center',
          position: 'relative',
          boxShadow: '0 0 60px rgba(239, 68, 68, 0.3), 0 0 120px rgba(239, 68, 68, 0.1)',
          animation: 'glow 2s ease-in-out infinite',
        }}
      >
        {/* Pulsing red border */}
        <div style={{
          position: 'absolute',
          inset: -4,
          borderRadius: '22px',
          border: '2px solid #EF4444',
          opacity: 0.4,
          animation: 'pulse-ring 2s ease-out infinite',
        }} />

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
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'rgba(239, 68, 68, 0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px',
        }}>
          <Shield size={40} color="#EF4444" />
        </div>

        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          letterSpacing: '0.15em',
          color: '#EF4444',
          textTransform: 'uppercase',
          fontWeight: 600,
        }}>
          ⚠️ KAVACH ALERT
        </span>

        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.5rem',
          fontWeight: 700,
          color: 'var(--color-text-primary)',
          margin: '12px 0',
        }}>
          Fraud Attempt Detected
        </h3>

        <p style={{
          color: 'var(--color-text-secondary)',
          fontSize: '0.9rem',
          lineHeight: 1.6,
          marginBottom: '28px',
        }}>
          {message}
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            className="btn-primary"
            style={{
              background: 'linear-gradient(135deg, #EF4444, #DC2626)',
              fontSize: '0.9rem',
            }}
            onClick={onClose}
          >
            <Shield size={16} />
            Block Transaction
          </button>
          <button className="btn-ghost" onClick={onClose} style={{ fontSize: '0.9rem' }}>
            I'll Review
          </button>
        </div>
      </div>
    </div>
  )
}

