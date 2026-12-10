import React, { useState, useEffect, useRef } from 'react';
import { statsData } from '../data/schoolData';
import { translations } from '../data/translations';
import { GraduationCap, Users, Award, Heart, Info, X, ArrowRight } from 'lucide-react';

const iconMap = {
  GraduationCap: GraduationCap,
  Users: Users,
  Award: Award,
  Heart: Heart,
};

function AnimatedNumber({ target, suffix, isVisible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    
    let start = 0;
    const duration = 1800; // 1.8 seconds
    const startTime = performance.now();

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(ease * target);
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [isVisible, target]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function ImpactStats({ language }) {
  const [selectedStat, setSelectedStat] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const t = translations[language].stats;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="impact"
      className="py-24 bg-slate-900 text-white relative overflow-hidden border-b border-slate-800"
    >
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:28px_28px] opacity-25 pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-sm font-bold uppercase tracking-wider mb-4">
            <span>{t.tag}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            {t.sub}
          </p>
        </div>

        {/* 4-Column Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, idx) => {
            const IconComponent = iconMap[stat.icon] || Award;
            const label = language === 'de' ? stat.labelDe : stat.labelEn;
            const shortSub = language === 'de' ? stat.shortSubDe : stat.shortSubEn;

            return (
              <button
                key={stat.id}
                type="button"
                onClick={() => setSelectedStat(stat)}
                className="group text-left relative bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-500/70 rounded-3xl p-7 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-amber-500/15 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                {/* Accent top line on hover */}
                <div className="absolute top-0 left-6 right-6 h-1 bg-amber-400 opacity-0 group-hover:opacity-100 transition-opacity rounded-full" />

                <div>
                  {/* Top Bar: Icon and Index */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-13 h-13 rounded-2xl bg-slate-700/60 border border-slate-600 group-hover:border-amber-500/50 group-hover:bg-amber-500/20 text-amber-400 flex items-center justify-center transition-colors">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <span className="text-sm font-mono font-bold text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Animated Metric */}
                  <div className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-2 group-hover:text-amber-400 transition-colors">
                    <AnimatedNumber
                      target={stat.numeric}
                      suffix={stat.suffix}
                      isVisible={isVisible}
                    />
                  </div>

                  {/* Label */}
                  <h3 className="text-lg font-bold text-slate-100 mb-2">
                    {label}
                  </h3>

                  {/* Short Subtext */}
                  <p className="text-sm text-slate-400 leading-relaxed font-normal">
                    {shortSub}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-700/70 flex items-center justify-between text-sm font-semibold text-amber-400 group-hover:text-amber-300">
                  <span className="flex items-center gap-1.5">
                    <Info className="w-4 h-4" />
                    <span>{t.viewDetails}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>

      </div>

      {/* Sleek Stat Detail Modal */}
      {selectedStat && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in"
          onClick={() => setSelectedStat(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-3xl max-w-lg w-full p-7 sm:p-8 shadow-2xl text-white relative animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="text-3xl font-black text-amber-400">
                  {selectedStat.numeric}
                  {selectedStat.suffix}
                </span>
                <span className="text-base font-bold text-slate-200">
                  {language === 'de' ? selectedStat.labelDe : selectedStat.labelEn}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStat(null)}
                className="w-9 h-9 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Detailed Description */}
            <div className="py-6">
              <p className="text-base text-slate-300 leading-relaxed">
                {language === 'de' ? selectedStat.detailDe : selectedStat.detailEn}
              </p>
            </div>

            {/* Action */}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedStat(null)}
                className="px-6 py-2.5 rounded-full text-sm font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
