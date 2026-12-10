import React from 'react';
import { ArrowRight, Heart, ShieldCheck, Award, Sparkles } from 'lucide-react';
import { schoolImages } from '../data/schoolData';
import { translations } from '../data/translations';

export default function Hero({ onOpenDonate, onExploreImpact, language }) {
  const t = translations[language].hero;

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 text-white">
      {/* Background Image: Edge-to-edge high resolution photography */}
      <div className="absolute inset-0 z-0">
        <img
          src={schoolImages.hero}
          alt="Ghazali Public School Mona Syedan Campus & Classrooms"
          className="w-full h-full object-cover object-center scale-100 transform motion-safe:hover:scale-105 transition-transform duration-1000"
          loading="eager"
        />
        {/* Dark ISB-style cinematic gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-slate-900/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/50" />
      </div>

      {/* Decorative ambient lighting */}
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-36 lg:pb-32">
        <div className="max-w-3xl flex flex-col items-start text-left">
          
          {/* Institutional Pill Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-semibold text-amber-300 mb-6 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping"></span>
            <span>{t.badge}</span>
          </div>

          {/* Headline (True ISB Scale) */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] text-white mb-6">
            {t.headlinePrefix}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 underline decoration-amber-500/40 decoration-wavy decoration-2">
              {t.headlineHighlight}
            </span>{' '}
            {t.headlineSuffix}
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl lg:text-2xl text-slate-200 font-normal leading-relaxed mb-10 max-w-2xl">
            {t.subheadline}
          </p>

          {/* Action CTAs with prominent hover states */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-12">
            <button
              onClick={onOpenDonate}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-base text-slate-950 bg-amber-500 hover:bg-amber-400 active:scale-95 shadow-xl shadow-amber-500/30 hover:shadow-2xl hover:shadow-amber-500/50 transition-all group"
            >
              <Heart className="w-5 h-5 fill-slate-950 group-hover:scale-110 transition-transform" />
              <span>{t.sponsorCta}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>

            <button
              onClick={onExploreImpact}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-semibold text-base text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 hover:border-amber-400/60 transition-all"
            >
              <span>{t.exploreCta}</span>
            </button>
          </div>

          {/* Trust Highlights */}
          <div className="pt-8 border-t border-white/15 w-full grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm font-semibold text-slate-300">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{t.tag1}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Award className="w-5 h-5 text-amber-400 shrink-0" />
              <span>{t.tag2}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
              <span>{t.tag3}</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
