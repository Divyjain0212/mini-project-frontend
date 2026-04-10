import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Smile, Meh, Frown, AlertCircle, Bot, UserPlus, Star, Flame, Calendar, TrendingUp, Award, Heart, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';
import MoodDetector from './MoodDetector';
import { apiConfig } from '../utils/apiConfig';

const mockMoodHistory: { day: string; mood: number }[] = [];
const moodLevels: Record<number, string> = { 1: 'Low', 2: 'Okay', 3: 'Good' };

const moodOptions = [
  { key: 'Happy', icon: Smile, label: 'Good', bg: '#D1FAE5', border: '#6EE7B7', icon_color: '#059669', bar: '#059669' },
  { key: 'Okay', icon: Meh, label: 'Okay', bg: '#FEF3C7', border: '#FCD34D', icon_color: '#D97706', bar: '#D97706' },
  { key: 'Sad', icon: Frown, label: 'Low', bg: '#DBEAFE', border: '#93C5FD', icon_color: '#2563EB', bar: '#3B82F6' },
  { key: 'Angry', icon: AlertCircle, label: 'Stressed', bg: '#FEE2E2', border: '#FCA5A5', icon_color: '#DC2626', bar: '#EF4444' },
];

const BRAND = '#0C5C52';
const BRAND_LIGHT = '#ECFDF9';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 8, padding: '8px 12px', fontSize: 13, color: '#374151', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <p style={{ color: BRAND, fontWeight: 700, marginBottom: 2, margin: '0 0 4px 0' }}>{label}</p>
        <p style={{ margin: 0 }}>Mood: <strong>{moodLevels[payload[0].value as number] || payload[0].value}</strong></p>
      </div>
    );
  }
  return null;
};

const StatCard = ({ icon: Icon, value, label, color, bg }: { icon: any; value: number | string; label: string; color: string; bg: string }) => (
  <div style={{
    background: '#fff', border: '1px solid #E2E8F0', borderRadius: 12, padding: '20px',
    display: 'flex', alignItems: 'center', gap: 16,
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
    transition: 'box-shadow 0.2s ease, transform 0.2s ease',
  }}
    onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
    onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; }}
  >
    <div style={{ width: 48, height: 48, borderRadius: 12, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <Icon size={22} color={color} />
    </div>
    <div>
      <div style={{ fontSize: 24, fontWeight: 800, color: '#0F172A', fontFamily: 'Outfit,sans-serif', lineHeight: 1.1 }}>{value}</div>
      <div style={{ fontSize: 13, color: '#64748B', fontWeight: 500, marginTop: 2 }}>{label}</div>
    </div>
  </div>
);

const StudentDashboard = () => {
  const { user, token } = useAuth();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [appointments, setAppointments] = useState<Array<{ _id: string; date: string; time: string; counsellor?: { email: string; name?: string }; status?: string }>>([]);
  const [points, setPoints] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [history, setHistory] = useState<{ day: string; mood: number }[]>(mockMoodHistory);

  useEffect(() => {
    const s1 = setTimeout(() => toast.success("Time for your weekly wellness check-in!", { icon: '📋', duration: 5000 }), 3500);
    const s2 = setTimeout(() => toast('"You don\'t have to be positive all the time. It\'s perfectly okay to feel sad." — Lori Deschene', { icon: '💬', duration: 6000 }), 11000);
    return () => { clearTimeout(s1); clearTimeout(s2); };
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await axios.get(`${apiConfig.endpoints.appointments}/me`, token ? { headers: { Authorization: `Bearer ${token}` } } : undefined);
        const upcoming = data
          .filter((a: any) => {
            const d = new Date(a.date); const today = new Date();
            if (d.toDateString() === today.toDateString()) {
              const [time, period] = (a.time || '00:00 AM').split(' ');
              const [h, m] = time.split(':').map(Number);
              let h24 = h;
              if (period === 'PM' && h !== 12) h24 += 12;
              if (period === 'AM' && h === 12) h24 = 0;
              const dt = new Date(d); dt.setHours(h24, m, 0, 0);
              return dt >= today;
            }
            return d > today;
          })
          .sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime())
          .slice(0, 5);
        setAppointments(upcoming);
      } catch { }
    };
    if (token) load();
  }, [token]);

  const cancelAppointment = async (id: string) => {
    if (!window.confirm('Cancel this appointment?')) return;
    try {
      await axios.delete(`${apiConfig.endpoints.appointments}/${id}`, token ? { headers: { Authorization: `Bearer ${token}` } } : undefined);
      setAppointments(prev => prev.filter(a => a._id !== id));
      toast.success('Appointment cancelled.');
    } catch { toast.error('Could not cancel. Please try again.'); }
  };

  const handleMoodSelect = async (mood: string) => {
    setSelectedMood(mood);
    try {
      const { data } = await axios.post(apiConfig.endpoints.moods, { mood, intensity: 5, source: 'self' }, token ? { headers: { Authorization: `Bearer ${token}` } } : undefined);
      if (data?.gamification) { setPoints(data.gamification.points); setStreak(data.gamification.streakCount); }
      const stats = await axios.get(`${apiConfig.endpoints.moods}/stats`, token ? { headers: { Authorization: `Bearer ${token}` } } : undefined);
      if (stats?.data) { setHistory(stats.data.history7d || []); setPoints(stats.data.points || 0); setStreak(stats.data.streakCount || 0); }
    } catch { }
  };

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await axios.get(`${apiConfig.endpoints.moods}/stats`, token ? { headers: { Authorization: `Bearer ${token}` } } : undefined);
        setHistory(data.history7d || []); setPoints(data.points || 0); setStreak(data.streakCount || 0);
      } catch { }
    };
    load();
  }, []);

  const userName = user?.name||user?.email?.split('@')[0] || 'there';
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const sCard: React.CSSProperties = {
    background: '#fff', border: '1px solid #E2E8F0', borderRadius: 14,
    padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
  };

  const sectionTitle = (icon: React.ReactNode, title: string) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: BRAND_LIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        {icon}
      </div>
      <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: 16, fontWeight: 700, color: '#0F172A', margin: 0 }}>{title}</h2>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#F7F8FC' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>

        {/* Welcome Header */}
        <div style={{ marginBottom: 28, animation: 'slide-up 0.5s ease forwards' }}>
          <p style={{ fontSize: 14, color: '#64748B', margin: '0 0 4px 0', fontWeight: 500 }}>{greeting},</p>
          <h1 style={{ fontFamily: 'Outfit,sans-serif', fontSize: 32, fontWeight: 800, color: '#0F172A', margin: '0 0 6px 0', letterSpacing: '-0.5px' }}>
            {userName} 👋
          </h1>
          <p style={{ fontSize: 15, color: '#64748B', margin: 0 }}>How are you feeling today? Let's track your wellbeing.</p>
        </div>

        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px,1fr))', gap: 14, marginBottom: 24 }}>
          <StatCard icon={Star} value={points} label="Wellness Points" color="#D97706" bg="#FEF3C7" />
          <StatCard icon={Flame} value={streak} label="Day Streak" color="#EA580C" bg="#FFF7ED" />
          <StatCard icon={Calendar} value={appointments.length} label="Upcoming Sessions" color={BRAND} bg={BRAND_LIGHT} />
          <StatCard icon={Heart} value="72%" label="Wellness Score" color="#DC2626" bg="#FEE2E2" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
          {/* Main Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Mood Check-in */}
            <div style={sCard}>
              {sectionTitle(<Smile size={16} color={BRAND} />, 'Daily Mood Check-in')}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
                {moodOptions.map((m) => {
                  const Icon = m.icon;
                  const selected = selectedMood === m.key;
                  return (
                    <button key={m.key} onClick={() => handleMoodSelect(m.key)} style={{
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                      padding: '16px 8px', borderRadius: 10,
                      border: selected ? `2px solid ${m.icon_color}` : '1.5px solid #E2E8F0',
                      background: selected ? m.bg : '#FAFAFA',
                      transition: 'all 0.2s ease',
                      transform: selected ? 'translateY(-2px)' : 'none',
                      boxShadow: selected ? `0 4px 12px ${m.icon_color}28` : 'none',
                    }}>
                      <Icon size={28} color={m.icon_color} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: selected ? m.icon_color : '#64748B' }}>{m.label}</span>
                      {selected && <CheckCircle size={12} color={m.icon_color} />}
                    </button>
                  );
                })}
              </div>
              {selectedMood && (
                <div style={{ marginTop: 14, padding: '10px 14px', borderRadius: 8, background: BRAND_LIGHT, border: `1px solid ${BRAND}22`, color: BRAND, fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle size={14} /> Mood recorded. Keep checking in daily to track your progress.
                </div>
              )}
            </div>

            {/* Weekly Screening Banner */}
            <div style={{ borderRadius: 14, padding: '24px 28px', background: BRAND, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: -20, right: -20, width: 140, height: 140, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
              <div style={{ position: 'absolute', bottom: -30, right: 60, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
              <div style={{ position: 'relative' }}>
                <span style={{ display: 'inline-block', padding: '3px 10px', borderRadius: 6, background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.9)', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 }}>
                  PHQ-9 Screening
                </span>
                <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: 20, fontWeight: 700, color: '#fff', margin: '0 0 8px 0' }}>Weekly Wellness Check-in</h2>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14, lineHeight: 1.65, margin: '0 0 18px 0', maxWidth: 420 }}>
                  Take our weekly confidential mental health screening. Early awareness helps — your responses are private and secure.
                </p>
                <a href="https://quiz.theliven.com/en/5760_ogiw5/quiz?utm_source=google&utm_source_res=google&account=chesmint&utm_medium=display&utm_campaign=23005934627&utm_device=m&placement=&utm_creative=773355798399&campaign_name=5993_Search_General_w2w_Purch-GTM_WW-bl_AllSemantic_anxt-mpf_1009_YAR&adset_name=MC_Discovery_Top28_allG_25-65+_allL_TopCreo_anxt-mpf_Top-3_1009&matchtype="
                  target="_blank" rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    padding: '10px 20px', borderRadius: 8,
                    background: '#ffffff', color: BRAND,
                    fontWeight: 700, fontSize: 14, textDecoration: 'none',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-1px)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 4px 16px rgba(0,0,0,0.2)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)'; }}
                >
                  Begin Screening →
                </a>
              </div>
            </div>

            {/* Mood History Chart */}
            <div style={sCard}>
              {sectionTitle(<TrendingUp size={16} color={BRAND} />, 'Your Mood — Last 7 Days')}
              {history.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '32px 0', color: '#94A3B8', fontSize: 14 }}>
                  No mood data yet. Check in daily to see your trends here.
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={history} barSize={24}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8', fontWeight: 500 }} />
                    <YAxis ticks={[1, 2, 3]} tickFormatter={v => moodLevels[v] || v} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#CBD5E1' }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="mood" radius={[6, 6, 0, 0]}>
                      {history.map((_, i) => (
                        <Cell key={`cell-${i}`} fill={[BRAND][i % 7]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* Emotion Detector */}
            <div><MoodDetector /></div>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

            {/* Upcoming Appointments */}
            <div style={sCard}>
              {sectionTitle(<Calendar size={15} color={BRAND} />, 'Upcoming Sessions')}
              {appointments.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <Calendar size={32} color="#CBD5E1" style={{ margin: '0 auto 8px' }} />
                  <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>No upcoming sessions</p>
                  <Link to="/counselors" style={{ fontSize: 13, color: BRAND, fontWeight: 600, textDecoration: 'none', marginTop: 8, display: 'inline-block' }}>Browse counsellors →</Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {appointments.map(a => (
                    <div key={a._id} style={{ padding: '12px', borderRadius: 10, border: '1px solid #E2E8F0', background: '#FAFAFA' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: '#0F172A' }}>
                            {new Date(a.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })} · {a.time}
                          </div>
                          <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>
                            {a.counsellor?.name || a.counsellor?.email || 'Assigned counsellor'}
                          </div>
                        </div>
                        <button onClick={() => cancelAppointment(a._id)} style={{
                          fontSize: 11, padding: '3px 8px', borderRadius: 5,
                          background: '#FEE2E2', border: '1px solid #FECACA',
                          color: '#DC2626', fontWeight: 600, flexShrink: 0,
                          transition: 'background 0.2s',
                        }}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Access */}
            <div style={sCard}>
              {sectionTitle(<Award size={15} color={BRAND} />, 'Quick Access')}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { to: '/ai-support', icon: Bot, title: 'AI Support Chat', sub: 'Available 24/7 — anonymous', color: BRAND, bg: BRAND_LIGHT },
                  { to: '/counselors', icon: UserPlus, title: 'Find a Counsellor', sub: 'Book a confidential session', color: '#1B6CA8', bg: '#EFF6FF' },
                ].map(item => (
                  <Link key={item.to} to={item.to} style={{ textDecoration: 'none' }}>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                      borderRadius: 10, border: '1.5px solid #E2E8F0', background: '#FAFAFA',
                      transition: 'all 0.2s ease',
                    }}
                      onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = item.color; el.style.background = item.bg; el.style.transform = 'translateY(-1px)'; }}
                      onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = '#E2E8F0'; el.style.background = '#FAFAFA'; el.style.transform = 'translateY(0)'; }}
                    >
                      <div style={{ width: 38, height: 38, borderRadius: 9, background: item.bg, border: `1px solid ${item.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <item.icon size={17} color={item.color} />
                      </div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: '#0F172A' }}>{item.title}</div>
                        <div style={{ fontSize: 12, color: '#64748B', marginTop: 1 }}>{item.sub}</div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Wellness tip */}
            <div style={{ borderRadius: 12, padding: '18px', background: '#FFFBEB', border: '1px solid #FDE68A' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#92400E', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                💡 Daily Tip
              </div>
              <p style={{ fontSize: 13, color: '#78350F', lineHeight: 1.65, margin: 0 }}>
                Try the 5-4-3-2-1 grounding technique: Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste. It helps with anxiety.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;