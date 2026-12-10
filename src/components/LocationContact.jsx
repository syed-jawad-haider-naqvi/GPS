import React, { useState } from 'react';
import { schoolLocation, donationDetails } from '../data/schoolData';
import { translations } from '../data/translations';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Navigation, Landmark, MessageSquare } from 'lucide-react';

export default function LocationContact({ language }) {
  const t = translations[language].location;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    queryType: 'Sponsorship',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <section id="location" className="w-full py-24 lg:py-32 bg-slate-950 text-white relative border-b border-slate-800">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-sm font-bold uppercase tracking-wider mb-4">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span>{t.tag}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {t.sub}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Campus Geography, Directions & Map Component */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Location Details Card */}
            <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2.5">
                <Landmark className="w-5 h-5 text-amber-400" />
                <span>{t.addressLabel}</span>
              </h3>

              <div className="space-y-5 text-base">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block font-semibold">Campus Address</strong>
                    <span className="text-slate-300">
                      Ghazali Public School, Village Mona Syedan, {schoolLocation.landmark}, {schoolLocation.tehsil}, {schoolLocation.district}, {schoolLocation.province} (Postal: {schoolLocation.postalCode})
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Navigation className="w-5 h-5 text-amber-400 shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block font-semibold">{t.directionsLabel}</strong>
                    <span className="text-slate-300">
                      {language === 'de' ? schoolLocation.directionsDe : schoolLocation.directionsEn}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block font-semibold">{t.hoursLabel}</strong>
                    <span className="text-slate-300">
                      {language === 'de' ? schoolLocation.visitingHoursDe : schoolLocation.visitingHoursEn}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block font-semibold">{t.contactLabel}</strong>
                    <a
                      href={`tel:${donationDetails.whatsappContact}`}
                      className="text-amber-400 hover:text-amber-300 font-bold"
                    >
                      {donationDetails.whatsappFormatted}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block font-semibold">Email</strong>
                    <span className="text-slate-300">{donationDetails.email}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="rounded-3xl overflow-hidden border border-slate-800 shadow-xl bg-slate-900 aspect-video relative group">
              <iframe
                title="Mona Syedan Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54023.23724818296!2d72.98188165682647!3d32.083431109968434!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3921b714b1eb6fe5%3A0xc3952fef9bcbf378!2sMona%20Syedan%2C%20Mandi%20Bahauddin%2C%20Punjab!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen=""
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-4 left-4 bg-slate-950/90 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold text-white shadow-md flex items-center gap-2 pointer-events-none border border-slate-700">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>Mona Syedan, Tehsil Malakwal</span>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div id="contact" className="lg:col-span-6 bg-slate-900 rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-xl">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              {t.formTitle}
            </h3>
            <p className="text-base text-slate-300 mb-6">
              {t.formSub}
            </p>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-950/80 border border-emerald-800 text-center space-y-4">
                <div className="w-14 h-14 bg-emerald-900 text-emerald-300 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-white">
                  {language === 'de' ? 'Nachricht übermittelt!' : 'Message Received!'}
                </h4>
                <p className="text-base text-emerald-200 max-w-sm mx-auto">
                  {t.successMsg}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', phone: '', queryType: 'Sponsorship', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-full text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-600 transition-colors"
                >
                  {language === 'de' ? 'Weitere Nachricht senden' : 'Send Another Inquiry'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      {t.nameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Syed Tariq Shah"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-slate-950 text-white text-base focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      {t.phoneLabel} *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +92 300 1234567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-slate-950 text-white text-base focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      {t.emailLabel}
                    </label>
                    <input
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-slate-950 text-white text-base focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      {t.queryLabel}
                    </label>
                    <select
                      value={formData.queryType}
                      onChange={(e) => setFormData({ ...formData, queryType: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-slate-950 text-white text-base focus:outline-none focus:ring-2 focus:ring-amber-400"
                    >
                      <option value="Sponsorship">{language === 'de' ? 'Schülerförderung' : 'Student Sponsorship'}</option>
                      <option value="Campus Visit">{language === 'de' ? 'Schulbesuch vor Ort' : 'Plan a Campus Visit'}</option>
                      <option value="Admissions">{language === 'de' ? 'Einschreibung' : 'Student Admission'}</option>
                      <option value="General">{language === 'de' ? 'Allgemeine Frage' : 'General Inquiry'}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    {t.messageLabel} *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder={language === 'de' ? 'Wie möchten Sie die Schule unterstützen...' : 'Tell us how you would like to support or inquire...'}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-700 bg-slate-950 text-white text-base focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-lg shadow-amber-400/20 flex items-center justify-center gap-2 text-base transition-all active:scale-98"
                  >
                    <Send className="w-5 h-5" />
                    <span>{t.submitBtn}</span>
                  </button>
                </div>

                <div className="pt-2 text-center">
                  <a
                    href={`https://wa.me/${donationDetails.whatsappContact.replace('+', '')}?text=Assalam-o-Alaikum%2C%20message%20from%20Ghazali%20Public%20School%20website`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{language === 'de' ? 'Schneller Kontakt über WhatsApp' : 'Prefer WhatsApp? Click here to chat instantly'}</span>
                  </a>
                </div>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
