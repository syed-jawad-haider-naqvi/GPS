import React, { useState } from 'react';
import { School, Heart, MapPin, Phone, Mail, ShieldCheck, X } from 'lucide-react';
import { donationDetails, schoolLocation } from '../data/schoolData';
import { translations } from '../data/translations';

export default function Footer({ onOpenDonate, language }) {
  const [gdprModalOpen, setGdprModalOpen] = useState(false);
  const t = translations[language].footer;

  return (
    <>
      <footer className="w-full bg-slate-950 text-slate-400 pt-20 pb-14 border-t border-slate-900">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main 4-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-slate-900">
            
            {/* Column 1: School Identity */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-500 flex items-center justify-center font-bold">
                  <School className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-extrabold text-white text-lg tracking-tight block">
                    Ghazali Public School
                  </span>
                  <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider block">
                    Mona Syedan • Tehsil Malakwal
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {t.tagline}
              </p>

              <div className="pt-2 flex items-center gap-2 text-sm font-medium text-slate-300">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Non-Profit Community Academy Trust</span>
              </div>
            </div>

            {/* Column 2: Navigation Links */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                {t.navTitle}
              </h4>
              <ul className="space-y-2 text-sm font-medium">
                <li>
                  <a href="#story" className="hover:text-amber-400 transition-colors">Our Story</a>
                </li>
                <li>
                  <a href="#impact-model" className="hover:text-amber-400 transition-colors">Impact & Model</a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-amber-400 transition-colors">Campus Gallery</a>
                </li>
                <li>
                  <a href="#events" className="hover:text-amber-400 transition-colors">Events Calendar</a>
                </li>
                <li>
                  <a href="#sponsor" className="hover:text-amber-400 transition-colors">Sponsorship</a>
                </li>
                <li>
                  <a href="#location" className="hover:text-amber-400 transition-colors">Location & Map</a>
                </li>
              </ul>
            </div>

            {/* Column 3: Giving & Sponsorship Preview */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                {t.givingTitle}
              </h4>
              <div className="space-y-2 text-sm">
                <div className="text-slate-300">
                  <span className="text-slate-500 block text-xs">Bank Account:</span>
                  <span className="font-mono text-amber-400 font-bold">{donationDetails.bank.accountNumber}</span>
                </div>
                <div className="text-slate-300">
                  <span className="text-slate-500 block text-xs">IBAN (Interbank & Europe):</span>
                  <span className="font-mono text-amber-400 font-bold text-xs truncate block">{donationDetails.bank.iban}</span>
                </div>
                <div className="text-slate-300">
                  <span className="text-slate-500 block text-xs">Mobile Wallets:</span>
                  <span className="font-mono text-slate-300">JazzCash / Easypaisa (0300-8452190)</span>
                </div>
              </div>
              <button
                onClick={onOpenDonate}
                className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors"
              >
                <Heart className="w-4 h-4 fill-slate-950" />
                <span>Support a Child</span>
              </button>
            </div>

            {/* Column 4: Location */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                {t.locationTitle}
              </h4>
              <div className="space-y-2 text-sm text-slate-300">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                  <span>Village Mona Syedan, {schoolLocation.landmark}, Tehsil Malakwal, District Mandi Bahauddin, Punjab</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{donationDetails.whatsappFormatted}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{donationDetails.email}</span>
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Bar with GDPR/Privacy Notice */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
            <div>
              © {new Date().getFullYear()} {t.rights}
            </div>

            <div className="flex items-center gap-4 text-slate-400">
              <button
                onClick={() => setGdprModalOpen(true)}
                className="underline hover:text-amber-400 transition-colors"
              >
                {t.gdprBtn}
              </button>
              <span>•</span>
              <span>Dignity in Education</span>
            </div>
          </div>

        </div>
      </footer>

      {/* Privacy Notice Modal */}
      {gdprModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in"
          onClick={() => setGdprModalOpen(false)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-3xl max-w-lg w-full p-8 shadow-2xl text-white relative animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
                <h3 className="text-xl font-bold text-white">Privacy & Data Notice</h3>
              </div>
              <button
                onClick={() => setGdprModalOpen(false)}
                className="w-9 h-9 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-4 text-sm text-slate-300 leading-relaxed">
              <p>
                <strong>Zero Tracking & No Cookies:</strong> Ghazali Public School values your privacy. This website does not use tracking pixels, analytics cookies, or invasive profiling scripts.
              </p>
              <p>
                <strong>Direct Inquiries:</strong> Any information submitted through our contact form is transmitted solely to the school administration in Mona Syedan to respond to your inquiry and is never shared, rented, or sold.
              </p>
              <p>
                <strong>Direct Donations:</strong> Financial contributions are conducted directly through your own banking app or mobile wallet. We do not store payment credentials on this website.
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setGdprModalOpen(false)}
                className="px-6 py-2.5 rounded-full text-sm font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
