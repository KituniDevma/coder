import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { ScreenRoute } from '../types';

interface HealthIssuesWizardProps {
  onBack: () => void;
  onNavigate: (route: ScreenRoute) => void;
}

export const HealthIssuesWizard: React.FC<HealthIssuesWizardProps> = ({
  onBack,
  onNavigate,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [forWhom, setForWhom] = useState<'me' | 'child' | null>(null);
  const [clarifyMethod, setClarifyMethod] = useState<'self' | 'doctor' | null>(null);
  const [speakMethod, setSpeakMethod] = useState<'online' | 'local' | null>(null);
  const [contactMethod, setContactMethod] = useState<'video' | 'phone' | 'chat' | null>(
    null
  );

  const handleBack = () => {
    if (step === 1) {
      onBack();
    } else {
      setStep((s) => (s - 1) as 1 | 2 | 3 | 4);
    }
  };

  const handleContinue = () => {
    if (step === 1 && forWhom) {
      setStep(2);
    } else if (step === 2 && clarifyMethod) {
      if (clarifyMethod === 'self') {
        onNavigate({ name: 'service-info', serviceId: 'symptom-checker' });
      } else {
        setStep(3);
      }
    } else if (step === 3 && speakMethod) {
      if (speakMethod === 'local') {
        onNavigate({ name: 'service-info', serviceId: 'appointment-service' });
      } else {
        setStep(4);
      }
    } else if (step === 4 && contactMethod) {
      if (contactMethod === 'video') {
        onNavigate({
          name: 'video-consultation',
          isPediatric: forWhom === 'child',
        });
      } else if (contactMethod === 'chat') {
        onNavigate({ name: 'live-chat' });
      } else {
        onNavigate({ name: 'service-info', serviceId: 'appointment-service' });
      }
    }
  };

  const canContinue =
    (step === 1 && forWhom !== null) ||
    (step === 2 && clarifyMethod !== null) ||
    (step === 3 && speakMethod !== null) ||
    (step === 4 && contactMethod !== null);

  return (
    <div className="min-h-full bg-white flex flex-col">
      {/* Header */}
      <div className="px-4 py-3.5 border-b border-slate-100 flex items-center gap-3 sticky top-0 bg-white z-10">
        <button
          onClick={handleBack}
          className="p-1.5 -ml-1.5 rounded-full hover:bg-slate-100 text-slate-700"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-[15px] font-semibold text-slate-800">Health issues</span>
      </div>

      {/* Progress Bar */}
      <div className="h-1 bg-slate-100 w-full">
        <div
          className="h-full bg-[#0066CC] transition-all duration-300"
          style={{ width: `${(step / 4) * 100}%` }}
        />
      </div>

      {/* Body */}
      <div className="flex-1 p-5">
        {step === 1 && (
          <div>
            <h2 className="text-[20px] font-bold text-slate-900 mb-6">
              Who is this treatment for?
            </h2>
            <div className="space-y-3">
              {[
                { id: 'me' as const, label: 'For me' },
                { id: 'child' as const, label: 'For my child' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setForWhom(opt.id)}
                  className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition ${
                    forWhom === opt.id
                      ? 'border-[#0066CC] bg-blue-50/40 ring-1 ring-[#0066CC]'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="text-[15px] font-medium text-slate-900">{opt.label}</span>
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      forWhom === opt.id ? 'border-[#0066CC]' : 'border-slate-300'
                    }`}
                  >
                    {forWhom === opt.id && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#0066CC]" />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-[20px] font-bold text-slate-900 mb-6">
              How would you like to clarify your symptoms?
            </h2>
            <div className="space-y-3">
              {[
                { id: 'self' as const, label: 'Check symptoms myself' },
                { id: 'doctor' as const, label: 'Talk to a doctor directly' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setClarifyMethod(opt.id)}
                  className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition ${
                    clarifyMethod === opt.id
                      ? 'border-[#0066CC] bg-blue-50/40 ring-1 ring-[#0066CC]'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="text-[15px] font-medium text-slate-900">{opt.label}</span>
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      clarifyMethod === opt.id ? 'border-[#0066CC]' : 'border-slate-300'
                    }`}
                  >
                    {clarifyMethod === opt.id && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#0066CC]" />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-[20px] font-bold text-slate-900 mb-6">
              How would you like to speak with a doctor?
            </h2>
            <div className="space-y-3">
              <button
                onClick={() => setSpeakMethod('online')}
                className={`w-full p-4 rounded-xl border text-left flex items-start justify-between gap-3 transition ${
                  speakMethod === 'online'
                    ? 'border-[#0066CC] bg-blue-50/40 ring-1 ring-[#0066CC]'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <p className="text-[15px] font-medium text-slate-900">
                    Online in a few minutes
                  </p>
                  <p className="text-[13px] text-slate-500 mt-1">
                    Sick notes and digital prescriptions are also possible here
                  </p>
                </div>
                <span
                  className={`w-5 h-5 mt-0.5 rounded-full border-2 shrink-0 flex items-center justify-center ${
                    speakMethod === 'online' ? 'border-[#0066CC]' : 'border-slate-300'
                  }`}
                >
                  {speakMethod === 'online' && (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0066CC]" />
                  )}
                </span>
              </button>

              <button
                onClick={() => setSpeakMethod('local')}
                className={`w-full p-4 rounded-xl border text-left flex items-start justify-between gap-3 transition ${
                  speakMethod === 'local'
                    ? 'border-[#0066CC] bg-blue-50/40 ring-1 ring-[#0066CC]'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <p className="text-[15px] font-medium text-slate-900">
                    Request an appointment at a local practice
                  </p>
                  <p className="text-[13px] text-slate-500 mt-1">
                    Book at hospitals & channeling centers across Sri Lanka
                  </p>
                </div>
                <span
                  className={`w-5 h-5 mt-0.5 rounded-full border-2 shrink-0 flex items-center justify-center ${
                    speakMethod === 'local' ? 'border-[#0066CC]' : 'border-slate-300'
                  }`}
                >
                  {speakMethod === 'local' && (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0066CC]" />
                  )}
                </span>
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="text-[20px] font-bold text-slate-900 mb-6">
              How would you like to contact the doctor?
            </h2>
            <div className="space-y-3">
              <button
                onClick={() => setContactMethod('video')}
                className={`w-full p-4 rounded-xl border text-left flex items-start justify-between gap-3 transition ${
                  contactMethod === 'video'
                    ? 'border-[#0066CC] bg-blue-50/40 ring-1 ring-[#0066CC]'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <span className="inline-block text-[11px] font-semibold bg-[#0066CC] text-white px-2 py-0.5 rounded mb-1.5">
                    Recommended
                  </span>
                  <p className="text-[15px] font-medium text-slate-900">
                    Video consultation
                  </p>
                  <p className="text-[13px] text-slate-500 mt-1">
                    Sick notes and prescriptions are only possible here
                  </p>
                </div>
                <span
                  className={`w-5 h-5 mt-0.5 rounded-full border-2 shrink-0 flex items-center justify-center ${
                    contactMethod === 'video' ? 'border-[#0066CC]' : 'border-slate-300'
                  }`}
                >
                  {contactMethod === 'video' && (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0066CC]" />
                  )}
                </span>
              </button>

              {[
                { id: 'phone' as const, label: 'Phone' },
                { id: 'chat' as const, label: 'Live chat' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setContactMethod(opt.id)}
                  className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition ${
                    contactMethod === opt.id
                      ? 'border-[#0066CC] bg-blue-50/40 ring-1 ring-[#0066CC]'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="text-[15px] font-medium text-slate-900">{opt.label}</span>
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      contactMethod === opt.id ? 'border-[#0066CC]' : 'border-slate-300'
                    }`}
                  >
                    {contactMethod === opt.id && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#0066CC]" />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="p-5 border-t border-slate-100 bg-white">
        <button
          disabled={!canContinue}
          onClick={handleContinue}
          className={`w-full py-3.5 rounded-xl font-semibold text-[15px] transition ${
            canContinue
              ? 'bg-[#0066CC] text-white hover:bg-[#0055AA] active:scale-[0.99]'
              : 'bg-blue-200/70 text-white cursor-not-allowed'
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
};
