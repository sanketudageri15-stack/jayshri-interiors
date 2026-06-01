import React, { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Calendar, MessageSquare, LogOut,
  Trash2, RefreshCw, Menu, X
} from 'lucide-react'
import api from '../../utils/api'

const TABS = [
  { id: 'overview',      label: 'Overview',        icon: <LayoutDashboard size={17} /> },
  { id: 'consultations', label: 'Consultations',   icon: <Calendar size={17} /> },
  { id: 'messages',      label: 'Messages',        icon: <MessageSquare size={17} /> },
]

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Completed', 'Cancelled']

const badgeClass = (s) => {
  const map = { Pending: 'badge-pending', Confirmed: 'badge-confirmed', Completed: 'badge-completed', Cancelled: 'badge-cancelled' }
  return `badge ${map[s] || 'badge-pending'}`
}

const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })

export default function AdminDashboard() {
  const [tab,            setTab]            = useState('overview')
  const [consultations,  setConsultations]  = useState([])
  const [messages,       setMessages]       = useState([])
  const [loading,        setLoading]        = useState(false)
  const [sidebarOpen,    setSidebarOpen]    = useState(false)
  const navigate = useNavigate()

  const fetchAll = useCallback(async () => {
    setLoading(true)
    try {
      const [cRes, mRes] = await Promise.all([
        api.get('/consultations'),
        api.get('/contact'),
      ])
      setConsultations(cRes.data)
      setMessages(mRes.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchAll() }, [fetchAll])

  const logout = () => {
    localStorage.removeItem('ji_admin_token')
    navigate('/admin/login')
  }

  const deleteConsultation = async (id) => {
    if (!confirm('Delete this booking?')) return
    try {
      await api.delete(`/consultations/${id}`)
      setConsultations((prev) => prev.filter((c) => c._id !== id))
    } catch (err) { alert('Failed to delete.') }
  }

  const updateStatus = async (id, status) => {
    try {
      const res = await api.patch(`/consultations/${id}`, { status })
      setConsultations((prev) => prev.map((c) => c._id === id ? { ...c, status: res.data.status } : c))
    } catch (err) { alert('Failed to update status.') }
  }

  const deleteMessage = async (id) => {
    if (!confirm('Delete this message?')) return
    try {
      await api.delete(`/contact/${id}`)
      setMessages((prev) => prev.filter((m) => m._id !== id))
    } catch (err) { alert('Failed to delete.') }
  }

  const pendingCount    = consultations.filter((c) => c.status === 'Pending').length
  const confirmedCount  = consultations.filter((c) => c.status === 'Confirmed').length

  const Sidebar = () => (
    <div className="admin-sidebar">
      <div className="admin-sidebar-brand">
        <div className="admin-sidebar-brand-name">Jayshri <span>Interiors</span></div>
        <div className="admin-sidebar-tag">Admin Dashboard</div>
      </div>

      <nav className="admin-nav">
        <div className="admin-nav-label">Navigation</div>
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`admin-nav-link ${tab === t.id ? 'active' : ''}`}
            onClick={() => { setTab(t.id); setSidebarOpen(false) }}
          >
            {t.icon} {t.label}
          </button>
        ))}

        <div className="admin-nav-label" style={{ marginTop: 32 }}>Account</div>
        <button className="admin-nav-link" onClick={logout} style={{ color: '#e57373' }}>
          <LogOut size={17} /> Logout
        </button>
      </nav>
    </div>
  )

  return (
    <div className="admin-layout">
      {/* Desktop sidebar */}
      <Sidebar />

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1100, display: 'flex',
        }}>
          <div style={{ width: 260, background: 'var(--charcoal)', display: 'flex', flexDirection: 'column', zIndex: 1101 }}>
            <button onClick={() => setSidebarOpen(false)}
              style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', color: 'var(--cream)', cursor: 'pointer' }}>
              <X size={22} />
            </button>
            <Sidebar />
          </div>
          <div style={{ flex: 1, background: 'rgba(0,0,0,0.4)' }} onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      <div className="admin-main">
        {/* Topbar */}
        <div className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button
              className="admin-mobile-sidebar"
              onClick={() => setSidebarOpen(true)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-dark)', display: 'flex' }}
            >
              <Menu size={22} />
            </button>
            <div className="admin-topbar-title">
              {TABS.find((t) => t.id === tab)?.label || 'Dashboard'}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-ghost" onClick={fetchAll} disabled={loading}
              style={{ padding: '8px 16px', fontSize: '0.8rem' }}>
              <RefreshCw size={14} className={loading ? 'spinner-icon' : ''} />
              {loading ? 'Loading…' : 'Refresh'}
            </button>
            <button className="btn" onClick={logout}
              style={{ padding: '8px 16px', fontSize: '0.8rem', background: '#f8d7da', color: '#721c24' }}>
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="admin-content">

          {/* ── OVERVIEW ── */}
          {tab === 'overview' && (
            <>
              <div className="admin-stats-grid">
                {[
                  { label: 'Total Bookings',   num: consultations.length,  color: 'var(--bronze)' },
                  { label: 'Pending',          num: pendingCount,          color: '#e6a817' },
                  { label: 'Confirmed',        num: confirmedCount,        color: '#28a745' },
                  { label: 'Total Messages',   num: messages.length,       color: 'var(--coffee)' },
                ].map((s, i) => (
                  <div key={i} className="admin-stat-card" style={{ borderLeftColor: s.color }}>
                    <div className="admin-stat-num">{s.num}</div>
                    <div className="admin-stat-label">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Recent Bookings */}
              <div className="admin-table-wrap" style={{ marginBottom: 24 }}>
                <div className="admin-table-header">
                  <div className="admin-table-title">Recent Bookings</div>
                  <button className="btn btn-ghost" style={{ padding: '6px 14px', fontSize: '0.78rem' }}
                    onClick={() => setTab('consultations')}>
                    View All
                  </button>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th><th>Service</th><th>Date</th><th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {consultations.slice(0, 5).map((c) => (
                        <tr key={c._id}>
                          <td><strong>{c.fullName}</strong><br /><span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.phone}</span></td>
                          <td>{c.serviceType}</td>
                          <td>{fmt(c.preferredDate || c.createdAt)}</td>
                          <td><span className={badgeClass(c.status)}>{c.status}</span></td>
                        </tr>
                      ))}
                      {consultations.length === 0 && (
                        <tr><td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '32px' }}>No bookings yet.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Recent Messages */}
              <div className="admin-table-wrap">
                <div className="admin-table-header">
                  <div className="admin-table-title">Recent Messages</div>
                  <button className="btn btn-ghost" style={{ padding: '6px 14px', fontSize: '0.78rem' }}
                    onClick={() => setTab('messages')}>
                    View All
                  </button>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table>
                    <thead>
                      <tr><th>Name</th><th>Email</th><th>Message</th><th>Date</th></tr>
                    </thead>
                    <tbody>
                      {messages.slice(0, 5).map((m) => (
                        <tr key={m._id}>
                          <td><strong>{m.fullName}</strong></td>
                          <td>{m.email}</td>
                          <td style={{ maxWidth: 240 }}>
                            <span style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                              {m.message}
                            </span>
                          </td>
                          <td>{fmt(m.createdAt)}</td>
                        </tr>
                      ))}
                      {messages.length === 0 && (
                        <tr><td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '32px' }}>No messages yet.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ── CONSULTATIONS ── */}
          {tab === 'consultations' && (
            <div className="admin-table-wrap">
              <div className="admin-table-header">
                <div className="admin-table-title">All Consultation Bookings ({consultations.length})</div>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table>
                  <thead>
                    <tr>
                      <th>Client</th>
                      <th>Service</th>
                      <th>Date / Time</th>
                      <th>Location</th>
                      <th>Budget</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {consultations.map((c) => (
                      <tr key={c._id}>
                        <td>
                          <strong style={{ display: 'block' }}>{c.fullName}</strong>
                          <a href={`tel:${c.phone}`} style={{ fontSize: '0.78rem', color: 'var(--bronze)' }}>{c.phone}</a>
                          <br />
                          <a href={`mailto:${c.email}`} style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.email}</a>
                        </td>
                        <td>{c.serviceType}</td>
                        <td>
                          <span style={{ display: 'block' }}>{c.preferredDate ? fmt(c.preferredDate) : '—'}</span>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.preferredTime || '—'}</span>
                        </td>
                        <td>{c.projectLocation}</td>
                        <td style={{ fontSize: '0.82rem' }}>{c.budgetRange || '—'}</td>
                        <td>
                          <select
                            className="admin-status-select"
                            value={c.status}
                            onChange={(e) => updateStatus(c._id, e.target.value)}
                          >
                            {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </td>
                        <td>
                          <button
                            className="admin-action-btn delete"
                            onClick={() => deleteConsultation(c._id)}
                          >
                            <Trash2 size={13} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {consultations.length === 0 && (
                      <tr><td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '48px' }}>No bookings yet.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── MESSAGES ── */}
          {tab === 'messages' && (
            <div className="admin-table-wrap">
              <div className="admin-table-header">
                <div className="admin-table-title">All Contact Messages ({messages.length})</div>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Contact</th>
                      <th>Message</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {messages.map((m) => (
                      <tr key={m._id}>
                        <td><strong>{m.fullName}</strong></td>
                        <td>
                          <a href={`tel:${m.phone}`} style={{ display: 'block', fontSize: '0.84rem', color: 'var(--bronze)' }}>{m.phone}</a>
                          <a href={`mailto:${m.email}`} style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{m.email}</a>
                        </td>
                        <td style={{ maxWidth: 360 }}>
                          <p style={{ fontSize: '0.86rem', color: 'var(--text-mid)', lineHeight: 1.5 }}>{m.message}</p>
                        </td>
                        <td style={{ whiteSpace: 'nowrap' }}>{fmt(m.createdAt)}</td>
                        <td>
                          <button className="admin-action-btn delete" onClick={() => deleteMessage(m._id)}>
                            <Trash2 size={13} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {messages.length === 0 && (
                      <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '48px' }}>No messages yet.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
