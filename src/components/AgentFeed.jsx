import { useEffect, useState, useRef } from 'react'
import { gsap } from 'gsap'
import { feedItems as allFeedItems } from '../data/constants'

export default function AgentFeed({ maxItems = 8, autoPlay = true }) {
  const [items, setItems] = useState(allFeedItems.slice(0, 4))
  const feedRef = useRef(null)
  const indexRef = useRef(4)

  useEffect(() => {
    if (!autoPlay) return

    const interval = setInterval(() => {
      const nextItem = allFeedItems[indexRef.current % allFeedItems.length]
      indexRef.current++

      setItems(prev => {
        const newItems = [{ ...nextItem, time: 'Just now', _key: Date.now() }, ...prev]
        return newItems.slice(0, maxItems)
      })
    }, 4000)

    return () => clearInterval(interval)
  }, [autoPlay, maxItems])

  useEffect(() => {
    if (feedRef.current?.firstChild) {
      gsap.fromTo(feedRef.current.firstChild,
        { opacity: 0, y: -20, height: 0 },
        { opacity: 1, y: 0, height: 'auto', duration: 0.4, ease: 'power2.out' }
      )
    }
  }, [items])

  return (
    <div style={{
      background: 'var(--color-bg-surface)',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '16px',
      padding: '20px',
      height: '100%',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '16px',
      }}>
        <h4 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1rem',
          fontWeight: 600,
          color: 'var(--color-text-primary)',
        }}>
          Agent Activity
        </h4>
        <span style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '0.7rem',
          color: '#10B981',
          fontFamily: 'var(--font-mono)',
        }}>
          <span style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: '#10B981',
            animation: 'pulse-dot 2s infinite',
          }} />
          LIVE
        </span>
      </div>

      <div ref={feedRef} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {items.map((item, i) => (
          <div key={item._key || i} className="feed-item">
            <span className="feed-dot" style={{ backgroundColor: item.color }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                <span style={{ fontSize: '0.85rem' }}>{item.icon}</span>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: item.color,
                  fontWeight: 600,
                }}>
                  {item.agent}
                </span>
                <span style={{
                  fontSize: '0.65rem',
                  color: 'var(--color-text-secondary)',
                  opacity: 0.6,
                  marginLeft: 'auto',
                  flexShrink: 0,
                }}>
                  {item.time}
                </span>
              </div>
              <p style={{
                fontSize: '0.8rem',
                color: 'var(--color-text-secondary)',
                lineHeight: 1.4,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}>
                {item.action}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

