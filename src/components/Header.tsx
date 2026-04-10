import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, User, Shield, MoreHorizontal, ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import logo from './logo.jpg';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, currentLanguage, setLanguage, languages } = useLanguage();
  const { user, logout } = useAuth();
  const location = useLocation();
  const isLogin = location.pathname === '/login';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdowns when route changes
  useEffect(() => {
    setIsMenuOpen(false);
    setIsLanguageOpen(false);
    setIsMoreOpen(false);
  }, [location.pathname]);

  const primaryNav = [
    { to: '/', label: t('nav.home') },
    { to: '/resources', label: t('nav.resources') },
    { to: '/relaxation', label: t('nav.relaxation') },
    { to: '/ai-support', label: t('nav.chat') },
    { to: '/counselors', label: t('nav.counselors') },
  ];
  const moreNav = [
    { to: '/peer-forum', label: t('nav.forum') },
    { to: '/games', label: 'Games' },
    { to: '/redeem', label: 'Redeem' },
  ];

  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 group ${
      isActive
        ? 'text-indigo-600 bg-indigo-50'
        : 'text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/60'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-xl shadow-lg shadow-indigo-500/5 border-b border-white/60'
          : 'bg-white/95 backdrop-blur-sm shadow-sm'
      }`}
    >
      {/* Top gradient line */}
      <div className="h-0.5 w-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo and Site Name */}
          <Link to="/" className="flex items-center group" onClick={() => setIsMenuOpen(false)}>
            <div className="relative flex-shrink-0 flex items-center gap-2.5">
              {/* Gradient ring around logo */}
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-indigo-500 to-cyan-400 rounded-full opacity-75 group-hover:opacity-100 transition-opacity blur-[1px]" />
                <img
                  src={logo}
                  alt="Mastishk Setu Logo"
                  className="relative w-9 h-9 rounded-full object-cover border-2 border-white"
                />
              </div>
              <div>
                <h1 className="text-lg font-bold leading-none" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                    Mastishk
                  </span>
                  <span className="text-gray-800"> Setu</span>
                </h1>
                <p className="text-[10px] text-gray-400 leading-none font-medium tracking-wide">MENTAL WELLNESS</p>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          {!isLogin && (
            <nav className="hidden md:flex items-center gap-1">
              {primaryNav.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.to === '/'} className={getNavLinkClass}>
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {/* Animated underline */}
                      <span className={`absolute bottom-1 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-300 ${isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`} />
                    </>
                  )}
                </NavLink>
              ))}

              {/* More dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsMoreOpen(v => !v)}
                  className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/60 transition-all duration-200"
                >
                  <MoreHorizontal size={15} />
                  More
                  <ChevronDown size={13} className={`transition-transform duration-200 ${isMoreOpen ? 'rotate-180' : ''}`} />
                </button>
                {isMoreOpen && (
                  <div className="absolute right-0 mt-2 w-44 rounded-xl shadow-xl bg-white/90 backdrop-blur-lg border border-white/60 overflow-hidden animate-fade-in">
                    {moreNav.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onClick={() => setIsMoreOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center px-4 py-2.5 text-sm transition-colors ${
                            isActive
                              ? 'text-indigo-600 bg-indigo-50 font-medium'
                              : 'text-gray-700 hover:bg-indigo-50 hover:text-indigo-600'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            </nav>
          )}

          {/* Right side controls (Desktop) */}
          {!isLogin && (
            <div className="hidden md:flex items-center gap-3">
              {/* Language Selector */}
              <div className="relative">
                <button
                  onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/60 transition-all duration-200"
                >
                  <Globe size={15} className="text-indigo-400" />
                  <span>{languages.find(l => l.code === currentLanguage)?.nativeName}</span>
                  <ChevronDown size={13} className={`transition-transform duration-200 ${isLanguageOpen ? 'rotate-180' : ''}`} />
                </button>
                {isLanguageOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-xl shadow-xl bg-white/90 backdrop-blur-lg border border-white/60 overflow-hidden animate-fade-in">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => { setLanguage(lang.code); setIsLanguageOpen(false); }}
                        className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                          currentLanguage === lang.code
                            ? 'text-indigo-600 bg-indigo-50 font-medium'
                            : 'text-gray-700 hover:bg-indigo-50 hover:text-indigo-600'
                        }`}
                      >
                        {lang.nativeName}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* User Menu */}
              {user ? (
                <div className="flex items-center gap-2">
                  {user.role === 'admin' && (
                    <Link
                      to="/admin/dashboard"
                      className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-purple-600 hover:bg-purple-50 transition-all duration-200"
                    >
                      <Shield size={15} />
                      <span>Admin</span>
                    </Link>
                  )}
                  <button
                    onClick={logout}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 border border-gray-200 hover:border-red-200 transition-all duration-200"
                  >
                    <User size={15} />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="relative flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white overflow-hidden group"
                  style={{ background: 'linear-gradient(135deg, #4f46e5, #06b6d4)' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <User size={15} className="relative z-10" />
                  <span className="relative z-10">Sign In</span>
                </Link>
              )}
            </div>
          )}

          {/* Mobile menu button */}
          {!isLogin && (
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-lg text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200"
              >
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          )}
        </div>

        {/* Mobile Navigation */}
        {!isLogin && isMenuOpen && (
          <div className="md:hidden border-t border-gray-100 animate-slide-up">
            <div className="px-2 pt-3 pb-4 space-y-1">
              {[...primaryNav, ...moreNav].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center w-full px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-indigo-600 bg-indigo-50 font-semibold'
                        : 'text-gray-700 hover:text-indigo-600 hover:bg-indigo-50/60'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-2 border-t border-gray-100">
                {user ? (
                  <button
                    onClick={() => { logout(); setIsMenuOpen(false); }}
                    className="flex items-center gap-2 w-full px-4 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-all"
                  >
                    <User size={15} /> Logout
                  </button>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-2 w-full px-4 py-2.5 rounded-lg text-sm font-semibold text-white"
                    style={{ background: 'linear-gradient(135deg, #4f46e5, #06b6d4)' }}
                  >
                    <User size={15} /> Sign In
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};