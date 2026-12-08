import React, { useState } from 'react';
import { ArrowLeft, Search, X, Send, CheckCircle2, AlertTriangle } from 'lucide-react';
import { FREQUENT_SYMPTOMS, RISK_FACTORS } from '../data/sriLankaData';
import type { ActivityItem, ScreenRoute, UserProfile } from '../types';

interface SymptomCheckerFlowProps {
  user: UserProfile;
  onBack: () => void;
  onNavigate: (route: ScreenRoute) => void;
  onSaveAssessment: (activity: ActivityItem) => void;
}

export const SymptomCheckerFlow: React.FC<SymptomCheckerFlowProps> = ({
  user,
  onBack,
  onNavigate,
  onSaveAssessment,
}) => {
  const [stage, setStage] = useState<'terms' | 'chat' | 'result'>('terms');
  const [consentPrivacy, setConsentPrivacy] = useState(false);
  const [consentData, setConsentData] = useState(false);

  // Chat Q&A state
  const [forWhom, setForWhom] = useState<'Myself' | 'Someone else' | null>(null);
  const [gender, setGender] = useState<'Male' | 'Female' | 'Diverse' | null>(null);
  const [ageInput, setAgeInput] = useState('');
  const [age, setAge] = useState<string | null>(null);
  const [selectedRisks, setSelectedRisks] = useState<string[]>([]);
  const [risksConfirmed, setRisksConfirmed] = useState(false);

  // Symptom search modal
  const [showSymptomModal, setShowSymptomModal] = useState(false);
  const [symptomQuery, setSymptomQuery] = useState('');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const toggleRisk = (risk: string) => {
    setSelectedRisks((prev) =>
      prev.includes(risk) ? prev.filter((r) => r !== risk) : [...prev, risk]
    );
  };

  const toggleSymptom = (sym: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(sym) ? prev.filter((s) => s !== sym) : [...prev, sym]
    );
  };

  const handleFinishAssessment = () => {
    const today = new Date().toLocaleDateString('en-GB').replace(/\//g, '.');
    const summaryText = `SUWADOC LK — SYMPTOM CHECKER ASSESSMENT\nDate: ${today}\nPatient: ${
      forWhom === 'Myself' ? user.fullName : 'Family Member'
    } (${gender}, Age ${age})\nRisk Factors: ${
      selectedRisks.length ? selectedRisks.join(', ') : 'None'
    }\nSymptoms: ${selectedSymptoms.join(', ')}\n\nInitial Assessment:\nPossible causes include Viral Upper Respiratory Infection or Seasonal Fever (in Sri Lanka, if fever persists >48h, consider a Dengue NS1 antigen test).\n\nRecommended Action: Speak with an SLMC doctor via Medical Video Consultation for personalized advice.`;

    onSaveAssessment({
      id: `act-${Date.now()}`,
      monthLabel: 'December 2026',
      date: today,
      type: 'Symptom Checker Assessment',
      title: selectedSymptoms.slice(0, 2).join(', ') || 'Symptom Check',
      patientName: user.fullName,
      statusLabel: 'Assessment ready',
      allowSupportAccess: false,
      securedInSuwaSafe: false,
      documents: [
        {
          id: `doc-sc-${Date.now()}`,
          type: 'assessment-report',
          title: 'Symptom Checker Summary (PDF)',
          date: today,
          content: summaryText,
        },
      ],
    });
    setShowSymptomModal(false);
    setStage('result');
  };

  return (
    <div className="min-h-full bg-white flex flex-col relative">
      {/* Header */}
      <div className="px-4 py-3.5 border-b border-slate-100 flex items-center gap-3 sticky top-0 bg-white z-10">
        <button
          onClick={onBack}
          className="p-1.5 -ml-1.5 rounded-full hover:bg-slate-100 text-slate-700"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-[15px] font-semibold text-slate-800">Symptom Checker</span>
      </div>

      {/* Stage 1: Terms of Use */}
      {stage === 'terms' && (
        <div className="flex-1 flex flex-col justify-between p-5 overflow-y-auto">
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900">
              Terms of Use — SuwaDoc Symptom Checker
            </h2>
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex gap-2.5">
              <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600" />
              <p>
                This application does not replace a medical diagnosis. In the event of sudden
                severe symptoms or emergencies in Sri Lanka, dial <strong>1990</strong>{' '}
                immediately.
              </p>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              The health navigator can be used for self-assessment or on behalf of a third
              party. For minors, it may only be used by a parent or legal guardian.
            </p>

            <div className="space-y-3 pt-2">
              <label className="flex items-start gap-3 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentPrivacy}
                  onChange={(e) => setConsentPrivacy(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#0066CC]"
                />
                <span>
                  I have read the privacy policy and the declaration of consent of SuwaDoc LK.
                </span>
              </label>

              <label className="flex items-start gap-3 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentData}
                  onChange={(e) => setConsentData(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#0066CC]"
                />
                <span>I consent to the processing of my personal health data.</span>
              </label>

              <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl">
                This application is an AI-assisted triage system. Your information is processed
                automatically to provide suitable medical recommendations.
              </p>
            </div>
          </div>

          <button
            disabled={!(consentPrivacy && consentData)}
            onClick={() => setStage('chat')}
            className={`w-full mt-6 py-3.5 rounded-xl font-semibold text-[15px] transition ${
              consentPrivacy && consentData
                ? 'bg-[#0066CC] text-white hover:bg-[#0055AA]'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            Accept
          </button>
        </div>
      )}

      {/* Stage 2: Interactive Chat */}
      {stage === 'chat' && (
        <div className="flex-1 flex flex-col bg-[#F5F7FA]">
          <div className="flex-1 p-4 space-y-4 overflow-y-auto">
            {/* Welcome */}
            <div className="bg-white p-3.5 rounded-2xl rounded-tl-sm shadow-sm border border-slate-200/70 max-w-[88%] text-sm text-slate-800">
              Welcome to the symptom checker. I will now ask you a few questions to better
              assess your state of health.
            </div>

            {/* Q1: For whom */}
            <div className="bg-white p-3.5 rounded-2xl rounded-tl-sm shadow-sm border border-slate-200/70 max-w-[88%] text-sm text-slate-800">
              Is the assessment for yourself or for someone else?
            </div>

            {!forWhom ? (
              <div className="flex justify-end gap-2">
                {(['Someone else', 'Myself'] as const).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setForWhom(opt)}
                    className="px-4 py-2 rounded-xl bg-white border border-[#0066CC] text-[#0066CC] text-sm font-medium hover:bg-blue-50"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex justify-end">
                <span className="px-4 py-2 rounded-2xl rounded-tr-sm bg-blue-100 text-[#004C99] text-sm font-medium">
                  {forWhom}
                </span>
              </div>
            )}

            {/* Q2: Gender */}
            {forWhom && (
              <>
                <div className="bg-white p-3.5 rounded-2xl rounded-tl-sm shadow-sm border border-slate-200/70 max-w-[88%] text-sm text-slate-800">
                  What is your gender?
                </div>
                {!gender ? (
                  <div className="flex justify-end gap-2">
                    {(['Male', 'Female', 'Diverse'] as const).map((g) => (
                      <button
                        key={g}
                        onClick={() => setGender(g)}
                        className="px-4 py-2 rounded-xl bg-white border border-[#0066CC] text-[#0066CC] text-sm font-medium hover:bg-blue-50"
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex justify-end">
                    <span className="px-4 py-2 rounded-2xl rounded-tr-sm bg-blue-100 text-[#004C99] text-sm font-medium">
                      {gender}
                    </span>
                  </div>
                )}
              </>
            )}

            {/* Q3: Age */}
            {gender && (
              <>
                <div className="bg-white p-3.5 rounded-2xl rounded-tl-sm shadow-sm border border-slate-200/70 max-w-[88%] text-sm text-slate-800">
                  How old are you?
                </div>
                {age && (
                  <div className="flex justify-end">
                    <span className="px-4 py-2 rounded-2xl rounded-tr-sm bg-blue-100 text-[#004C99] text-sm font-medium">
                      {age}
                    </span>
                  </div>
                )}
              </>
            )}

            {/* Q4: Risk Factors */}
            {age && (
              <>
                <div className="bg-white p-3.5 rounded-2xl rounded-tl-sm shadow-sm border border-slate-200/70 max-w-[88%] text-sm text-slate-800">
                  Thank you for providing your general information. First, I would like to
                  learn about your risk factors. Please choose any that apply to you.
                </div>

                {!risksConfirmed ? (
                  <div className="space-y-2 pl-6">
                    {RISK_FACTORS.map((risk) => (
                      <label
                        key={risk}
                        className="flex items-center justify-between gap-2 bg-white p-3 rounded-xl border border-slate-200 text-sm text-slate-800 cursor-pointer"
                      >
                        <span>{risk}</span>
                        <input
                          type="checkbox"
                          checked={selectedRisks.includes(risk)}
                          onChange={() => toggleRisk(risk)}
                          className="w-4 h-4 accent-[#0066CC]"
                        />
                      </label>
                    ))}
                    <button
                      onClick={() => setRisksConfirmed(true)}
                      className="w-full py-2.5 rounded-xl bg-[#0066CC] text-white font-semibold text-sm mt-2"
                    >
                      {selectedRisks.length ? 'Confirm selection' : 'None apply — Continue'}
                    </button>
                  </div>
                ) : (
                  <div className="flex justify-end">
                    <span className="px-4 py-2 rounded-2xl rounded-tr-sm bg-blue-100 text-[#004C99] text-sm font-medium">
                      {selectedRisks.length ? selectedRisks.join(', ') : 'None'}
                    </span>
                  </div>
                )}
              </>
            )}

            {/* Q5: Symptoms */}
            {risksConfirmed && (
              <div className="bg-white p-3.5 rounded-2xl rounded-tl-sm shadow-sm border border-slate-200/70 max-w-[88%] text-sm text-slate-800 space-y-2">
                <p className="font-medium">What are your current symptoms?</p>
                <p className="text-xs text-slate-500">
                  If you provide 2 to 3 symptoms, the possible causes can be determined with
                  more accuracy.
                </p>
              </div>
            )}
          </div>

          {/* Bottom input bar */}
          {gender && !age && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (ageInput.trim()) setAge(ageInput.trim());
              }}
              className="p-3 bg-white border-t border-slate-200 flex gap-2"
            >
              <input
                type="number"
                min={1}
                max={120}
                value={ageInput}
                onChange={(e) => setAgeInput(e.target.value)}
                placeholder="Please enter a number (e.g. 25)"
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
              />
              <button
                type="submit"
                className="px-4 rounded-xl bg-[#0066CC] text-white flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}

          {risksConfirmed && (
            <div className="p-4 bg-white border-t border-slate-200">
              <button
                onClick={() => setShowSymptomModal(true)}
                className="w-full py-3.5 rounded-xl bg-[#0066CC] text-white font-semibold text-sm"
              >
                Search and add symptoms
              </button>
            </div>
          )}
        </div>
      )}

      {/* Stage 3: Assessment Result */}
      {stage === 'result' && (
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-slate-900">Initial Assessment Complete</h2>
              <p className="text-xs text-slate-600 mt-1">
                Saved to your <strong>Activities</strong> tab.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl border border-slate-200 space-y-2">
            <p className="text-xs font-semibold text-slate-500 uppercase">
              Reported Symptoms
            </p>
            <div className="flex flex-wrap gap-1.5">
              {selectedSymptoms.map((s) => (
                <span
                  key={s}
                  className="px-2.5 py-1 rounded-full bg-blue-50 text-[#0066CC] text-xs font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl border border-slate-200 space-y-2">
            <p className="text-xs font-semibold text-slate-500 uppercase">
              Possible Causes &amp; Sri Lanka Guidance
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              Based on your inputs, your symptoms are commonly associated with a{' '}
              <strong>Viral Upper Respiratory Infection</strong> or{' '}
              <strong>Seasonal Fever</strong>. In Sri Lanka, if fever lasts more than 48 hours
              or is accompanied by body aches, doctors recommend a{' '}
              <strong>Dengue NS1 Antigen / FBC test</strong>.
            </p>
          </div>

          <button
            onClick={() => onNavigate({ name: 'video-consultation' })}
            className="w-full py-3.5 rounded-xl bg-[#0066CC] text-white font-semibold text-sm"
          >
            Start Medical Video Consultation
          </button>
          <button
            onClick={onBack}
            className="w-full py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm"
          >
            Done
          </button>
        </div>
      )}

      {/* Symptom Search Modal */}
      {showSymptomModal && (
        <div className="absolute inset-0 bg-white z-30 flex flex-col">
          <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between">
            <span className="font-semibold text-slate-800 text-[15px]">
              Search and add symptoms
            </span>
            <button
              onClick={() => setShowSymptomModal(false)}
              className="p-1.5 rounded-full hover:bg-slate-100"
            >
              <X className="w-5 h-5 text-slate-600" />
            </button>
          </div>

          <div className="p-4 flex-1 overflow-y-auto space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={symptomQuery}
                onChange={(e) => setSymptomQuery(e.target.value)}
                placeholder="Enter a symptom, e.g. headache"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
              />
            </div>

            <p className="text-xs font-semibold text-slate-500 uppercase">
              Frequent symptoms — add directly
            </p>
            <div className="flex flex-wrap gap-2">
              {FREQUENT_SYMPTOMS.filter((s) =>
                s.toLowerCase().includes(symptomQuery.toLowerCase())
              ).map((sym) => {
                const active = selectedSymptoms.includes(sym);
                return (
                  <button
                    key={sym}
                    onClick={() => toggleSymptom(sym)}
                    className={`px-3.5 py-2 rounded-xl text-sm font-medium border transition ${
                      active
                        ? 'bg-[#0066CC] text-white border-[#0066CC]'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-[#0066CC]'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}
                    {sym}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-4 border-t border-slate-100">
            <button
              disabled={selectedSymptoms.length === 0}
              onClick={handleFinishAssessment}
              className={`w-full py-3.5 rounded-xl font-semibold text-sm transition ${
                selectedSymptoms.length > 0
                  ? 'bg-[#0066CC] text-white'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Submit selection ({selectedSymptoms.length})
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
