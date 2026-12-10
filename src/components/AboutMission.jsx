import React, { useEffect, useRef, useState } from 'react';
import { schoolImages, galleryAlbums } from '../data/schoolData';
import { BookOpen, CheckCircle2, Images, ArrowRight, ExternalLink } from 'lucide-react';

export default function AboutMission({ language }) {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToGallery = (e) => {
    e.preventDefault();
    const el = document.getElementById('gallery');
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="story"
      className="w-full py-24 lg:py-32 bg-slate-900 text-white relative overflow-hidden border-b border-slate-800"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading Tag */}
        <div className="flex flex-col items-start mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-slate-200 text-sm font-bold uppercase tracking-wider mb-4">
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>{language === 'de' ? 'Unsere Wurzeln & Entstehung' : 'Our Foundation & Roots'}</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Content with slide-left transition */}
          <div
            className={`lg:col-span-6 flex flex-col justify-center transition-all duration-700 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
              {language === 'de'
                ? 'Bildung mit Würde im Herzen von Tehsil Malakwal'
                : 'Educating With Dignity in the Heart of Tehsil Malakwal'}
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              {language === 'de' ? (
                <>
                  <p>
                    Gegründet in der ländlichen Gemeinde <strong className="text-white font-semibold">Mona Syedan</strong>, nahe dem traditionsreichen Mona Remount Depot, entstand die Ghazali Public School aus einer klaren Überzeugung: <em className="text-amber-300 font-medium">Armut darf niemals ein Hindernis für die geistige Entfaltung eines Kindes sein.</em>
                  </p>
                  <p>
                    In einer Region, in der staatliche Schulen oft überlastet und private Institute für Tagelöhner und Kleinbauern unerschwinglich sind, bietet Ghazali ein <strong className="text-white font-semibold">gemeinnütziges und subventioniertes Schulmodell</strong>.
                  </p>
                  <p>
                    Wir verzichten bewusst auf stigmatisierende Almosenkultur: Jedes Kind trägt eine saubere Uniform, lernt mit modernen Schulbüchern und wird von engagierten Lehrkräften individuell gefördert.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Founded in the rural community of <strong className="text-white font-semibold">Mona Syedan</strong>, near the historic Mona Remount Depot, Ghazali Public School was established with a singular conviction: <em className="text-amber-300 font-medium">poverty must never be a barrier to a child's intellect.</em>
                  </p>
                  <p>
                    In an agricultural region where state infrastructure is stretched and commercial private schooling is cost-prohibitive for daily-wage earners, Ghazali operates on an innovative <strong className="text-white font-semibold">subsidized, non-profit model</strong>.
                  </p>
                  <p>
                    We reject the indignity of austere charity; rather, we provide a warm, disciplined, and well-equipped environment where every student wears a neat uniform, studies modern textbooks, and learns from certified teachers.
                  </p>
                </>
              )}
            </div>

            {/* Core Values Checklist */}
            <div className="mt-8 pt-8 border-t border-slate-800 grid sm:grid-cols-2 gap-4 text-sm font-medium text-slate-300">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <span>{language === 'de' ? '100% Schulgeldfreiheit für bedürftige Kinder und Waisen' : 'Zero tuition fee for qualifying destitute and orphan students'}</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <span>{language === 'de' ? 'Gleichberechtigte Mädchenförderung mit sicherem Schulweg' : 'Girls\' education prioritization with safe village access'}</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <span>{language === 'de' ? 'Moderne Naturwissenschaften und Englisch neben Urdu' : 'Modern science and English fundamentals alongside Urdu'}</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <span>{language === 'de' ? 'Gemeinschaftlicher Beirat aus lokalen Pädagogen und Ältesten' : 'Community advisory board composed of local educators'}</span>
              </div>
            </div>

            {/* Quote block */}
            <div className="mt-8 p-6 rounded-2xl bg-slate-800/80 border-l-4 border-amber-500 text-slate-200">
              <p className="italic text-base font-serif text-slate-200">
                {language === 'de'
                  ? '„Wenn man ein Kind in Mona Syedan bildet, schenkt man ihm nicht nur Worte – man führt eine ganze Familie aus dem Kreislauf der Not heraus.“'
                  : '“When you educate a child in Mona Syedan, you do not merely give them letters; you elevate their entire household from subsistence to self-sufficiency.”'}
              </p>
              <div className="mt-2.5 text-xs font-bold text-amber-400 uppercase tracking-wider">
                — {language === 'de' ? 'Schulleitung & Dorfälteste' : 'School Administration & Community Elders'}
              </div>
            </div>
          </div>

          {/* Right Column: Stacked Interactive Gallery Preview Cards */}
          <div
            className={`lg:col-span-6 relative transition-all duration-700 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Header for Stacked Gallery Card */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Images className="w-5 h-5 text-amber-400" />
                  <span className="text-base font-bold text-white">
                    {language === 'de' ? 'Campus-Fotogalerie' : 'Campus Photo Gallery'}
                  </span>
                </div>
                <a
                  href="#gallery"
                  onClick={scrollToGallery}
                  className="text-sm font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors"
                >
                  <span>{language === 'de' ? 'Alle Alben ansehen' : 'Explore All Albums'}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Stacked 2x2 Image Cards Grid leading to Google Drive albums */}
              <div className="grid grid-cols-2 gap-4">
                {galleryAlbums.map((album) => (
                  <a
                    key={album.id}
                    href={album.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-800 aspect-[4/3] shadow-lg hover:shadow-2xl hover:border-amber-500/80 transition-all duration-300 block"
                  >
                    <img
                      src={album.imageUrl}
                      alt={language === 'de' ? album.titleDe : album.titleEn}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent flex flex-col justify-end p-4">
                      <span className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                        {album.photoCount}
                      </span>
                      <h4 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors leading-tight line-clamp-1">
                        {language === 'de' ? album.titleDe : album.titleEn}
                      </h4>
                      <span className="text-xs text-slate-300 flex items-center gap-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span>Open Folder</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>

              {/* Bottom Callout Button */}
              <div className="mt-5 p-4 rounded-2xl bg-slate-800/60 border border-slate-700/80 flex items-center justify-between gap-4">
                <span className="text-sm text-slate-300">
                  {language === 'de' ? 'Über 150+ authentische Fotos aus dem Schulalltag' : 'Over 150+ authentic photos of classroom learning and events'}
                </span>
                <a
                  href="#gallery"
                  onClick={scrollToGallery}
                  className="shrink-0 px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors"
                >
                  {language === 'de' ? 'Galerie ansehen' : 'View Gallery'}
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
