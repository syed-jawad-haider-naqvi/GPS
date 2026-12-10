import React, { useState } from 'react';
import { donationDetails } from '../data/schoolData';
import { translations } from '../data/translations';
import { Heart, Check, Copy, MessageCircle, Building2, Smartphone, ShieldCheck, Sparkles, Euro } from 'lucide-react';

export default function SponsorshipSection({ onOpenDonateWithCustom, language }) {
  const t = translations[language].sponsorship;

  const [enteredPkr, setEnteredPkr] = useState('5000');
  const [copiedKey, setCopiedKey] = useState(null);

  // Conversion rate: 1 EUR ≈ 295 PKR
  const EUR_RATE = 295;

  const numericPkr = parseInt(enteredPkr, 10) || 0;
  const approxEur = (numericPkr / EUR_RATE).toFixed(1);

  const handlePreset = (amount) => {
    setEnteredPkr(String(amount));
  };

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const getWhatsAppDonationLink = () => {
    const message = encodeURIComponent(
      `Assalam-o-Alaikum, I wish to contribute PKR ${numericPkr.toLocaleString()} (approx. €${approxEur} EUR) to support students at Ghazali Public School Mona Syedan. Please provide verification instructions.`
    );
    return `https://wa.me/${donationDetails.whatsappContact.replace('+', '')}?text=${message}`;
  };

  return (
    <section id="sponsor" className="w-full py-24 lg:py-32 bg-slate-900 text-white relative border-b border-slate-800">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-bold uppercase tracking-wider mb-4">
            <Heart className="w-4 h-4 fill-amber-400" />
            <span>{t.tag}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {t.sub}
          </p>
        </div>

        {/* Open-Ended Contribution Card */}
        <div className="mb-16 bg-slate-950 rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-800">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Open-ended Input & Quick Presets */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-amber-400 mb-2">
                <Sparkles className="w-4 h-4" />
                <span>{t.presets}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
                Enter any amount you wish to contribute
              </h3>

              {/* Quick Preset Buttons */}
              <div className="flex flex-wrap gap-3 mb-6">
                {[2500, 5000, 10000, 25000, 50000].map((amt) => {
                  const isSelected = numericPkr === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => handlePreset(amt)}
                      className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all ${
                        isSelected
                          ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/25 scale-105'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                      }`}
                    >
                      PKR {amt.toLocaleString()}
                    </button>
                  );
                })}
              </div>

              {/* Custom Input Box */}
              <div className="mb-6">
                <label className="block text-sm font-bold uppercase tracking-wider text-slate-300 mb-2.5">
                  {t.customAmountLabel}
                </label>
                <div className="relative max-w-lg">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-base">
                    PKR
                  </span>
                  <input
                    type="text"
                    value={enteredPkr}
                    onChange={(e) => setEnteredPkr(e.target.value.replace(/[^0-9]/g, ''))}
                    placeholder="Enter any amount"
                    className="w-full pl-18 pr-28 py-4 rounded-2xl bg-slate-900 border border-slate-700 text-white font-extrabold text-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-amber-400">
                    ≈ €{approxEur} EUR
                  </span>
                </div>
              </div>

              {/* Transparency Assurances */}
              <div className="pt-4 border-t border-slate-800 text-sm text-slate-300 space-y-2">
                <p className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Direct 100% allocation to student tuition, books, and meals.</span>
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>Voluntary and open-ended: contribute whenever you choose.</span>
                </p>
              </div>
            </div>

            {/* Right Column: Calculated Euro Output & 1-Click WhatsApp CTA */}
            <div className="lg:col-span-5 bg-slate-900 rounded-2xl p-8 border border-slate-800 text-center flex flex-col items-center justify-center">
              <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400 mb-1">
                Selected Contribution
              </span>
              
              <div className="text-4xl sm:text-5xl font-black text-amber-400 my-2 tracking-tight">
                PKR {numericPkr.toLocaleString()}
              </div>

              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-slate-800 text-slate-200 text-base font-semibold mb-6 border border-slate-700">
                <Euro className="w-4 h-4 text-amber-400" />
                <span>{t.approxEur} €{approxEur} EUR</span>
              </div>

              <div className="w-full space-y-3">
                <a
                  href={getWhatsAppDonationLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 px-6 rounded-full font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-xl shadow-amber-400/25 flex items-center justify-center gap-2 text-base transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{t.whatsappCta}</span>
                </a>

                <button
                  onClick={() => onOpenDonateWithCustom && onOpenDonateWithCustom(numericPkr)}
                  className="w-full py-3 px-6 rounded-full font-semibold text-white bg-slate-800 hover:bg-slate-700 text-sm transition-colors flex items-center justify-center gap-2 border border-slate-700"
                >
                  <Building2 className="w-4 h-4 text-amber-400" />
                  <span>{t.modalCta}</span>
                </button>
              </div>

              <p className="text-xs text-slate-400 mt-4 leading-relaxed">
                {t.receiptNote}
              </p>
            </div>

          </div>
        </div>

        {/* Banking Channels & Mobile Wallets Section */}
        <div className="bg-slate-950 rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-xl">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-amber-400 mb-2">
              <Building2 className="w-4 h-4" />
              <span>{t.paymentMethodsTitle}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Official Pakistani Banking & European Remittance Details
            </h3>
            <p className="text-base text-slate-300 mt-1">
              Transfer directly via interbank 1-Link, Raast, or international IBAN wire into the school trust account.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Primary Bank Card */}
            <div className="bg-slate-900 rounded-2xl p-7 border border-slate-800 relative">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
                  Primary Islamic Account
                </span>
                <span className="text-sm font-semibold text-slate-400">Official Trust</span>
              </div>

              <div className="text-lg font-bold text-white">{donationDetails.bank.bankName}</div>
              <div className="text-sm text-slate-400 mb-5">{donationDetails.bank.branch}</div>

              <div className="space-y-4 text-sm">
                <div>
                  <span className="text-slate-400 block text-xs">Account Title</span>
                  <span className="font-bold text-white text-base">{donationDetails.bank.accountTitle}</span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <div>
                    <span className="text-xs text-slate-400 block">Account Number</span>
                    <span className="font-mono font-bold text-white text-base">{donationDetails.bank.accountNumber}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(donationDetails.bank.accountNumber, 'accNo')}
                    className="p-2 text-slate-300 hover:text-amber-400 rounded-lg hover:bg-slate-800 transition-colors"
                    title="Copy Account Number"
                  >
                    {copiedKey === 'accNo' ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="overflow-hidden">
                    <span className="text-xs text-slate-400 block">IBAN (Interbank & European Wire)</span>
                    <span className="font-mono font-bold text-amber-400 text-sm sm:text-base truncate block">{donationDetails.bank.iban}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(donationDetails.bank.iban, 'iban')}
                    className="p-2 text-slate-300 hover:text-amber-400 rounded-lg hover:bg-slate-800 transition-colors shrink-0 ml-2"
                    title="Copy IBAN"
                  >
                    {copiedKey === 'iban' ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Wallets & Raast */}
            <div className="bg-slate-900 rounded-2xl p-7 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20 flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4" />
                    Instant Mobile Wallets & Raast
                  </span>
                  <span className="text-sm text-slate-400">Zero Deduction</span>
                </div>

                <div className="space-y-3">
                  {donationDetails.mobileWallets.map((wallet, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                      <div>
                        <div className="font-bold text-white flex items-center gap-2">
                          <span>{wallet.provider}</span>
                          <span className="text-slate-500">•</span>
                          <span className="text-xs font-normal text-slate-400">{wallet.title}</span>
                        </div>
                        <div className="font-mono font-bold text-amber-400 text-base">{wallet.number}</div>
                      </div>
                      <button
                        onClick={() => handleCopy(wallet.number, `wallet-${idx}`)}
                        className="p-2 text-slate-300 hover:text-amber-400 rounded-lg hover:bg-slate-800 transition-colors"
                        title={`Copy ${wallet.provider} Number`}
                      >
                        {copiedKey === `wallet-${idx}` ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 text-sm text-slate-400 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
                <span>Share receipt screenshot on WhatsApp for instant confirmation.</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
