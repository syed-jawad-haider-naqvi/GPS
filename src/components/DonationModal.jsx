import React, { useState, useEffect } from 'react';
import { X, Heart, Copy, Check, MessageCircle, Building2, Smartphone, ShieldCheck, Euro } from 'lucide-react';
import { donationDetails } from '../data/schoolData';

export default function DonationModal({ isOpen, onClose, initialPkr, language }) {
  const [selectedPkr, setSelectedPkr] = useState(initialPkr || 5000);
  const [customPkr, setCustomPkr] = useState(initialPkr ? String(initialPkr) : '5000');
  const [paymentTab, setPaymentTab] = useState('bank'); // 'bank' or 'wallet'
  const [copiedKey, setCopiedKey] = useState(null);

  useEffect(() => {
    if (initialPkr) {
      setSelectedPkr(initialPkr);
      setCustomPkr(String(initialPkr));
    }
  }, [initialPkr]);

  if (!isOpen) return null;

  const EUR_RATE = 295;
  const currentPkr = customPkr ? (parseInt(customPkr, 10) || 0) : selectedPkr;
  const currentEur = (currentPkr / EUR_RATE).toFixed(1);

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const getWhatsAppMessage = () => {
    const text = `Assalam-o-Alaikum, I wish to make a voluntary contribution of PKR ${currentPkr.toLocaleString()} (approx. €${currentEur} EUR) for Ghazali Public School Mona Syedan. Please share payment verification details.`;
    return `https://wa.me/${donationDetails.whatsappContact.replace('+', '')}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative bg-slate-900 border border-slate-700 text-white rounded-3xl max-w-xl w-full p-7 sm:p-9 shadow-2xl overflow-hidden animate-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Strip */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600" />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-5 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center font-bold">
              <Heart className="w-6 h-6 fill-amber-400 text-amber-400" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-white">
                {language === 'de' ? 'Schüler fördern' : 'Support a Student'}
              </h3>
              <p className="text-sm text-slate-400">Ghazali Public School Mona Syedan</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center text-sm font-bold transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contribution Amount Presets & Custom Input */}
        <div className="my-6">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2.5">
            {language === 'de' ? 'Gewünschter Betrag' : 'Select or Enter Amount'}
          </label>
          
          <div className="grid grid-cols-4 gap-2.5 mb-3.5">
            {[2500, 5000, 10000, 25000].map((amt) => {
              const isSelected = !customPkr && selectedPkr === amt;
              return (
                <button
                  key={amt}
                  type="button"
                  onClick={() => {
                    setSelectedPkr(amt);
                    setCustomPkr(String(amt));
                  }}
                  className={`p-3 rounded-xl text-center border text-sm font-bold transition-all ${
                    currentPkr === amt
                      ? 'border-amber-400 bg-amber-500 text-slate-950 shadow-md font-black'
                      : 'border-slate-700 bg-slate-800/80 hover:bg-slate-800 text-slate-200'
                  }`}
                >
                  <div>PKR {amt >= 1000 ? `${amt / 1000}k` : amt}</div>
                  <div className="text-xs opacity-80 font-normal">≈ €{(amt / EUR_RATE).toFixed(0)}</div>
                </button>
              );
            })}
          </div>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
              PKR
            </span>
            <input
              type="text"
              value={customPkr}
              onChange={(e) => setCustomPkr(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="e.g. 15000"
              className="w-full pl-16 pr-24 py-3.5 rounded-xl border border-slate-700 bg-slate-950 text-base font-bold text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-amber-400">
              ≈ €{currentEur} EUR
            </span>
          </div>
        </div>

        {/* Payment Channels Tabs */}
        <div className="mb-4">
          <div className="flex border-b border-slate-800 text-sm font-bold">
            <button
              type="button"
              onClick={() => setPaymentTab('bank')}
              className={`pb-3 px-4 flex items-center gap-2 border-b-2 transition-all ${
                paymentTab === 'bank'
                  ? 'border-amber-400 text-amber-400'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Direct Bank / IBAN</span>
            </button>
            <button
              type="button"
              onClick={() => setPaymentTab('wallet')}
              className={`pb-3 px-4 flex items-center gap-2 border-b-2 transition-all ${
                paymentTab === 'wallet'
                  ? 'border-amber-400 text-amber-400'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>JazzCash / Easypaisa / Raast</span>
            </button>
          </div>
        </div>

        {/* Tab Content: Bank Details */}
        {paymentTab === 'bank' ? (
          <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-3.5 text-sm">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-800">
              <span className="font-bold text-white">{donationDetails.bank.bankName}</span>
              <span className="text-xs text-slate-400">{donationDetails.bank.branch}</span>
            </div>

            <div>
              <span className="text-slate-400 block text-xs">Account Title</span>
              <span className="font-bold text-white text-base">{donationDetails.bank.accountTitle}</span>
            </div>

            <div className="flex items-center justify-between bg-slate-900 p-3 rounded-xl border border-slate-800">
              <div>
                <span className="text-xs text-slate-400 block">Account Number</span>
                <span className="font-mono font-bold text-white text-base">{donationDetails.bank.accountNumber}</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(donationDetails.bank.accountNumber, 'modalAcc')}
                className="px-3 py-1.5 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg text-xs flex items-center gap-1.5 font-bold transition-colors"
              >
                {copiedKey === 'modalAcc' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copiedKey === 'modalAcc' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex items-center justify-between bg-slate-900 p-3 rounded-xl border border-slate-800">
              <div className="overflow-hidden">
                <span className="text-xs text-slate-400 block">IBAN (Interbank & International Wire)</span>
                <span className="font-mono font-bold text-amber-400 text-sm truncate block">{donationDetails.bank.iban}</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(donationDetails.bank.iban, 'modalIban')}
                className="px-3 py-1.5 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg text-xs flex items-center gap-1.5 font-bold transition-colors shrink-0 ml-2"
              >
                {copiedKey === 'modalIban' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copiedKey === 'modalIban' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-3 text-sm">
            {donationDetails.mobileWallets.map((wallet, idx) => (
              <div key={idx} className="flex items-center justify-between bg-slate-900 p-3 rounded-xl border border-slate-800">
                <div>
                  <div className="font-bold text-white">{wallet.provider}</div>
                  <div className="font-mono font-bold text-amber-400">{wallet.number}</div>
                  <div className="text-xs text-slate-400">{wallet.title}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(wallet.number, `modalWallet-${idx}`)}
                  className="px-3 py-1.5 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg text-xs flex items-center gap-1.5 font-bold transition-colors"
                >
                  {copiedKey === `modalWallet-${idx}` ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedKey === `modalWallet-${idx}` ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* WhatsApp Receipt Trigger CTA */}
        <div className="mt-6 space-y-3">
          <a
            href={getWhatsAppMessage()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 px-6 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-xl shadow-amber-400/20 flex items-center justify-center gap-2 text-base transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            <span>
              {language === 'de' ? 'Spendenbestätigung per WhatsApp senden' : 'Confirm & Share Receipt on WhatsApp'}
            </span>
          </a>

          <p className="text-xs text-center text-slate-400 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>100% of contributions directly support student education and supplies.</span>
          </p>
        </div>

      </div>
    </div>
  );
}
