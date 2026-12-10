import React, { useState } from 'react';
import { galleryAlbums, schoolImages } from '../data/schoolData';
import { translations } from '../data/translations';
import { ExternalLink, Image as ImageIcon, ChevronRight, Folder } from 'lucide-react';

export default function CampusGallery({ language }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const t = translations[language].gallery;

  const photoHighlights = [
    { id: 1, title: "Classroom Discussions & Urdu/English Reading", img: schoolImages.studentsReading },
    { id: 2, title: "Hands-on Science & Physical Demonstrations", img: schoolImages.scienceLab },
    { id: 3, title: "Annual Athletic Competitions & Play Day", img: schoolImages.sportsField },
    { id: 4, title: "Morning School Assembly & Ethical Assemblies", img: schoolImages.assembly },
    { id: 5, title: "Active Group Mathematics & Problem Solving", img: schoolImages.activityGroup },
    { id: 6, title: "Main Campus Courtyard & Classrooms", img: schoolImages.campusYard },
    { id: 7, title: "Traditional Calligraphy & Art Contests", img: schoolImages.artCalligraphy },
    { id: 8, title: "Dedicated Faculty Mentoring Students", img: schoolImages.heroSecondary },
  ];

  return (
    <section id="gallery" className="w-full py-24 lg:py-32 bg-slate-900 text-white relative border-b border-slate-800">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-slate-200 text-sm font-bold uppercase tracking-wider mb-4">
            <ImageIcon className="w-4 h-4 text-amber-400" />
            <span>{t.tag}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {t.sub}
          </p>
        </div>

        {/* Categorized Photo Albums Grid (Direct Folders) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {galleryAlbums.map((album) => {
            const title = language === 'de' ? album.titleDe : album.titleEn;
            return (
              <a
                key={album.id}
                href={album.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-slate-800/90 rounded-3xl overflow-hidden border border-slate-700 hover:border-amber-400 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-950">
                  <img
                    src={album.imageUrl}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-xs font-bold text-amber-400 border border-slate-700 flex items-center gap-1.5">
                    <Folder className="w-3.5 h-3.5" />
                    <span>{album.photoCount}</span>
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors mb-3">
                    {title}
                  </h3>
                  <div className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-400 group-hover:text-amber-300 transition-colors">
                    <span>{t.openFolder}</span>
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Highlight Image Tiles Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {photoHighlights.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className="group relative rounded-2xl overflow-hidden border border-slate-800 aspect-[4/3] cursor-pointer shadow-md hover:shadow-xl hover:border-amber-400 transition-all duration-300"
            >
              <img
                src={photo.img}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <span className="text-white text-xs font-semibold line-clamp-1">
                  {photo.title}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video bg-black">
              <img
                src={selectedPhoto.img}
                alt={selectedPhoto.title}
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-bold hover:bg-slate-800 transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 flex items-center justify-between">
              <div>
                <h4 className="text-lg font-bold text-white mb-1">
                  {selectedPhoto.title}
                </h4>
                <p className="text-sm text-slate-400">
                  Ghazali Public School Mona Syedan Archive
                </p>
              </div>
              <button
                onClick={() => setSelectedPhoto(null)}
                className="px-5 py-2 rounded-full text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400"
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
