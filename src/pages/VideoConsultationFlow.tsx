import React, { useState } from 'react';
import {
  X,
  Search,
  ChevronRight,
  Video,
  Mic,
  MicOff,
  VideoOff,
  PhoneOff,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { MEDICAL_CONCERNS, SRI_LANKA_DOCTORS } from '../data/sriLankaData';
import type { ActivityItem, Doctor, UserProfile } from '../types';

interface VideoConsultationFlowProps {
  user: UserProfile;
  isPediatric?: boolean;
  preselectedConcern?: string;
  preselectedDoctorId?: string;
  onClose: () => void;
  onComplete: (activity: ActivityItem) => void;
}

export const VideoConsultationFlow: React.FC<VideoConsultationFlowProps> = ({
  user,
  isPediatric = false,
  preselectedConcern,
  preselectedDoctorId,
  onClose,
  onComplete,
}) => {
  const [step, setStep] = useState<'concern' | 'doctor' | 'call' | 'done'>(
    preselectedDoctorId ? 'call' : preselectedConcern ? 'doctor' : 'concern'
  );
  const [query, setQuery] = useState('');
  const [selectedConcern, setSelectedConcern] = useState<string>(
    preselectedConcern || (isPediatric ? 'Pediatric consultation' : '')
  );
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor>(
    SRI_LANKA_DOCTORS.find((d) => d.id === preselectedDoctorId) ||
      (isPediatric ? SRI_LANKA_DOCTORS[2] : SRI_LANKA_DOCTORS[0])
  );
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [needSickNote, setNeedSickNote] = useState(true);

  const filteredConcerns = MEDICAL_CONCERNS.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  const handleEndCall = () => {
    const today = new Date().toLocaleDateString('en-GB').replace(/\//g, '.');
    const newActivity: ActivityItem = {
      id: `act-${Date.now()}`,
      monthLabel: 'December 2026',
      date: today,
      type: 'Medical Video Consultation',
      title: selectedConcern || 'General Consultation',
      doctorName: `${selectedDoctor.name} — ${selectedDoctor.city}`,
      doctorSpecialty: `${selectedDoctor.specialty} (${selectedDoctor.slmcNo})`,
      patientName: user.fullName,
      statusLabel: 'Documents ready',
      allowSupportAccess: false,
      securedInSuwaSafe: false,
      doctorId: selectedDoctor.id,
      documents: [
        {
          id: `rx-${Date.now()}`,
          type: 'prescription',
          title: 'Digital Prescription (e-Rx)',
          date: today,
          content: `SUWADOC LK — DIGITAL PRESCRIPTION\nDoctor: ${selectedDoctor.name} (${selectedDoctor.slmcNo})\nPatient: ${user.fullName} (NIC: ${user.nic})\nConcern: ${selectedConcern}\nDate: ${today}\n\nRx:\n1. Paracetamol 500mg — 2 tablets every 6 hours if fever/pain.\n2. Vitamin C 500mg — 1 tablet daily for 7 days.\n\nValid at all SPC Rajya Osusala & registered Sri Lankan pharmacies.`,
        },
        ...(needSickNote
          ? [
              {
                id: `sn-${Date.now()}`,
                type: 'sick-note' as const,
                title: 'Medical Certificate / Sick Note',
                date: today,
                content: `MEDICAL CERTIFICATE — SUWADOC LK\nThis is to certify that ${user.fullName} (NIC: ${user.nic}) was examined via telemedicine video consultation on ${today} for ${selectedConcern}.\n\nRecommended medical rest: 2 days.\nSigned digitally by ${selectedDoctor.name} (${selectedDoctor.slmcNo}).`,
              },
            ]
          : []),
      ],
    };
    onComplete(newActivity);
    setStep('done');
  };

  return (
    <div className="min-h-full bg-white flex flex-col">
      {/* Header */}
      <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
        <span className="text-[15px] font-semibold text-slate-800">
          {isPediatric ? 'Pediatric Video Consultation' : 'Medical Video Consultation'}
        </span>
        <button
          onClick={onClose}
          className="p-1.5 rounded-full hover:bg-slate-100 text-slate-600"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {step === 'concern' && (
        <div className="flex-1 flex flex-col">
          <div className="p-4 border-b border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-700">
                Please select a concern
              </span>
              <span className="text-xs text-[#0066CC] font-semibold">Sri Lanka</span>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Fever, Dengue, Cold, Acne..."
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
              />
            </div>
          </div>

          <div className="flex-1 divide-y divide-slate-100 overflow-y-auto">
            {filteredConcerns.map((concern) => (
              <button
                key={concern.id}
                onClick={() => {
                  setSelectedConcern(concern.label);
                  setStep('doctor');
                }}
                className="w-full px-4 py-3.5 flex items-center gap-3 text-left hover:bg-slate-50 transition"
              >
                <span className="text-lg">{concern.icon}</span>
                <span className="flex-1 text-[15px] text-slate-800">{concern.label}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 'doctor' && (
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          <div>
            <p className="text-xs font-semibold text-[#0066CC] uppercase">
              Concern: {selectedConcern}
            </p>
            <h2 className="text-lg font-bold text-slate-900 mt-1">
              Available SLMC Doctors Now
            </h2>
          </div>

          <label className="flex items-center gap-2.5 p-3 rounded-xl bg-blue-50/60 border border-blue-100 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={needSickNote}
              onChange={(e) => setNeedSickNote(e.target.checked)}
              className="w-4 h-4 accent-[#0066CC]"
            />
            Request a digital Medical Certificate (Sick Note) if applicable
          </label>

          <div className="space-y-3">
            {SRI_LANKA_DOCTORS.map((doc) => (
              <div
                key={doc.id}
                className="p-4 rounded-2xl border border-slate-200 hover:border-[#0066CC] transition bg-white shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#0066CC] text-white font-bold flex items-center justify-center shrink-0">
                    {doc.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-slate-900 text-[15px] truncate">
                        {doc.name}
                      </p>
                      <span className="flex items-center gap-0.5 text-xs font-semibold text-amber-600">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {doc.rating}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{doc.specialty}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {doc.hospital}, {doc.city} • {doc.slmcNo}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                        Online • LKR {doc.feeLkr.toLocaleString()}
                      </span>
                      <button
                        onClick={() => {
                          setSelectedDoctor(doc);
                          setStep('call');
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-[#0066CC] text-white text-xs font-semibold hover:bg-[#0055AA]"
                      >
                        Start Video Call
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {step === 'call' && (
        <div className="flex-1 bg-slate-900 text-white flex flex-col justify-between p-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Encrypted HD Video • Sri Lanka
              </span>
              <h3 className="text-lg font-bold mt-2">{selectedDoctor.name}</h3>
              <p className="text-xs text-slate-300">
                {selectedDoctor.specialty} • {selectedDoctor.slmcNo}
              </p>
            </div>
          </div>

          <div className="my-auto text-center py-10">
            <div className="w-24 h-24 rounded-full bg-[#0066CC] text-white text-3xl font-bold flex items-center justify-center mx-auto mb-4 ring-4 ring-blue-400/30">
              {selectedDoctor.initials}
            </div>
            <p className="text-sm text-slate-200 max-w-xs mx-auto">
              &ldquo;Ayubowan {user.shortName}! I&apos;ve reviewed your concern (
              {selectedConcern || 'General'}). How long have you been experiencing these
              symptoms?&rdquo;
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-center gap-5">
              <button
                onClick={() => setMicOn((m) => !m)}
                className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  micOn ? 'bg-slate-700' : 'bg-red-500'
                }`}
              >
                {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setCamOn((c) => !c)}
                className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  camOn ? 'bg-slate-700' : 'bg-red-500'
                }`}
              >
                {camOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
              </button>
              <button
                onClick={handleEndCall}
                className="w-14 h-12 rounded-full bg-red-600 hover:bg-red-700 flex items-center justify-center"
                title="End Consultation & Receive Documents"
              >
                <PhoneOff className="w-5 h-5" />
              </button>
            </div>
            <p className="text-center text-xs text-slate-400">
              Tap the red button to finish consultation and receive your digital prescription
              &amp; sick note
            </p>
          </div>
        </div>
      )}

      {step === 'done' && (
        <div className="flex-1 p-6 flex flex-col items-center justify-center text-center">
          <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4" />
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Consultation Completed
          </h2>
          <p className="text-sm text-slate-600 max-w-xs mb-6">
            Your digital prescription{needSickNote ? ' and medical certificate' : ''} from{' '}
            <strong>{selectedDoctor.name}</strong> are now ready in your{' '}
            <strong>Activities</strong> tab.
          </p>
          <button
            onClick={onClose}
            className="w-full py-3.5 rounded-xl bg-[#0066CC] text-white font-semibold text-sm"
          >
            View in Activities
          </button>
        </div>
      )}
    </div>
  );
};
