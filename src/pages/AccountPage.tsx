import React, { useState } from 'react';
import { ArrowLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import type { UserProfile } from '../types';

interface AccountPageProps {
  user: UserProfile;
  onUpdateUser: (user: UserProfile) => void;
}

type SubView =
  | 'main'
  | 'profile'
  | 'faq'
  | 'feedback'
  | 'accessibility'
  | 'consents'
  | 'settings'
  | 'legal'
  | 'privacy'
  | 'terms'
  | 'imprint'
  | 'licenses';

export const AccountPage: React.FC<AccountPageProps> = ({ user, onUpdateUser }) => {
  const [view, setView] = useState<SubView>('main');
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  const renderHeader = (title: string, backTo: SubView = 'main') => (
    <div className="px-4 py-3.5 bg-white border-b border-slate-200 flex items-center gap-3 sticky top-0 z-10">
      <button
        onClick={() => setView(backTo)}
        className="p-1.5 -ml-1.5 rounded-full hover:bg-slate-100 text-slate-700"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>
      <span className="text-[15px] font-semibold text-slate-800">{title}</span>
    </div>
  );

  if (view === 'profile') {
    return (
      <div className="min-h-full bg-[#F5F7FA]">
        {renderHeader('Profile information')}
        <div className="p-5 space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-slate-200 space-y-3 text-sm">
            {[
              { label: 'Full Name', value: user.fullName },
              { label: 'SuwaDoc ID', value: user.suwaId },
              { label: 'Sri Lanka NIC', value: user.nic },
              { label: 'Mobile', value: user.phone },
              { label: 'District', value: user.district },
              { label: 'Blood Group', value: user.bloodGroup },
              { label: 'Allergies', value: user.allergies },
            ].map((row) => (
              <div
                key={row.label}
                className="flex justify-between py-2 border-b border-slate-100 last:border-b-0"
              >
                <span className="text-slate-500">{row.label}</span>
                <span className="font-medium text-slate-900">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (view === 'settings') {
    return (
      <div className="min-h-full bg-[#F5F7FA]">
        {renderHeader('Settings')}
        <div className="p-5 space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-slate-200 space-y-3">
            <p className="text-sm font-semibold text-slate-900">App Language (Sri Lanka)</p>
            <div className="grid grid-cols-3 gap-2">
              {(['English', 'සිංහල', 'தமிழ்'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => onUpdateUser({ ...user, language: lang })}
                  className={`py-2.5 rounded-xl text-sm font-medium border transition ${
                    user.language === lang
                      ? 'bg-[#0066CC] text-white border-[#0066CC]'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'legal') {
    return (
      <div className="min-h-full bg-[#F5F7FA]">
        {renderHeader('Legal')}
        <div className="p-4">
          <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
            {[
              { id: 'privacy' as const, label: 'Privacy policy' },
              { id: 'terms' as const, label: 'Terms of use' },
              { id: 'imprint' as const, label: 'Imprint' },
              { id: 'licenses' as const, label: 'OpenSource Licenses' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className="w-full px-4 py-4 flex items-center justify-between text-left hover:bg-slate-50"
              >
                <span className="text-[15px] text-slate-800">{item.label}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (view === 'privacy' || view === 'terms' || view === 'imprint' || view === 'licenses') {
    const titles: Record<string, string> = {
      privacy: 'Privacy policy',
      terms: 'Terms of use',
      imprint: 'Imprint',
      licenses: 'OpenSource Licenses',
    };
    return (
      <div className="min-h-full bg-white">
        {renderHeader(titles[view], 'legal')}
        <div className="p-5 text-sm text-slate-600 leading-relaxed space-y-3">
          <h2 className="text-lg font-bold text-slate-900">{titles[view]}</h2>
          <p>
            SuwaDoc LK processes your health and consultation data strictly in accordance with
            the <strong>Sri Lanka Personal Data Protection Act (PDPA) No. 9 of 2022</strong>{' '}
            and Sri Lanka Medical Council (SLMC) telemedicine standards.
          </p>
          <p>
            All video consultations, prescriptions, and laboratory findings are end-to-end
            encrypted and stored securely in your SuwaSafe (ePA) health vault.
          </p>
        </div>
      </div>
    );
  }

  if (view === 'faq' || view === 'consents' || view === 'accessibility') {
    return (
      <div className="min-h-full bg-white">
        {renderHeader(
          view === 'faq' ? 'FAQ' : view === 'consents' ? 'Consents' : 'Accessibility'
        )}
        <div className="p-5 space-y-3 text-sm text-slate-600">
          <p className="font-semibold text-slate-900">
            Are digital prescriptions valid at Sri Lankan pharmacies?
          </p>
          <p>
            Yes! All prescriptions issued via SuwaDoc LK Video Consultation are digitally
            signed by SLMC-registered doctors and accepted at SPC Rajya Osusala, Healthguard,
            and registered pharmacies islandwide.
          </p>
        </div>
      </div>
    );
  }

  if (view === 'feedback') {
    return (
      <div className="min-h-full bg-white">
        {renderHeader('Feedback')}
        <div className="p-5">
          {feedbackSent ? (
            <div className="text-center py-10">
              <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto mb-3" />
              <p className="font-bold text-slate-900">Thank you for your feedback!</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setFeedbackSent(true);
              }}
              className="space-y-4"
            >
              <textarea
                rows={4}
                required
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Tell us how we can improve SuwaDoc LK..."
                className="w-full rounded-xl border border-slate-300 p-3 text-sm"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#0066CC] text-white font-semibold text-sm"
              >
                Send Feedback
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-[#F5F7FA] pb-10">
      <div className="bg-white px-5 pt-6 pb-5 border-b border-slate-200/70">
        <div className="flex items-center gap-3.5 mb-4">
          <div className="w-12 h-12 rounded-full bg-[#004C99] text-white font-bold text-lg flex items-center justify-center shrink-0">
            {user.initials}
          </div>
          <div>
            <h1 className="text-[17px] font-bold text-slate-900 leading-tight">
              {user.fullName}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">{user.suwaId}</p>
          </div>
        </div>
        <button
          onClick={() => setView('profile')}
          className="w-full py-2.5 px-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          <span>Show profile information</span>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      <div className="p-4">
        <div className="bg-white rounded-2xl border border-slate-200/70 divide-y divide-slate-100 overflow-hidden shadow-xs">
          {(
            [
              { id: 'faq', label: 'FAQ' },
              { id: 'feedback', label: 'Feedback' },
              { id: 'accessibility', label: 'Report accessibility issue' },
              { id: 'consents', label: 'Consents' },
              { id: 'settings', label: `Settings (${user.language})` },
              { id: 'legal', label: 'Legal' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className="w-full px-4 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition"
            >
              <span className="text-[15px] text-slate-800">{item.label}</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
