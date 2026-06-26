import { useState } from 'react'
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, User, Shield, Gift, Activity, Settings, Globe, Search, Bell, Menu, X, LogOut, ChevronRight } from 'lucide-react'
import DashboardHome from './DashboardHome'
import DigitalTwinPage from './DigitalTwinPage'
import OpportunitiesPage from './OpportunitiesPage'
import SecurityCenter from './SecurityCenter'

const sidebarItems = [
  { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} />, end: true },
  { path: '/dashboard/twin', label: 'My Digital Twin', icon: <User size={18} /> },
  { path: '/dashboard/opportunities', label: 'Opportunities', icon: <Gift size={18} /> },
  { path: '/dashboard/security', label: 'Security Center', icon: <Shield size={18} /> },
]

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  const linkStyle = (isActive) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 14px',
    borderRadius: '10px',
    background: isActive ? 'rgba(0,48,135,0.1)' : 'transparent',
    color: isActive ? '#FFFFFF' : '#94A3B8',
    textDecoration: 'none',
    fontSize: '0.85rem',
    fontWeight: isActive ? 600 : 400,
    transition: 'all 0.2s',
    border: isActive ? '1px solid rgba(255,255,255,0.15)' : '1px solid transparent',
  })

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
          <div
            onClick={() => navigate('/')}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
          >
            <svg width="28" height="28" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="16" stroke="var(--color-sbi-navy)" strokeWidth="1.5" opacity="0.4" />
              <circle cx="18" cy="18" r="10" stroke="var(--color-sbi-navy)" strokeWidth="1" opacity="0.6" />
              <circle cx="18" cy="18" r="5" fill="var(--color-sbi-navy)" opacity="0.8" />
              <circle cx="18" cy="18" r="2.5" fill="var(--color-sbi-navy)" />
            </svg>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700 }}>
              <span style={{ color: 'var(--color-text-primary)' }}>SBI</span>{' '}
              <span style={{ color: 'var(--color-text-primary)' }}>JanMitra</span>
            </span>
          </div>
          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
            style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', display: 'none' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* User Profile */}
        <div style={{
          padding: '16px',
          borderRadius: '12px',
          background: 'rgba(0,48,135,0.05)',
          border: '1px solid rgba(255,255,255,0.06)',
          marginBottom: '24px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.3), transparent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.1rem',
              boxShadow: '0 0 16px rgba(255,255,255,0.2)',
            }}>
              👤
            </div>
            <div>
              <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>Rahul Sharma</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{
                  width: '5px',
                  height: '5px',
                  borderRadius: '50%',
                  backgroundColor: '#10B981',
                  animation: 'pulse-dot 2s infinite',
                }} />
                <span style={{ fontSize: '0.65rem', color: '#10B981', fontFamily: 'var(--font-mono)' }}>
                  Twin Active
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Nav Items */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
          {sidebarItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              style={({ isActive }) => linkStyle(isActive)}
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Language Selector */}
        <div style={{ marginTop: 'auto', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 14px',
            borderRadius: '10px',
            background: 'rgba(0,48,135,0.05)',
            cursor: 'pointer',
          }}>
            <Globe size={16} color="#94A3B8" />
            <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>English</span>
            <ChevronRight size={14} color="#94A3B8" style={{ marginLeft: 'auto' }} />
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <div className="dashboard-main">
        {/* Top Bar */}
        <header className="dashboard-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{ background: 'none', border: 'none', color: 'var(--color-text-primary)', cursor: 'pointer', display: 'none' }}
              className="lg:hidden"
            >
              <Menu size={22} />
            </button>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 16px',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.06)',
              width: '300px',
              maxWidth: '100%',
            }}>
              <Search size={16} color="#94A3B8" />
              <span style={{ fontSize: '0.85rem', color: '#64748B' }}>Ask JanMitra anything...</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button style={{
              position: 'relative',
              background: 'none',
              border: 'none',
              color: '#94A3B8',
              cursor: 'pointer',
            }}>
              <Bell size={20} />
              <span style={{
                position: 'absolute',
                top: '-2px',
                right: '-2px',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#EF4444',
              }} />
            </button>
            <button
              onClick={() => navigate('/')}
              style={{
                background: 'none',
                border: 'none',
                color: '#94A3B8',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.8rem',
              }}
            >
              <LogOut size={16} />
              Exit
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="dashboard-content">
          <Routes>
            <Route index element={<DashboardHome />} />
            <Route path="twin" element={<DigitalTwinPage />} />
            <Route path="opportunities" element={<OpportunitiesPage />} />
            <Route path="security" element={<SecurityCenter />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

