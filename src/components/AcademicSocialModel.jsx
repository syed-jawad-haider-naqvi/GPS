import React, { useEffect, useRef, useState } from 'react';
import { translations } from '../data/translations';
import { BookOpen, Sparkles, Compass, Heart, Users, ShieldCheck, CheckCircle2 } from 'lucide-react';

const icons = [BookOpen, Sparkles, Compass, Heart, Users, ShieldCheck];

export default function AcademicSocialModel({ language }) {
  const t = translations[language].academicModel;
  const [inView, setInView] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const pills = [
    { title: t.pill1, desc: t.pill1Desc, tag: "Academics" },
    { title: t.pill2, desc: t.pill2Desc, tag: "STEM & Digital" },
    { title: t.pill3, desc: t.pill3Desc, tag: "Values & Ethics" },
    { title: t.pill4, desc: t.pill4Desc, tag: "Social Equity" },
    { title: t.pill5, desc: t.pill5Desc, tag: "Pedagogy" },
    { title: t.pill6, desc: t.pill6Desc, tag: "Stewardship" },
  ];

  return (
    <section
      ref={containerRef}
      id="impact-model"
      className="w-full py-24 lg:py-32 bg-slate-950 text-white relative overflow-hidden border-b border-slate-800"
    >
      {/* Background radial and subtle grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:32px_32px] opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4" />
            <span>{t.tag}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {t.sub}
          </p>
        </div>

        {/* 6 Glassmorphic Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {pills.map((pill, idx) => {
            const Icon = icons[idx] || BookOpen;
            return (
              <div
                key={idx}
                style={{
                  transitionDelay: `${idx * 120}ms`,
                }}
                className={`group relative rounded-3xl p-8 border border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-xl shadow-xl transition-all duration-600 flex flex-col justify-between hover:border-amber-400/50 hover:-translate-y-2 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
              >
                {/* Top glow indicator */}
                <div className="absolute top-0 left-8 right-8 h-1 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-full" />

                <div>
                  {/* Top: Icon + Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center p-3.5 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-300 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15">
                      {pill.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                    {pill.title}
                  </h3>

                  {/* Description */}
                  <p className="text-base text-slate-300 leading-relaxed font-normal">
                    {pill.desc}
                  </p>
                </div>

                {/* Bottom Assurance */}
                <div className="mt-8 pt-5 border-t border-white/10 flex items-center gap-2 text-sm text-amber-400">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-amber-400" />
                  <span>Dignity-first rural educational practice</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Motivational Banner */}
        <div className="mt-16 p-8 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-xl font-bold text-white">
              Education as an Intergenerational Equalizer
            </h4>
            <p className="text-base text-slate-300 max-w-2xl">
              By removing financial anxiety from parents and stigma from children, we cultivate intrinsic curiosity, discipline, and communal self-worth.
            </p>
          </div>
          <a
            href="#sponsor"
            className="shrink-0 px-8 py-3.5 rounded-full text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors"
          >
            Support This Vision
          </a>
        </div>

      </div>
    </section>
  );
}
