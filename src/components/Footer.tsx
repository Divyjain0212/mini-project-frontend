import React from 'react';
import { Heart, Phone, Mail, MapPin, Globe, ArrowUpRight } from 'lucide-react';
import logo from './logo.jpg';

const quickLinks = [
  { href: '/resources', label: 'Resources' },
  { href: '/ai-support', label: 'AI Support Chat' },
  { href: '/peer-forum', label: 'Peer Forum' },
  { href: '/counselors', label: 'Find Counselors' },
  { href: '/relaxation', label: 'Relaxation Tools' },
];

const helpItems = [
  { icon: Phone, text: 'Crisis: 022-27546669' },
  { icon: Phone, text: 'Campus: +91-9876543200' },
  { icon: Mail, text: 'support@mastishksetu.org' },
  { icon: MapPin, text: 'Student Support Center' },
];

const langs = ['English', 'हिन्दी', 'বাংলা', 'తెలుగు'];

export const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden" style={{ background: 'linear-gradient(170deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)' }}>
      {/* Top gradient line */}
      <div className="h-px w-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-500" />

      

      {/* Background orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-5 animate-float-slow pointer-events-none"
        style={{ background: 'radial-gradient(circle, #818cf8, transparent 70%)' }} />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full opacity-5 animate-float pointer-events-none"
        style={{ background: 'radial-gradient(circle, #67e8f9, transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative">
                <div className="absolute -inset-0.5 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 opacity-80 blur-[1px]" />
                <img src={logo} alt="Mastishk Setu Logo" className="relative w-10 h-10 rounded-full object-cover border-2 border-slate-900" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg leading-none" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Mastishk</span> Setu
                </h3>
                <p className="text-slate-500 text-[10px] font-semibold tracking-widest uppercase mt-0.5">Mental Wellness</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering Indian college students with culturally-aware, accessible mental health support.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest" style={{ fontFamily: 'Outfit, sans-serif' }}>Quick Access</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-200">
                      <ArrowUpRight size={12} className="text-indigo-400" />
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest" style={{ fontFamily: 'Outfit, sans-serif' }}>Get Help</h4>
            <ul className="space-y-3">
              {helpItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <li key={i} className="flex items-center gap-2.5 text-sm text-slate-400">
                    <div className="w-7 h-7 rounded-lg bg-indigo-500/15 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                      <Icon size={13} className="text-indigo-400" />
                    </div>
                    <span>{item.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest" style={{ fontFamily: 'Outfit, sans-serif' }}>Community</h4>
            <div className="space-y-4">
              <div>
                <p className="text-slate-400 text-sm mb-2.5 font-medium">Available in:</p>
                <div className="flex flex-wrap gap-1.5">
                  {langs.map((lang) => (
                    <span
                      key={lang}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold text-indigo-300 border border-indigo-500/30 bg-indigo-500/10"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-slate-400 text-sm">
                <div className="w-7 h-7 rounded-lg bg-cyan-500/15 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                  <Globe size={13} className="text-cyan-400" />
                </div>
                Multi-campus support
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Heart size={15} className="text-rose-400" />
            <p className="text-slate-400 text-sm">Made with care for Indian college students</p>
          </div>
          <div className="text-center">
            <p className="text-slate-500 text-xs">
              © 2026 Mastishk Setu · Open Source Mental Health Platform
            </p>
            <p className="text-slate-600 text-xs mt-0.5">
              Privacy First · Culturally Sensitive · Always Confidential
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};