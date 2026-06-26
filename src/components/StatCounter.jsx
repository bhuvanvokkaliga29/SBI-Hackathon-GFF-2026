import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

export default function StatCounter({ value, label, prefix = '', suffix = '', color = '#FFFFFF', duration = 2 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const triggered = useRef(false)
  const numericValue = typeof value === 'number' ? value : parseFloat(value.replace(/[^0-9.]/g, ''))

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true
          const obj = { val: 0 }
          gsap.to(obj, {
            val: numericValue,
            duration,
            ease: 'power2.out',
            onUpdate: () => {
              setCount(Math.round(obj.val))
            },
          })
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [numericValue, duration])

  return (
    <div ref={ref} style={{ textAlign: 'center' }}>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
        fontWeight: 700,
        color: 'var(--color-text-primary)',
        lineHeight: 1,
        marginBottom: '8px',
      }}>
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div style={{
        width: '40px',
        height: '3px',
        background: color,
        borderRadius: '2px',
        margin: '0 auto 12px',
      }} />
      <div style={{
        color: 'var(--color-text-secondary)',
        fontSize: 'clamp(0.8rem, 1.5vw, 0.95rem)',
        lineHeight: 1.4,
        maxWidth: '200px',
        margin: '0 auto',
      }}>
        {label}
      </div>
    </div>
  )
}

