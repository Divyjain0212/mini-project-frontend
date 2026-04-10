import React, { useState } from 'react';
import { BookOpen, Video, FileText, ExternalLink, Search, SlidersHorizontal } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'video' | 'pdf' | 'interactive';
  category: 'anxiety' | 'depression' | 'stress' | 'relationships' | 'academics' | 'family';
  language: string;
  culturalContext: string;
  url: string;
}

const sampleResources: Resource[] = [
  {
    id: '1',
    title: 'TED-Ed: What is depression?',
    description: 'Coping strategies for students transitioning from rural to urban academic settings.',
    type: 'video',
    category: 'depression',
    language: 'en',
    culturalContext: 'Specifically for students from rural backgrounds adjusting to city college life.',
    url: 'https://www.youtube.com/watch?v=XiCrniLQGYc',
  },
  {
    id: '2',
    title: 'Building Better Mental Health - HelpGuide.org',
    description: 'Navigate friendships, romantic relationships, and family dynamics during college years.',
    type: 'article',
    category: 'relationships',
    language: 'en',
    culturalContext: 'Balances traditional values with modern college social dynamics.',
    url: 'https://www.helpguide.org/articles/mental-health/building-better-mental-health.htm',
  },
  {
    id: '3',
    title: 'Tips to Manage Anxiety and Stress - ADAA',
    description: 'Understanding anxiety beyond cultural misconceptions and seeking help.',
    type: 'article',
    category: 'anxiety',
    language: 'en',
    culturalContext: 'Addresses cultural stigma and promotes mental health awareness.',
    url: 'https://adaa.org/tips',
  },
  {
    id: '4',
    title: 'Guided Meditation for Stress Relief (Hindi)',
    description: '10-minute guided relaxation in Hindi to reduce stress and anxiety.',
    type: 'video',
    category: 'stress',
    language: 'hi',
    culturalContext: 'Simple Hindi instructions suitable for all levels.',
    url: 'https://www.youtube.com/watch?v=5ELrZ5QH8i4',
  },
  {
    id: '5',
    title: 'Study Motivation — 1 Hour LoFi (Instrumental)',
    description: 'Ambient focus music to help you study.',
    type: 'video',
    category: 'academics',
    language: 'en',
    culturalContext: 'Non-lyrical for universal comprehension.',
    url: 'https://www.youtube.com/watch?v=5qap5aO4i9A',
  },
];

const typeConfig = {
  video:       { icon: Video,    gradient: 'from-red-500 to-rose-500',    bg: 'bg-red-50',    badge: 'bg-red-100 text-red-700',    label: 'Video' },
  article:     { icon: FileText, gradient: 'from-blue-500 to-indigo-500', bg: 'bg-blue-50',   badge: 'bg-blue-100 text-blue-700',  label: 'Article' },
  pdf:         { icon: FileText, gradient: 'from-orange-500 to-amber-500',bg: 'bg-orange-50', badge: 'bg-orange-100 text-orange-700', label: 'Guide' },
  interactive: { icon: BookOpen, gradient: 'from-green-500 to-teal-500',  bg: 'bg-green-50',  badge: 'bg-green-100 text-green-700', label: 'Interactive' },
};

const langConfig: Record<string, string> = { en: 'English', hi: 'हिन्दी', bn: 'বাংলা', te: 'తెలుగు' };

export const ResourcesSection: React.FC = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');

  const categories = [
    { key: 'all', label: 'All Topics' },
    { key: 'anxiety', label: '😰 Anxiety' },
    { key: 'depression', label: '😔 Depression' },
    { key: 'stress', label: '🧘 Stress' },
    { key: 'relationships', label: '💛 Relationships' },
    { key: 'academics', label: '📚 Academics' },
    { key: 'family', label: '🏠 Family' },
  ];

  const types = [
    { key: 'all', label: 'All Formats' },
    { key: 'article', label: 'Articles' },
    { key: 'video', label: 'Videos' },
    { key: 'pdf', label: 'Guides' },
    { key: 'interactive', label: 'Interactive' },
  ];

  const filteredResources = sampleResources.filter(r =>
    (selectedCategory === 'all' || r.category === selectedCategory) &&
    (selectedType === 'all' || r.type === selectedType)
  );

  return (
    <section className="py-20" style={{ background: 'linear-gradient(135deg, #f0f4ff 0%, #f0fdf8 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-100 border border-indigo-200 text-indigo-700 text-sm font-semibold mb-4">
            <BookOpen size={14} />
            Curated Resources
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
            {t('resources.title')}
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            {t('resources.subtitle')}
          </p>
        </div>

        {/* Filters */}
        <div className="mb-10 space-y-4 animate-slide-up delay-100">
          <div className="flex flex-wrap gap-2 justify-center items-center">
            <span className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 mr-2">
              <SlidersHorizontal size={14} /> Topics:
            </span>
            {categories.map(cat => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === cat.key
                    ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-md shadow-indigo-200'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 justify-center items-center">
            <span className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 mr-2">
              <Search size={14} /> Format:
            </span>
            {types.map(type => (
              <button
                key={type.key}
                onClick={() => setSelectedType(type.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedType === type.key
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-200'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-emerald-300 hover:text-emerald-600 hover:bg-emerald-50'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {filteredResources.map((resource, idx) => {
            const cfg = typeConfig[resource.type] || typeConfig.article;
            const TypeIcon = cfg.icon;
            return (
              <a
                key={resource.id}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 overflow-hidden card-hover animate-slide-up"
                style={{ animationDelay: `${idx * 0.08 + 0.2}s` }}
              >
                {/* Top gradient bar by type */}
                <div className={`h-1 w-full bg-gradient-to-r ${cfg.gradient}`} />

                <div className="p-6">
                  {/* Type & Language row */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cfg.gradient} flex items-center justify-center shadow`}>
                        <TypeIcon size={15} className="text-white" />
                      </div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.badge}`}>
                        {cfg.label}
                      </span>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100">
                      {langConfig[resource.language] || resource.language.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-gray-900 mb-2 line-clamp-2 leading-snug group-hover:text-indigo-700 transition-colors" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    {resource.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2 leading-relaxed">
                    {resource.description}
                  </p>

                  <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 mb-4">
                    <p className="text-xs text-emerald-700 leading-relaxed">
                      <strong>🌿 Cultural Context:</strong> {resource.culturalContext}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-indigo-600 text-sm font-semibold">
                    <ExternalLink size={13} />
                    <span>Open Resource</span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {filteredResources.length === 0 && (
          <div className="text-center py-16 animate-fade-in">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <BookOpen size={28} className="text-gray-400" />
            </div>
            <p className="text-gray-500 font-medium">No resources found for the selected filters.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSelectedType('all'); }}
              className="mt-3 text-sm text-indigo-600 hover:text-indigo-700 font-semibold underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};