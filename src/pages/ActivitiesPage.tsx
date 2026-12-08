import React, { useState } from 'react';
import {
  ChevronRight,
  ArrowLeft,
  X,
  FileText,
  ShieldCheck,
  User,
  Stethoscope,
} from 'lucide-react';
import type { ActivityItem, MedicalDocument, ScreenRoute } from '../types';

interface ActivitiesPageProps {
  activities: ActivityItem[];
  selectedActivityId?: string;
  onSelectActivity: (id: string | null) => void;
  onUpdateActivity: (updated: ActivityItem) => void;
  onNavigate: (route: ScreenRoute) => void;
}

export const ActivitiesPage: React.FC<ActivitiesPageProps> = ({
  activities,
  selectedActivityId,
  onSelectActivity,
  onUpdateActivity,
  onNavigate,
}) => {
  const [viewingDoc, setViewingDoc] = useState<MedicalDocument | null>(null);

  const selectedActivity = activities.find((a) => a.id === selectedActivityId);

  if (selectedActivity) {
    return (
      <div className="min-h-full bg-[#F5F7FA] flex flex-col relative">
        <div className="px-4 py-3.5 bg-white border-b border-slate-200 flex items-center justify-between sticky top-0 z-10">
          <button
            onClick={() => onSelectActivity(null)}
            className="p-1.5 -ml-1.5 rounded-full hover:bg-slate-100 text-slate-700"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="text-[15px] font-semibold text-slate-800 truncate px-2">
            {selectedActivity.type}
          </span>
          <button
            onClick={() => onSelectActivity(null)}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 p-5 space-y-5 overflow-y-auto">
          <div>
            <p className="text-xs text-slate-500">{selectedActivity.date}</p>
            <h1 className="text-[22px] font-bold text-slate-900 mt-1">
              {selectedActivity.title}
            </h1>
          </div>

          <div className="space-y-2.5 text-sm text-slate-700">
            {selectedActivity.doctorName && (
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center shrink-0">
                  <Stethoscope className="w-3.5 h-3.5" />
                </div>
                <span>{selectedActivity.doctorName}</span>
              </div>
            )}
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-slate-700 text-white flex items-center justify-center shrink-0">
                <User className="w-3.5 h-3.5" />
              </div>
              <span>{selectedActivity.patientName}</span>
            </div>
          </div>

          {/* Documents List */}
          <div className="space-y-2.5">
            {selectedActivity.documents.map((doc) => (
              <button
                key={doc.id}
                onClick={() => setViewingDoc(doc)}
                className="w-full p-4 rounded-xl bg-white border border-slate-200 flex items-center justify-between hover:border-[#0066CC] transition shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <FileText
                    className={`w-5 h-5 ${
                      doc.type === 'prescription' ? 'text-rose-500' : 'text-[#0066CC]'
                    }`}
                  />
                  <span className="text-[14px] font-medium text-slate-900">
                    {doc.title}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            ))}
          </div>

          {/* Support Access Checkbox */}
          <label className="flex items-center gap-2.5 text-xs text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={selectedActivity.allowSupportAccess}
              onChange={(e) =>
                onUpdateActivity({
                  ...selectedActivity,
                  allowSupportAccess: e.target.checked,
                })
              }
              className="w-4 h-4 accent-[#0066CC]"
            />
            Allow support access to documents
          </label>

          {/* Secure in SuwaSafe (ePA) */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">
                Secure your documents
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Manage your Sri Lanka Electronic Health Record in SuwaSafe (ePA) at a glance.
              </p>
            </div>
            <button
              onClick={() =>
                onUpdateActivity({
                  ...selectedActivity,
                  securedInSuwaSafe: !selectedActivity.securedInSuwaSafe,
                })
              }
              className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition ${
                selectedActivity.securedInSuwaSafe
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#0066CC] text-white hover:bg-[#0055AA]'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              {selectedActivity.securedInSuwaSafe
                ? 'Secured in SuwaSafe (ePA)'
                : 'Secure in SuwaSafe'}
            </button>
          </div>

          {selectedActivity.doctorId && (
            <button
              onClick={() =>
                onNavigate({
                  name: 'video-consultation',
                  preselectedConcern: selectedActivity.title,
                  preselectedDoctorId: selectedActivity.doctorId,
                })
              }
              className="w-full py-3.5 rounded-xl bg-[#0066CC] text-white font-semibold text-sm hover:bg-[#0055AA]"
            >
              Request a follow-up with the same doctor
            </button>
          )}
        </div>

        {/* Document Viewer Modal */}
        {viewingDoc && (
          <div className="absolute inset-0 bg-black/50 z-30 flex items-end sm:items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-sm p-5 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-base">{viewingDoc.title}</h3>
                <button
                  onClick={() => setViewingDoc(null)}
                  className="p-1 rounded-full hover:bg-slate-100"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
              <pre className="whitespace-pre-wrap font-mono text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-slate-800 max-h-72 overflow-y-auto">
                {viewingDoc.content}
              </pre>
              <button
                onClick={() => setViewingDoc(null)}
                className="w-full py-2.5 rounded-xl bg-[#0066CC] text-white text-sm font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Group activities by monthLabel
  const grouped = activities.reduce<Record<string, ActivityItem[]>>((acc, item) => {
    if (!acc[item.monthLabel]) acc[item.monthLabel] = [];
    acc[item.monthLabel].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-full bg-[#F5F7FA] pb-10">
      <div className="bg-white px-5 pt-6 pb-4 border-b border-slate-200/70">
        <h1 className="text-[22px] font-bold text-slate-900">Activities</h1>
      </div>

      <div className="p-4 space-y-5">
        {Object.entries(grouped).map(([month, items]) => (
          <div key={month}>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide px-1 mb-2">
              {month}
            </p>
            <div className="bg-white rounded-2xl border border-slate-200/70 divide-y divide-slate-100 overflow-hidden shadow-xs">
              {items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelectActivity(item.id)}
                  className="w-full p-4 text-left hover:bg-slate-50 transition"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{item.type}</span>
                    <span>{item.date}</span>
                  </div>
                  <p className="text-[15px] font-semibold text-slate-900 mt-1">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#0066CC] font-medium mt-1 flex items-center gap-0.5">
                    {item.statusLabel} <ChevronRight className="w-3.5 h-3.5" />
                  </p>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
