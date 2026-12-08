import React, { useState } from 'react';
import { ArrowLeft, Upload, CheckCircle2 } from 'lucide-react';
import type { ActivityItem, UserProfile } from '../types';

interface FindingClarifyPageProps {
  user: UserProfile;
  onBack: () => void;
  onAddActivity: (activity: ActivityItem) => void;
}

export const FindingClarifyPage: React.FC<FindingClarifyPageProps> = ({
  user,
  onBack,
  onAddActivity,
}) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [step, setStep] = useState<'select' | 'upload' | 'done'>('select');
  const [notes, setNotes] = useState('');
  const [fileName, setFileName] = useState('');

  const options = [
    { id: 'medical-report', label: 'Understand a medical report' },
    { id: 'lab-test', label: 'Understand a lab or blood test (FBC, Dengue NS1, Lipid, etc.)' },
    { id: 'cost-plan', label: 'Review a treatment or cost plan' },
  ];

  const handleSubmit = () => {
    const label = options.find((o) => o.id === selected)?.label || 'Medical Report Review';
    const today = new Date().toLocaleDateString('en-GB').replace(/\//g, '.');
    onAddActivity({
      id: `act-${Date.now()}`,
      monthLabel: 'December 2026',
      date: today,
      type: 'Medical Report Review',
      title: label,
      doctorName: 'Dr. Anitha Selvarajah — Internal Medicine, Colombo',
      doctorSpecialty: 'Internal Medicine Specialist (SLMC 27650)',
      patientName: user.fullName,
      statusLabel: 'Review submitted',
      allowSupportAccess: false,
      securedInSuwaSafe: false,
      doctorId: 'doc-4',
      documents: [
        {
          id: `doc-${Date.now()}`,
          type: 'doctors-letter',
          title: 'Submitted Report Summary',
          date: today,
          content: `REPORT REVIEW REQUEST\nType: ${label}\nAttachment: ${
            fileName || 'Uploaded report'
          }\nPatient Notes: ${notes || 'Please help explain these findings.'}\n\nStatus: Assigned to an SLMC-registered specialist. Expect an explanation within 2 hours.`,
        },
      ],
    });
    setStep('done');
  };

  return (
    <div className="min-h-full bg-white flex flex-col">
      <div className="px-4 py-3.5 border-b border-slate-100 flex items-center gap-3 sticky top-0 bg-white z-10">
        <button
          onClick={() => (step === 'upload' ? setStep('select') : onBack())}
          className="p-1.5 -ml-1.5 rounded-full hover:bg-slate-100 text-slate-700"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-[15px] font-semibold text-slate-800">
          Clarify questions about a finding
        </span>
      </div>

      <div className="flex-1 p-5">
        {step === 'select' && (
          <div>
            <h2 className="text-[20px] font-bold text-slate-900 mb-6">
              How can we help you?
            </h2>
            <div className="space-y-3">
              {options.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSelected(opt.id)}
                  className={`w-full p-4 rounded-xl border text-left flex items-center justify-between gap-3 transition ${
                    selected === opt.id
                      ? 'border-[#0066CC] bg-blue-50/40 ring-1 ring-[#0066CC]'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="text-[15px] font-medium text-slate-900">{opt.label}</span>
                  <span
                    className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center ${
                      selected === opt.id ? 'border-[#0066CC]' : 'border-slate-300'
                    }`}
                  >
                    {selected === opt.id && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#0066CC]" />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'upload' && (
          <div className="space-y-4">
            <h2 className="text-[19px] font-bold text-slate-900">
              Upload your report or lab test
            </h2>
            <p className="text-sm text-slate-600">
              An SLMC-registered Sri Lankan doctor will review your findings and explain them
              in clear language.
            </p>
            <label className="block border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center cursor-pointer hover:border-[#0066CC] hover:bg-blue-50/30 transition">
              <Upload className="w-8 h-8 text-[#0066CC] mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-800">
                {fileName || 'Tap to upload PDF or photo (Asiri, Durdans, Lanka Labs, etc.)'}
              </p>
              <p className="text-xs text-slate-500 mt-1">PDF, JPG, PNG up to 10MB</p>
              <input
                type="file"
                className="hidden"
                onChange={(e) => setFileName(e.target.files?.[0]?.name || 'lab_report.pdf')}
              />
            </label>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Your questions for the doctor
              </label>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Are my platelet counts or cholesterol levels normal?"
                className="w-full rounded-xl border border-slate-300 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
              />
            </div>
          </div>
        )}

        {step === 'done' && (
          <div className="text-center py-10">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              Submitted to our Medical Team
            </h2>
            <p className="text-sm text-slate-600 max-w-xs mx-auto mb-6">
              Your report has been saved to your <strong>Activities</strong> tab. A Sri Lankan
              doctor will respond with a plain-language explanation shortly.
            </p>
            <button
              onClick={onBack}
              className="px-6 py-3 rounded-xl bg-[#0066CC] text-white font-semibold text-sm"
            >
              Back to Start
            </button>
          </div>
        )}
      </div>

      {step !== 'done' && (
        <div className="p-5 border-t border-slate-100 bg-white">
          <button
            disabled={step === 'select' && !selected}
            onClick={() => (step === 'select' ? setStep('upload') : handleSubmit())}
            className={`w-full py-3.5 rounded-xl font-semibold text-[15px] transition ${
              step === 'upload' || selected
                ? 'bg-[#0066CC] text-white hover:bg-[#0055AA]'
                : 'bg-blue-200/70 text-white cursor-not-allowed'
            }`}
          >
            {step === 'select' ? 'Continue' : 'Submit for Doctor Review'}
          </button>
        </div>
      )}
    </div>
  );
};
