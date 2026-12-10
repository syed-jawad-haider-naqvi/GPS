import React from 'react';
import { upcomingEvents } from '../data/schoolData';
import { translations } from '../data/translations';
import { Calendar, Clock, MapPin, ArrowRight } from 'lucide-react';

export default function SchoolEvents({ language }) {
  const t = translations[language].events;

  return (
    <section id="events" className="w-full py-24 lg:py-32 bg-slate-950 text-white relative border-b border-slate-800">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-sm font-bold uppercase tracking-wider mb-4">
            <Calendar className="w-4 h-4 text-amber-400" />
            <span>{t.tag}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {t.sub}
          </p>
        </div>

        {/* Events Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {upcomingEvents.map((evt) => {
            const title = language === 'de' ? evt.titleDe : evt.titleEn;
            const date = language === 'de' ? evt.dateDe : evt.dateEn;
            const tag = language === 'de' ? evt.tagDe : evt.tagEn;
            const desc = language === 'de' ? evt.descDe : evt.descEn;

            return (
              <div
                key={evt.id}
                className="group relative bg-slate-900/90 hover:bg-slate-900 rounded-3xl p-8 border border-slate-800 hover:border-amber-400/60 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Badge & Date */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
                      {tag}
                    </span>
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-400">
                      <Clock className="w-4 h-4 text-amber-400" />
                      <span>{date}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                    {title}
                  </h3>

                  {/* Description */}
                  <p className="text-base text-slate-300 leading-relaxed font-normal">
                    {desc}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-800 flex items-center justify-between text-sm font-semibold text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-amber-400" />
                    <span>Mona Syedan Campus</span>
                  </span>
                  <a
                    href="#contact"
                    className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
