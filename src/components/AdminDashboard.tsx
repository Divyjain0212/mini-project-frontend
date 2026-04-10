import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart3, Users, TrendingUp, AlertCircle,
  Download, Filter, Eye, MapPin, Activity, ShieldCheck, ArrowUpRight, ArrowDownRight, Minus, UserCheck, LogOut
} from 'lucide-react';
import { apiConfig } from '../utils/apiConfig';
import { useAuth } from '../contexts/AuthContext';
import { Tooltip, ResponsiveContainer, CartesianGrid, Area, AreaChart, XAxis, YAxis } from 'recharts';

const BRAND = '#0C5C52';

interface AnalyticsData {
  totalUsers: number;
  activeUsers: number;
  forumPosts: number;
  aiChatSessions: number;
  counselorBookings: number;
  crisisInterventions: number;
  topConcerns: Array<{ concern: string; count: number; trend: 'up' | 'down' | 'stable' }>;
  weeklyTrends: Array<{ week: string; anxiety: number; depression: number; stress: number }>;
}

const mockAnalytics: AnalyticsData = {
  totalUsers: 2847,
  activeUsers: 1653,
  forumPosts: 342,
  aiChatSessions: 1829,
  counselorBookings: 245,
  crisisInterventions: 12,
  topConcerns: [
    { concern: 'Academic Stress', count: 678, trend: 'up' },
    { concern: 'Homesickness', count: 445, trend: 'stable' },
    { concern: 'Anxiety Disorders', count: 423, trend: 'up' },
    { concern: 'Social Isolation', count: 312, trend: 'down' },
    { concern: 'Family Pressure', count: 289, trend: 'up' }
  ],
  weeklyTrends: [
    { week: 'Wk 1', anxiety: 45, depression: 23, stress: 67 },
    { week: 'Wk 2', anxiety: 52, depression: 28, stress: 73 },
    { week: 'Wk 3', anxiety: 48, depression: 31, stress: 69 },
    { week: 'Wk 4', anxiety: 55, depression: 26, stress: 78 }
  ]
};

const chartTooltipStyle = {
  background: '#ffffff',
  border: '1px solid #E2E8F0',
  borderRadius: 8,
  padding: '8px 12px',
  color: '#374151',
  fontSize: 13,
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
};

const MetricCard = ({ icon: Icon, value, label, sub, iconBg, iconColor, trend }: any) => (
  <div style={{
    background: '#fff', border: '1px solid #E2E8F0', borderRadius: 14, padding: '22px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
    transition: 'box-shadow 0.2s, transform 0.2s',
    position: 'relative', overflow: 'hidden',
  }}
    onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
    onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
      <div style={{ width: 44, height: 44, borderRadius: 11, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon size={20} color={iconColor} />
      </div>
      {trend && (
        <span style={{
          display: 'flex', alignItems: 'center', gap: 3, fontSize: 12, fontWeight: 600,
          color: trend === 'up' ? '#059669' : trend === 'down' ? '#DC2626' : '#64748B',
          padding: '3px 8px', borderRadius: 5,
          background: trend === 'up' ? '#D1FAE5' : trend === 'down' ? '#FEE2E2' : '#F1F5F9',
        }}>
          {trend === 'up' ? <ArrowUpRight size={12} /> : trend === 'down' ? <ArrowDownRight size={12} /> : <Minus size={10} />}
          {sub}
        </span>
      )}
    </div>
    <div style={{ fontFamily: 'Outfit,sans-serif', fontSize: 30, fontWeight: 800, color: '#0F172A', lineHeight: 1.1, marginBottom: 4 }}>
      {typeof value === 'number' ? value.toLocaleString() : value}
    </div>
    <div style={{ fontSize: 13, color: '#64748B', fontWeight: 500 }}>{label}</div>
  </div>
);

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [selectedTimeframe, setSelectedTimeframe] = useState('month');
  const [overview, setOverview] = useState<{ totalUsers: number; counsellors: number; students: number; upcomingAppointments: number } | null>(null);
  const [counsellors, setCounsellors] = useState<Array<{ _id: string; email: string; name?: string; campus?: string }>>([]);
  const [campus, setCampus] = useState<Array<{ campus: string; counsellors: number }>>([]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 60);
    fetch(`${apiConfig.endpoints.admin}/overview`).then(r => r.ok ? r.json() : null).then(d => { if (d) setOverview(d); }).catch(() => { });
    fetch(apiConfig.endpoints.counsellors).then(r => r.ok ? r.json() : []).then(d => { if (Array.isArray(d)) setCounsellors(d); }).catch(() => { });
    fetch(`${apiConfig.endpoints.admin}/campus-breakdown`).then(r => r.ok ? r.json() : []).then(d => { if (Array.isArray(d)) setCampus(d); }).catch(() => { });
  }, []);

  const cardStyle = (delay = 0): React.CSSProperties => ({
    background: '#fff', border: '1px solid #E2E8F0', borderRadius: 14,
    padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
    position: 'relative', overflow: 'hidden',
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(12px)',
    transition: `opacity 0.5s ease ${delay}s, transform 0.5s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  const sectionHead = (title: string, icon: React.ReactNode) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: '#ECFDF9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
      <h3 style={{ fontFamily: 'Outfit,sans-serif', fontSize: 15, fontWeight: 700, color: '#0F172A', margin: 0 }}>{title}</h3>
    </div>
  );

  const getTrendBadge = (trend: string) => {
    const cfg = trend === 'up'
      ? { icon: <ArrowUpRight size={11} />, color: '#DC2626', bg: '#FEE2E2', label: 'Rising' }
      : trend === 'down'
        ? { icon: <ArrowDownRight size={11} />, color: '#059669', bg: '#D1FAE5', label: 'Declining' }
        : { icon: <Minus size={10} />, color: '#64748B', bg: '#F1F5F9', label: 'Stable' };
    return (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, padding: '2px 7px', borderRadius: 5, background: cfg.bg, color: cfg.color, fontSize: 11, fontWeight: 600 }}>
        {cfg.icon}{cfg.label}
      </span>
    );
  };

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F7F8FC' }}>
      {/* Top Nav Bar */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #E2E8F0',
        padding: '0 32px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 60,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: BRAND, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShieldCheck size={18} color="white" />
          </div>
          <div>
            <span style={{ fontFamily: 'Outfit,sans-serif', fontSize: 16, fontWeight: 800, color: '#0F172A', letterSpacing: '-0.2px' }}>Analytics Dashboard</span>
            <span style={{ fontSize: 12, color: '#94A3B8', marginLeft: 10, fontWeight: 500 }}>Mastishk Setu · Admin</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* Timeframe selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 8, border: '1px solid #E2E8F0', background: '#FAFAFA', fontSize: 13, color: '#374151' }}>
            <Filter size={13} color="#64748B" />
            <select value={selectedTimeframe} onChange={e => setSelectedTimeframe(e.target.value)}
              style={{ border: 'none', background: 'transparent', fontSize: 13, color: '#374151', fontWeight: 500, outline: 'none' }}>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
          </div>
          <button style={{
            display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px',
            borderRadius: 8, background: BRAND, border: 'none', color: '#fff',
            fontSize: 13, fontWeight: 600,
            boxShadow: '0 2px 8px rgba(12,92,82,0.25)',
            transition: 'background 0.2s',
          }}
            onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = '#0A4E45'}
            onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = BRAND}
          >
            <Download size={13} /> Export Report
          </button>
          <button
            onClick={handleLogout}
            style={{
              display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px',
              borderRadius: 8, background: '#fff', border: '1px solid #FECACA', color: '#DC2626',
              fontSize: 13, fontWeight: 600,
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#FEE2E2'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#fff'; }}
          >
            <LogOut size={13} /> Logout
          </button>
        </div>
      </div>

      {/* Page Content */}
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: '32px 28px', display: 'flex', flexDirection: 'column', gap: 24 }}>

        {/* Page Title */}
        <div style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.5s ease', }}>
          <h1 style={{ fontFamily: 'Outfit,sans-serif', fontSize: 26, fontWeight: 800, color: '#0F172A', margin: '0 0 4px 0', letterSpacing: '-0.4px' }}>Mental Health Analytics</h1>
          <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>Real-time overview of campus mental health activity and trends.</p>
        </div>

        {/* Key Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px,1fr))', gap: 16 }}>
          <MetricCard icon={Users} value={overview?.totalUsers ?? mockAnalytics.totalUsers} label="Total Registered Users" iconBg="#EFF6FF" iconColor="#1B6CA8" trend="up" sub="+12% vs last month" />
          <MetricCard icon={UserCheck} value={overview?.counsellors ?? 0} label="Active Counsellors" iconBg="#ECFDF9" iconColor={BRAND} trend="stable" sub="No change" />
          <MetricCard icon={Eye} value={overview?.students ?? 0} label="Enrolled Students" iconBg="#FEF3C7" iconColor="#D97706" trend="up" sub="+8% this month" />
          <MetricCard icon={AlertCircle} value={overview?.upcomingAppointments ?? 0} label="Upcoming Appointments" iconBg="#FEE2E2" iconColor="#DC2626" trend={null} sub="" />
        </div>

        {/* Charts Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

          {/* Top Concerns */}
          <div style={cardStyle(0.1)}>
            {sectionHead('Top Reported Concerns', <BarChart3 size={16} color={BRAND} />)}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {mockAnalytics.topConcerns.map((c, i) => {
                const pct = Math.round((c.count / 700) * 100);
                const colors = [BRAND, '#1B6CA8', '#D97706', '#DC2626', '#7C3AED'];
                return (
                  <div key={i}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: '#374151' }}>{c.concern}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        {getTrendBadge(c.trend)}
                        <span style={{ fontSize: 13, fontWeight: 700, color: '#0F172A', minWidth: 28, textAlign: 'right' }}>{c.count}</span>
                      </div>
                    </div>
                    <div style={{ height: 6, borderRadius: 999, background: '#F1F5F9', overflow: 'hidden' }}>
                      <div style={{ height: '100%', borderRadius: 999, width: `${pct}%`, background: colors[i], transition: 'width 1s ease' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Trend Chart */}
          <div style={cardStyle(0.15)}>
            {sectionHead('Weekly Mood Trends', <TrendingUp size={16} color={BRAND} />)}
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={mockAnalytics.weeklyTrends} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="gAnx" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#DC2626" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#DC2626" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gDep" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1B6CA8" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#1B6CA8" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gStr" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={BRAND} stopOpacity={0.15} />
                    <stop offset="95%" stopColor={BRAND} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#CBD5E1', fontSize: 11 }} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Area type="monotone" dataKey="anxiety" stroke="#DC2626" strokeWidth={2} fill="url(#gAnx)" dot={false} name="Anxiety" />
                <Area type="monotone" dataKey="depression" stroke="#1B6CA8" strokeWidth={2} fill="url(#gDep)" dot={false} name="Depression" />
                <Area type="monotone" dataKey="stress" stroke={BRAND} strokeWidth={2} fill="url(#gStr)" dot={false} name="Stress" />
              </AreaChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', gap: 16, marginTop: 12, paddingTop: 12, borderTop: '1px solid #F1F5F9' }}>
              {[{ l: 'Anxiety', c: '#DC2626' }, { l: 'Depression', c: '#1B6CA8' }, { l: 'Stress', c: BRAND }].map(x => (
                <div key={x.l} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#64748B', fontWeight: 500 }}>
                  <div style={{ width: 20, height: 2.5, borderRadius: 2, background: x.c }} />{x.l}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 20 }}>

          {/* Campus Breakdown + Recommendations */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={cardStyle(0.2)}>
              {sectionHead('Campus-wise Counsellors', <MapPin size={16} color={BRAND} />)}
              {campus.length === 0 ? (
                <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>No campus data available yet.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {campus.map((item, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderRadius: 9, background: '#F8FAFC', border: '1px solid #F1F5F9' }}>
                      <span style={{ fontSize: 14, fontWeight: 600, color: '#374151' }}>{item.campus}</span>
                      <span style={{ fontSize: 13, color: BRAND, fontWeight: 700 }}>{item.counsellors} counsellors</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div style={{ ...cardStyle(0.25), background: '#FFFBEB', borderColor: '#FDE68A' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, fontFamily: 'Outfit,sans-serif', fontSize: 14, fontWeight: 700, color: '#92400E' }}>
                <Activity size={16} color="#D97706" /> Recommended Actions
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, color: '#78350F', fontSize: 13, lineHeight: 2 }}>
                <li>Increase counsellor availability during exam periods</li>
                <li>Launch peer support program for North Campus</li>
                <li>Introduce anxiety management workshops</li>
                <li>Review and update crisis response protocols</li>
              </ul>
            </div>
          </div>

          {/* Registered Counsellors Table */}
          <div style={cardStyle(0.25)}>
            {sectionHead('Registered Counsellors', <Users size={16} color={BRAND} />)}
            {counsellors.length === 0 ? (
              <p style={{ fontSize: 13, color: '#94A3B8' }}>No counsellors registered yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {/* Table header */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr auto', gap: 12, padding: '8px 12px', background: '#F8FAFC', borderRadius: '8px 8px 0 0', borderBottom: '1px solid #E2E8F0' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Name</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Campus</span>
                </div>
                {counsellors.slice(0, 8).map((c, i) => (
                  <div key={c._id} style={{
                    display: 'grid', gridTemplateColumns: '1fr 1.5fr auto', gap: 12,
                    padding: '11px 12px',
                    borderBottom: i < counsellors.slice(0, 8).length - 1 ? '1px solid #F1F5F9' : 'none',
                    transition: 'background 0.15s ease',
                  }}
                    onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = '#F8FAFC'}
                    onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = 'transparent'}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 30, height: 30, borderRadius: '50%', background: `hsl(${(i * 47 + 160) % 360}, 50%, 92%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: `hsl(${(i * 47 + 160) % 360}, 50%, 35%)`, flexShrink: 0 }}>
                        {(c.name || c.email)[0].toUpperCase()}
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 600, color: '#0F172A' }}>{c.name || c.email.split('@')[0]}</span>
                    </div>
                    <span style={{ fontSize: 12, color: '#64748B', alignSelf: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.email}</span>
                    <span style={{ fontSize: 12, color: '#64748B', alignSelf: 'center' }}>{c.campus || '—'}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};