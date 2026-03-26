import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Language } from '@/lib/translations';
import { Search, Menu, X, BookOpen, Globe } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  searchQuery: string;
  onSearch: (q: string) => void;
}

export default function Navbar({ currentPage, onNavigate, searchQuery, onSearch }: NavbarProps) {
  const { t, lang, setLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  const langLabels: Record<Language, string> = { id: '🇮🇩 Indonesia', en: '🇬🇧 English', ar: '🇸🇦 العربية' };

  const navItems = [
    { key: 'home', label: t('home') },
    { key: 'library', label: t('library') },
    { key: 'admin', label: t('admin') },
  ];

  const handleNav = (page: string) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <nav className="gradient-nav sticky top-0 z-50" style={{ boxShadow: 'var(--shadow-nav)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => handleNav('home')} className="flex items-center gap-2 group">
            <BookOpen className="w-7 h-7 text-primary-foreground transition-transform group-hover:scale-110" />
            <span className="text-xl font-bold text-primary-foreground tracking-tight">{t('siteName')}</span>
          </button>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder={t('search')}
                value={searchQuery}
                onChange={(e) => {
                  onSearch(e.target.value);
                  if (e.target.value) onNavigate('search');
                }}
                className="w-full pl-10 pr-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30 backdrop-blur-sm text-sm"
              />
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNav(item.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  currentPage === item.key
                    ? 'bg-primary-foreground/20 text-primary-foreground'
                    : 'text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10'
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Language Picker */}
            <div className="relative ml-2">
              <button
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-all"
              >
                <Globe className="w-4 h-4" />
                <span className="hidden lg:inline">{langLabels[lang]}</span>
              </button>
              {showLangDropdown && (
                <div className="absolute right-0 mt-2 w-44 rounded-xl bg-card shadow-lg border border-border overflow-hidden animate-fade-in">
                  {(Object.keys(langLabels) as Language[]).map((l) => (
                    <button
                      key={l}
                      onClick={() => { setLang(l); setShowLangDropdown(false); }}
                      className={`w-full px-4 py-2.5 text-left text-sm hover:bg-muted transition-colors ${lang === l ? 'bg-muted font-semibold text-foreground' : 'text-foreground/70'}`}
                    >
                      {langLabels[l]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            {/* Mobile Search */}
            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder={t('search')}
                value={searchQuery}
                onChange={(e) => {
                  onSearch(e.target.value);
                  if (e.target.value) onNavigate('search');
                }}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30 text-sm"
              />
            </div>
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNav(item.key)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all mb-1 ${
                  currentPage === item.key
                    ? 'bg-primary-foreground/20 text-primary-foreground'
                    : 'text-primary-foreground/70 hover:bg-primary-foreground/10'
                }`}
              >
                {item.label}
              </button>
            ))}
            {/* Mobile Language */}
            <div className="flex gap-2 mt-2 px-2">
              {(Object.keys(langLabels) as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => { setLang(l); }}
                  className={`flex-1 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    lang === l
                      ? 'bg-primary-foreground/20 text-primary-foreground'
                      : 'text-primary-foreground/50 hover:bg-primary-foreground/10'
                  }`}
                >
                  {langLabels[l]}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
