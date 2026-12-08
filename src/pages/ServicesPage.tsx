import React from 'react';
import {
  ChevronRight,
  Activity,
  Sparkles,
  Video,
  MessageSquareHeart,
  Baby,
  CalendarClock,
} from 'lucide-react';
import type { ScreenRoute, ServiceId } from '../types';

interface ServicesPageProps {
  onNavigate: (route: ScreenRoute) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const services: {
    id: ServiceId;
    title: string;
    subtitle: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'symptom-checker',
      title: 'Symptom Checker',
      subtitle: 'Enter symptoms and receive an initial assessment',
      icon: <Activity className="w-5 h-5" />,
    },
    {
      id: 'dermatology',
      title: 'Online dermatology consultation',
      subtitle: 'Medical advice for skin problems',
      icon: <Sparkles className="w-5 h-5" />,
    },
    {
      id: 'video-consultation',
      title: 'Medical Video Consultation',
      subtitle:
        "Doctor consultation via video call with prescription and sick note at the doctor's discretion",
      icon: <Video className="w-5 h-5" />,
    },
    {
      id: 'live-chat',
      title: 'Medical Live Chat',
      subtitle: 'Medical consultation with doctors in seconds via live chat',
      icon: <MessageSquareHeart className="w-5 h-5" />,
    },
    {
      id: 'video-consultation-children',
      title: 'Medical Video Consultation for children',
      subtitle: 'Quick medical support for complaints and advice on your child',
      icon: <Baby className="w-5 h-5" />,
    },
    {
      id: 'appointment-service',
      title: 'Lanka Appointment Service',
      subtitle:
        'Book in-person appointments at Sri Lankan hospitals & channeling centers',
      icon: <CalendarClock className="w-5 h-5" />,
    },
  ];

  return (
    <div className="min-h-full bg-[#F5F7FA] pb-10">
      <div className="bg-white px-5 pt-6 pb-4 border-b border-slate-200/70">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
          Services
        </p>
        <h1 className="text-[22px] font-bold text-slate-900">Quick help for symptoms</h1>
      </div>

      <div className="p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/70 divide-y divide-slate-100 overflow-hidden">
          {services.map((svc) => (
            <button
              key={svc.id}
              onClick={() => onNavigate({ name: 'service-info', serviceId: svc.id })}
              className="w-full p-4 flex items-center gap-3.5 text-left hover:bg-slate-50 transition"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066CC] flex items-center justify-center shrink-0">
                {svc.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[15px] font-semibold text-slate-900">{svc.title}</p>
                <p className="text-[13px] text-slate-500 leading-snug mt-0.5">
                  {svc.subtitle}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
