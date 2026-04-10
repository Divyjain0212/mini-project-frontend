import React from 'react';
import { Heart, Shield, Users, BookOpen, ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Heart,
      title: 'Culturally Aware',
      description: 'Mental health support designed for Indian students',
      gradient: 'from-rose-500 to-pink-500',
      bg: 'bg-rose-50',
    },
    {
      icon: Shield,
      title: 'Completely Private',
      description: 'Anonymous support with end-to-end privacy',
      gradient: 'from-indigo-500 to-violet-500',
      bg: 'bg-indigo-50',
    },
    {
      icon: Users,
      title: 'Peer Community',
      description: 'Connect with fellow students in safe spaces',
      gradient: 'from-cyan-500 to-blue-500',
      bg: 'bg-cyan-50',
    },
    {
      icon: BookOpen,
      title: 'Educational Resources',
      description: 'Learn about mental wellness in your language',
      gradient: 'from-emerald-500 to-teal-500',
      bg: 'bg-emerald-50',
    },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 animate-gradient"
        style={{
          background: 'linear-gradient(135deg, #312e81, #4f46e5, #0891b2, #065f46)',
          backgroundSize: '300% 300%',
        }}
      />

      {/* Decorative blobs — parallax via GSAP scrub */}
      <div
        data-gsap="orb"
        className="absolute top-[-80px] left-[-80px] w-80 h-80 rounded-full opacity-20 animate-float-slow"
        style={{ background: 'radial-gradient(circle, #a5b4fc, transparent 70%)' }}
      />
      <div
        data-gsap="orb"
        className="absolute bottom-[-60px] right-[-60px] w-96 h-96 rounded-full opacity-15 animate-float"
        style={{ background: 'radial-gradient(circle, #67e8f9, transparent 70%)', animationDelay: '-3s' }}
      />
      <div
        data-gsap="orb"
        className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full opacity-10 animate-float-slow"
        style={{ background: 'radial-gradient(circle, #6ee7b7, transparent 70%)', animationDelay: '-5s' }}
      />

      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-36">
        {/* Badge — spring pop-in */}
        <div className="flex justify-center mb-6">
          <div data-gsap="hero-badge" className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white text-sm font-medium">
            <Sparkles size={14} className="text-yellow-300" />
            <span>India's Mental Health Platform for Students</span>
          </div>
        </div>

        {/* Main heading — GSAP char-split entrance */}
        <div className="text-center">
          <h1
            data-gsap="hero-title"
            className="text-5xl md:text-7xl font-black mb-6 leading-tight text-white"
            style={{ fontFamily: 'Outfit, sans-serif', textShadow: '0 2px 20px rgba(0,0,0,0.2)' }}
          >
            {t('hero.title')}
          </h1>
          <p data-gsap="reveal" className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-indigo-100 leading-relaxed font-light">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/student-dashboard"
              data-gsap="hero-btn"
              className="group relative flex items-center gap-2 bg-white text-indigo-700 font-bold px-8 py-4 rounded-2xl text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              {t('hero.cta')}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              to="/ai-support"
              data-gsap="hero-btn"
              className="flex items-center gap-2 px-8 py-4 rounded-2xl text-lg font-semibold text-white border-2 border-white/30 hover:border-white/60 hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
            >
              <Sparkles size={18} className="text-yellow-300" />
              Talk to AI Now
            </Link>
          </div>
        </div>

        {/* Stats row — count-up on scroll */}
        <div className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto text-center">
          {[
            { label: 'Students Helped', value: '10K+', target: 10000, suffix: 'K+' },
            { label: 'Languages', value: '4+', target: 4, suffix: '+' },
            { label: 'Counselors', value: '50+', target: 50, suffix: '+' },
          ].map((stat) => (
            <div key={stat.label} data-gsap="stat" className="px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
              <div
                data-gsap="counter"
                data-target={stat.target}
                data-suffix={stat.suffix}
                className="text-2xl font-black text-white"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-indigo-200 font-medium mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature cards — below hero, on white BG */}
      <div className="relative bg-white pt-0">
        {/* Wave divider */}
        <div className="absolute top-0 left-0 right-0 h-16 overflow-hidden -translate-y-full pointer-events-none">
          <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0,64 L0,32 Q360,0 720,32 Q1080,64 1440,20 L1440,64 Z" fill="white" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group relative rounded-2xl p-6 bg-white border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-default animate-slide-up"
                  style={{ animationDelay: `${index * 0.1 + 0.4}s` }}
                >
                  {/* Gradient glow on hover */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon className="text-white" size={22} />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-1.5" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};