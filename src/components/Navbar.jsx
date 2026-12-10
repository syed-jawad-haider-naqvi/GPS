import React, { useState, useEffect } from 'react';
import { Menu, X, Heart, School, PhoneCall, Globe } from 'lucide-react';
import { donationDetails } from '../data/schoolData';
import { translations } from '../data/translations';

export default function Navbar({ onOpenDonate, language, onToggleLanguage }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = translations[language].nav;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.story, href: '#story' },
    { name: t.impactModel, href: '#impact-model' },
    { name: t.gallery, href: '#gallery' },
    { name: t.events, href: '#events' },
    { name: t.location, href: '#location' },
    { name: t.contact, href: '#contact' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'backdrop-blur-xl bg-slate-950/95 text-white shadow-2xl shadow-black/40 border-b border-slate-800 py-3.5'
          : 'backdrop-blur-lg bg-slate-950/90 text-white border-b border-slate-800/80 py-4.5'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo Brand: Rigid, zero-stretch layout */}
          <a
            href="#"
            className="flex items-center gap-3.5 shrink-0 group focus:outline-none"
            aria-label="Ghazali Public School Mona Syedan"
          >
            <div className="w-11 h-11 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center font-bold shadow-md shadow-black/50 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors border border-amber-500/25 shrink-0">
              <School className="w-6 h-6" />
            </div>
            <div className="flex flex-col shrink-0 text-left">
              <span className="font-extrabold text-white text-lg tracking-tight leading-tight group-hover:text-amber-400 transition-colors whitespace-nowrap">
                Ghazali Public School
              </span>
              <span className="text-xs font-semibold text-amber-400 tracking-wider flex items-center gap-1.5 whitespace-nowrap mt-0.5">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0"></span>
                <span>Mona Syedan • Malakwal</span>
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="relative px-3.5 py-2 text-sm font-semibold text-slate-200 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-200 group"
              >
                <span>{link.name}</span>
                {/* Active accent underline glow on hover */}
                <span className="absolute bottom-1 left-3.5 right-3.5 h-0.5 bg-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-250 origin-center rounded-full" />
              </a>
            ))}
          </nav>

          {/* Action CTAs: Language Toggle & Donate Button */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            {/* Language Switcher [ EN | DE ] */}
            <div className="inline-flex items-center bg-slate-900 rounded-full p-1 border border-slate-700/90 text-xs font-bold text-slate-300 shadow-inner">
              <Globe className="w-3.5 h-3.5 text-slate-400 ml-2 mr-1" />
              <button
                type="button"
                onClick={() => onToggleLanguage('en')}
                className={`px-3 py-1 rounded-full transition-all ${
                  language === 'en'
                    ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                    : 'hover:text-white'
                }`}
                title="Switch to English"
              >
                EN
              </button>
              <span className="text-slate-600 px-0.5">|</span>
              <button
                type="button"
                onClick={() => onToggleLanguage('de')}
                className={`px-3 py-1 rounded-full transition-all ${
                  language === 'de'
                    ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                    : 'hover:text-white'
                }`}
                title="Auf Deutsch umschalten"
              >
                DE
              </button>
            </div>

            {/* Helpline quick trigger */}
            <a
              href={`https://wa.me/${donationDetails.whatsappContact.replace('+', '')}?text=Assalam-o-Alaikum%2C%20inquiry%20regarding%20Ghazali%20Public%20School`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 rounded-full transition-colors border border-slate-700/80"
            >
              <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
              <span>{t.helpline}</span>
            </a>

            {/* Donate CTA button */}
            <button
              onClick={onOpenDonate}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm text-slate-950 bg-amber-500 hover:bg-amber-400 active:scale-95 shadow-lg shadow-amber-500/25 hover:shadow-xl hover:shadow-amber-500/40 transition-all group"
            >
              <Heart className="w-4 h-4 fill-slate-950 group-hover:scale-110 transition-transform" />
              <span>{t.donateBtn}</span>
            </button>
          </div>

          {/* Mobile Menu & Language Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => onToggleLanguage(language === 'en' ? 'de' : 'en')}
              className="px-2.5 py-1 text-xs font-bold rounded-lg bg-slate-900 border border-slate-700 text-amber-400"
            >
              {language.toUpperCase()}
            </button>

            <button
              onClick={onOpenDonate}
              className="sm:hidden px-3 py-1.5 rounded-full font-bold text-xs text-slate-950 bg-amber-500 hover:bg-amber-400"
            >
              Donate
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-200 hover:text-white hover:bg-slate-800 rounded-xl transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-6 shadow-2xl animate-in slide-in-from-top-2">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-200 hover:bg-slate-900 hover:text-amber-400"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-800 flex flex-col gap-3">
            <div className="flex items-center justify-between text-sm px-2 text-slate-400">
              <span>Language:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => onToggleLanguage('en')}
                  className={`px-3.5 py-1.5 rounded-lg font-bold text-xs ${language === 'en' ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 text-slate-200'}`}
                >
                  English
                </button>
                <button
                  onClick={() => onToggleLanguage('de')}
                  className={`px-3.5 py-1.5 rounded-lg font-bold text-xs ${language === 'de' ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 text-slate-200'}`}
                >
                  Deutsch
                </button>
              </div>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDonate();
              }}
              className="w-full py-3.5 px-4 rounded-xl text-center font-bold text-slate-950 bg-amber-500 hover:bg-amber-400 shadow-md flex items-center justify-center gap-2 text-sm mt-1"
            >
              <Heart className="w-4 h-4 fill-slate-950" />
              <span>{t.donateBtn}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
