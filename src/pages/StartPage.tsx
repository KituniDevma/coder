import React from 'react';
import {
  ChevronRight,
  Stethoscope,
  FileCheck2,
  ClipboardList,
  Activity,
  Video,
  CalendarClock,
} from 'lucide-react';
import type { ScreenRoute, UserProfile } from '../types';

interface StartPageProps {
  user: UserProfile;
  onNavigate: (route: ScreenRoute) => void;
}

export const StartPage: React.FC<StartPageProps> = ({ user, onNavigate }) => {
  return (
    <div className="min-h-full bg-[#F5F7FA] pb-16">
      {/* Blue Hero Header */}
      <div className="bg-[#0066CC] text-white pt-10 pb-6 px-5 rounded-b-[24px] shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-semibold tracking-wider uppercase bg-white/15 px-2.5 py-1 rounded-full">
            SuwaDoc LK • Sri Lanka
          </span>
          <span className="text-xs text-blue-100">SLMC Verified Doctors</span>
        </div>
        <h1 className="text-[22px] font-bold leading-snug mb-5">
          Hi {user.shortName},<br />
          how can we help you?
        </h1>

        {/* Horizontal Quick Action Cards */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
          <button
            onClick={() => onNavigate({ name: 'health-issues-wizard' })}
            className="min-w-[148px] bg-white text-slate-900 rounded-xl p-4 shadow-md text-left flex flex-col items-center text-center hover:bg-blue-50/40 active:scale-[0.98] transition shrink-0"
          >
            <div className="w-10 h-10 rounded-full bg-blue-50 text-[#0066CC] flex items-center justify-center mb-3">
              <Stethoscope className="w-5 h-5" />
            </div>
            <span className="text-[13px] font-semibold leading-tight">
              Clarify health issues
            </span>
          </button>

          <button
            onClick={() =>
              onNavigate({ name: 'service-info', serviceId: 'video-consultation' })
            }
            className="min-w-[148px] bg-white text-slate-900 rounded-xl p-4 shadow-md text-left flex flex-col items-center text-center hover:bg-blue-50/40 active:scale-[0.98] transition shrink-0"
          >
            <div className="w-10 h-10 rounded-full bg-blue-50 text-[#0066CC] flex items-center justify-center mb-3">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <span className="text-[13px] font-semibold leading-tight">
              Request sick leave or prescription
            </span>
          </button>

          <button
            onClick={() => onNavigate({ name: 'finding-clarify' })}
            className="min-w-[148px] bg-white text-slate-900 rounded-xl p-4 shadow-md text-left flex flex-col items-center text-center hover:bg-blue-50/40 active:scale-[0.98] transition shrink-0"
          >
            <div className="w-10 h-10 rounded-full bg-blue-50 text-[#0066CC] flex items-center justify-center mb-3">
              <ClipboardList className="w-5 h-5" />
            </div>
            <span className="text-[13px] font-semibold leading-tight">
              Clarify questions about a finding
            </span>
          </button>
        </div>
      </div>

      {/* Suggested Services */}
      <div className="px-5 mt-6">
        <h2 className="text-[17px] font-bold text-slate-900 mb-3">Suggested Services</h2>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/70 divide-y divide-slate-100 overflow-hidden">
          <button
            onClick={() =>
              onNavigate({ name: 'service-info', serviceId: 'symptom-checker' })
            }
            className="w-full p-4 flex items-center gap-3.5 text-left hover:bg-slate-50 transition"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066CC] flex items-center justify-center shrink-0">
              <Activity className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-semibold text-slate-900">Symptom Checker</p>
              <p className="text-[13px] text-slate-500 leading-snug mt-0.5">
                Enter symptoms and receive an initial medical assessment
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
          </button>

          <button
            onClick={() =>
              onNavigate({ name: 'service-info', serviceId: 'video-consultation' })
            }
            className="w-full p-4 flex items-center gap-3.5 text-left hover:bg-slate-50 transition"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066CC] flex items-center justify-center shrink-0">
              <Video className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-semibold text-slate-900">
                Medical Video Consultation
              </p>
              <p className="text-[13px] text-slate-500 leading-snug mt-0.5">
                Doctor consultation via video call with prescription and sick note at the
                doctor&apos;s discretion
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
          </button>

          <button
            onClick={() =>
              onNavigate({ name: 'service-info', serviceId: 'appointment-service' })
            }
            className="w-full p-4 flex items-center gap-3.5 text-left hover:bg-slate-50 transition"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066CC] flex items-center justify-center shrink-0">
              <CalendarClock className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-semibold text-slate-900">
                Lanka Appointment Service
              </p>
              <p className="text-[13px] text-slate-500 leading-snug mt-0.5">
                Receive support for booking appointments at GPs and specialists across Sri
                Lanka
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
          </button>
        </div>

        {/* Emergency Notice */}
        <div className="mt-4 p-3.5 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-900 text-xs leading-relaxed">
          <strong>Emergency in Sri Lanka?</strong> In acute or life-threatening emergencies,
          please dial <strong>1990 (Suwa Seriya Ambulance)</strong> immediately.
        </div>
      </div>
    </div>
  );
};
