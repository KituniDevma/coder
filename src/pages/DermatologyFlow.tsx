import React, { useState } from 'react';
import { ArrowLeft, Camera, CheckCircle2 } from 'lucide-react';
import type { ActivityItem, UserProfile } from '../types';

interface DermatologyFlowProps {
  user: UserProfile;
  onBack: () => void;
  onSubmit: (activity: ActivityItem) => void;
}

export const DermatologyFlow: React.FC<DermatologyFlowProps> = ({
  user,
  onBack,
  onSubmit,
}) => {
  const [area, setArea] = useState('Face / Neck');
  const [duration, setDuration] = useState('1–7 days');
  const [description, setDescription] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const today = new Date().toLocaleDateString('en-GB').replace(/\//g, '.');
    onSubmit({
      id: `act-${Date.now()}`,
      monthLabel: 'December 2026',
      date: today,
      type: 'Online Dermatology',
      title: `Skin check (${area})`,
      doctorName: 'Dr. Dilani Fernando — Dermatologist, Colombo',
      doctorSpecialty: 'Consultant Dermatologist (SLMC 29104)',
      patientName: user.fullName,
      statusLabel: 'Submitted for review',
      allowSupportAccess: false,
      securedInSuwaSafe: false,
      doctorId: 'doc-2',
      documents: [
        {
          id: `derm-${Date.now()}`,
          type: 'doctors-letter',
          title: 'Dermatology Case Submission',
          date: today,
          content: `ONLINE DERMATOLOGY SUBMISSION\nArea: ${area}\nDuration: ${duration}\nPhoto: ${
            photoName || 'Attached skin photo'
          }\nNotes: ${description || 'Mild skin irritation.'}\n\nAssigned to Dr. Dilani Fernando (SLMC 29104).`,
        },
      ],
    });
    setDone(true);
  };

  return (
    <div className="min-h-full bg-white flex flex-col">
      <div className="px-4 py-3.5 border-b border-slate-100 flex items-center gap-3 sticky top-0 bg-white z-10">
        <button
          onClick={onBack}
          className="p-1.5 -ml-1.5 rounded-full hover:bg-slate-100 text-slate-700"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-[15px] font-semibold text-slate-800">
          Online Dermatology Consultation
        </span>
      </div>

      {done ? (
        <div className="flex-1 p-6 flex flex-col items-center justify-center text-center">
          <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4" />
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Sent to Dermatologist
          </h2>
          <p className="text-sm text-slate-600 max-w-xs mb-6">
            Dr. Dilani Fernando will review your photos and send a treatment plan to your{' '}
            <strong>Activities</strong> tab.
          </p>
          <button
            onClick={onBack}
            className="w-full py-3.5 rounded-xl bg-[#0066CC] text-white font-semibold text-sm"
          >
            Back to Services
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex-1 p-5 space-y-4 overflow-y-auto">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Affected body area
            </label>
            <select
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-3 text-sm bg-white"
            >
              <option>Face / Neck</option>
              <option>Arms / Hands</option>
              <option>Legs / Feet</option>
              <option>Chest / Back</option>
              <option>Scalp</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              How long have you had this?
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-3 text-sm bg-white"
            >
              <option>Less than 24 hours</option>
              <option>1–7 days</option>
              <option>1–4 weeks</option>
              <option>More than a month</option>
            </select>
          </div>

          <label className="block border-2 border-dashed border-slate-300 rounded-2xl p-5 text-center cursor-pointer hover:border-[#0066CC]">
            <Camera className="w-7 h-7 text-[#0066CC] mx-auto mb-1.5" />
            <p className="text-sm font-semibold text-slate-800">
              {photoName || 'Upload clear photo of skin concern'}
            </p>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => setPhotoName(e.target.files?.[0]?.name || 'skin_photo.jpg')}
            />
          </label>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Describe symptoms (itching, pain, redness)
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Itchy red patches on forearm since 3 days..."
              className="w-full rounded-xl border border-slate-300 p-3 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#0066CC] text-white font-semibold text-sm"
          >
            Submit to Dermatologist
          </button>
        </form>
      )}
    </div>
  );
};
