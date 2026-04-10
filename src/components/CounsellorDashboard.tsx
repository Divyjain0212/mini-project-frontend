import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { apiConfig } from '../utils/apiConfig';
import { Calendar, Clock, User, CheckCircle, XCircle, AlertTriangle, Inbox, LogOut } from 'lucide-react';

interface AppointmentItem {
  _id: string;
  date: string;
  time: string;
  status: string;
  student?: { email: string; name?: string };
}
interface AlertItem {
  _id: string;
  message: string;
  createdAt: string;
  student?: { email: string };
}

const BRAND = '#0C5C52';
const BRAND_LIGHT = '#ECFDF9';

const statusStyles: Record<string, { label: string; color: string; bg: string; border: string }> = {
  scheduled: { label: 'Scheduled', color: '#D97706', bg: '#FEF3C7', border: '#FCD34D' },
  cancelled: { label: 'Cancelled', color: '#DC2626', bg: '#FEE2E2', border: '#FCA5A5' },
  completed: { label: 'Completed', color: '#1B6CA8', bg: '#EFF6FF', border: '#BFDBFE' },
};

const CounsellorDashboard = () => {
  const navigate = useNavigate();
  const { token, user, logout } = useAuth();
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [filter, setFilter] = useState<'all' | 'scheduled' | 'completed' | 'cancelled'>('all');

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await axios.get(`${apiConfig.endpoints.appointments}/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAppointments(data);
        const { data: alertsData } = await axios.get(`${apiConfig.endpoints.alerts}/inbox`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAlerts(alertsData);
      } catch { } finally {
        setLoading(false);
      }
    };
    if (token) load();
  }, [token]);

  const updateStatus = async (id: string, status: string) => {
    try {
      const { data } = await axios.patch(
        `${apiConfig.endpoints.appointments}/${id}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAppointments(prev => prev.map(a => (a._id === id ? data : a)));
    } catch { }
  };

  const filtered = filter === 'all' ? appointments : appointments.filter(a => a.status === filter);
  const userName = user?.name || user?.email?.split('@')[0] || 'Counsellor';

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const stats = [
    { label: 'Total Sessions', value: appointments.length, icon: Calendar, color: BRAND, bg: BRAND_LIGHT },
    { label: 'Scheduled', value: appointments.filter(a => a.status === 'scheduled').length, icon: Clock, color: '#D97706', bg: '#FEF3C7' },
    { label: 'Cancelled', value: appointments.filter(a => a.status === 'cancelled').length, icon: XCircle, color: '#DC2626', bg: '#FEE2E2' },
    { label: 'Completed', value: appointments.filter(a => a.status === 'completed').length, icon: User, color: '#1B6CA8', bg: '#EFF6FF' },
  ];

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#F7F8FC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 40, height: 40, border: '3px solid #E2E8F0', borderTopColor: BRAND, borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 12px' }} />
          <p style={{ color: '#64748B', fontSize: 14, margin: 0 }}>Loading your appointments…</p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F7F8FC' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '36px 24px' }}>

        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
            <div>
              <p style={{ fontSize: 13, color: '#94A3B8', margin: '0 0 4px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Counsellor Portal</p>
              <h1 style={{ fontFamily: 'Outfit,sans-serif', fontSize: 30, fontWeight: 800, color: '#0F172A', margin: '0 0 6px', letterSpacing: '-0.4px' }}>
                Welcome back, {userName}
              </h1>
              <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>Manage your appointments and respond to student alerts.</p>
            </div>
            <button
              onClick={handleLogout}
              style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px',
                borderRadius: 8, background: '#fff', border: '1px solid #FECACA', color: '#DC2626',
                fontSize: 13, fontWeight: 600,
                transition: 'all 0.2s',
                flexShrink: 0,
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#FEE2E2'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#fff'; }}
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
          {stats.map((s, i) => (
            <div key={i} style={{
              background: '#fff', border: '1px solid #E2E8F0', borderRadius: 12, padding: '18px',
              display: 'flex', alignItems: 'center', gap: 14,
              boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
              transition: 'box-shadow 0.2s, transform 0.2s',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 14px rgba(0,0,0,0.08)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; }}
            >
              <div style={{ width: 44, height: 44, borderRadius: 11, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <s.icon size={20} color={s.color} />
              </div>
              <div>
                <div style={{ fontFamily: 'Outfit,sans-serif', fontSize: 26, fontWeight: 800, color: '#0F172A', lineHeight: 1.1 }}>{s.value}</div>
                <div style={{ fontSize: 12, color: '#64748B', fontWeight: 500, marginTop: 2 }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Critical Alerts */}
        {alerts.length > 0 && (
          <div style={{ marginBottom: 20, background: '#FFF5F5', border: '1px solid #FECACA', borderRadius: 12, padding: '18px 20px', borderLeft: '4px solid #DC2626' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, fontSize: 14, fontWeight: 700, color: '#B91C1C' }}>
              <AlertTriangle size={16} /> Critical Student Alerts ({alerts.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {alerts.map(a => (
                <div key={a._id} style={{ padding: '10px 14px', borderRadius: 8, background: '#FEE2E2', border: '1px solid #FECACA', fontSize: 13 }}>
                  <span style={{ fontWeight: 600, color: '#DC2626' }}>{a.student?.email || 'Student'}</span>
                  <span style={{ color: '#64748B', margin: '0 8px' }}>·</span>
                  <span style={{ color: '#374151' }}>{a.message}</span>
                  <span style={{ color: '#94A3B8', marginLeft: 8, fontSize: 11 }}>{new Date(a.createdAt).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Appointments Table */}
        <div style={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 14, overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
          {/* Table header bar */}
          <div style={{ padding: '18px 24px', borderBottom: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: BRAND_LIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Calendar size={16} color={BRAND} />
              </div>
              <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: 15, fontWeight: 700, color: '#0F172A', margin: 0 }}>
                Appointment Schedule
              </h2>
            </div>

            {/* Filter Tabs */}
            <div style={{ display: 'flex', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 8, padding: 3, gap: 2 }}>
              {(['all', 'scheduled', 'completed', 'cancelled'] as const).map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{
                  padding: '5px 14px', borderRadius: 6, fontSize: 12, fontWeight: 600,
                  border: 'none',
                  background: filter === f ? BRAND : 'transparent',
                  color: filter === f ? '#fff' : '#64748B',
                  transition: 'all 0.2s ease', textTransform: 'capitalize',
                }}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '56px 0', color: '#94A3B8' }}>
              <Inbox size={40} color="#CBD5E1" style={{ margin: '0 auto 12px' }} />
              <p style={{ fontSize: 14, margin: 0 }}>No {filter !== 'all' ? filter : ''} appointments found.</p>
            </div>
          ) : (
            <div>
              {/* Column headers */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr 1fr auto', gap: 16, padding: '10px 24px', background: '#F8FAFC', borderBottom: '1px solid #F1F5F9' }}>
                {['Date & Time', 'Student', 'Status', 'Actions'].map(h => (
                  <span key={h} style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</span>
                ))}
              </div>

              {filtered.map((appt, i) => {
                const st = statusStyles[appt.status] || statusStyles.scheduled;
                return (
                  <div key={appt._id} style={{
                    display: 'grid', gridTemplateColumns: '1fr 1.2fr 1fr auto', gap: 16,
                    padding: '14px 24px', alignItems: 'center',
                    borderBottom: i < filtered.length - 1 ? '1px solid #F8FAFC' : 'none',
                    transition: 'background 0.15s ease',
                  }}
                    onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = '#FAFAFA'}
                    onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = 'transparent'}
                  >
                    {/* Date */}
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: '#0F172A' }}>
                        {new Date(appt.date).toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short' })}
                      </div>
                      <div style={{ fontSize: 12, color: '#64748B', marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Clock size={11} /> {appt.time}
                      </div>
                    </div>

                    {/* Student */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#64748B', flexShrink: 0 }}>
                        {(appt.student?.name || appt.student?.email || '?')[0].toUpperCase()}
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>
                          {appt.student?.name || appt.student?.email?.split('@')[0] || 'Unknown'}
                        </div>
                        <div style={{ fontSize: 11, color: '#94A3B8' }}>{appt.student?.email || ''}</div>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <span style={{
                      display: 'inline-block', padding: '4px 10px', borderRadius: 6,
                      background: st.bg, border: `1px solid ${st.border}`,
                      color: st.color, fontSize: 12, fontWeight: 600,
                    }}>
                      {st.label}
                    </span>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: 6 }}>
                      {appt.status !== 'completed' && appt.status !== 'cancelled' && (
                        <>
                          <button onClick={() => updateStatus(appt._id, 'completed')} title="Mark as completed" style={{
                            display: 'flex', alignItems: 'center', gap: 5,
                            padding: '6px 12px', borderRadius: 7,
                            background: '#D1FAE5', border: '1px solid #6EE7B7',
                            color: '#059669', fontSize: 12, fontWeight: 600,
                            transition: 'all 0.2s',
                          }}
                            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#059669'; (e.currentTarget as HTMLButtonElement).style.color = '#fff'; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#D1FAE5'; (e.currentTarget as HTMLButtonElement).style.color = '#059669'; }}
                          >
                            <CheckCircle size={12} /> Done
                          </button>
                          <button onClick={() => updateStatus(appt._id, 'cancelled')} title="Cancel appointment" style={{
                            display: 'flex', alignItems: 'center', gap: 5,
                            padding: '6px 12px', borderRadius: 7,
                            background: '#FEE2E2', border: '1px solid #FCA5A5',
                            color: '#DC2626', fontSize: 12, fontWeight: 600,
                            transition: 'all 0.2s',
                          }}
                            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#DC2626'; (e.currentTarget as HTMLButtonElement).style.color = '#fff'; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#FEE2E2'; (e.currentTarget as HTMLButtonElement).style.color = '#DC2626'; }}
                          >
                            <XCircle size={12} /> Cancel
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CounsellorDashboard;