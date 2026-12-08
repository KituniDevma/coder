import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { AccordionItem } from '../components/Accordion';
import type { ScreenRoute, ServiceId } from '../types';

interface ServiceInfoPageProps {
  serviceId: ServiceId;
  onBack: () => void;
  onNavigate: (route: ScreenRoute) => void;
}

const SERVICE_CONTENT: Record<
  ServiceId,
  {
    headerLabel: string;
    title: string;
    description: string;
    needForThis?: string[];
    suitableFor: string[];
    considered: string[];
    providerNote: string;
    targetRoute: ScreenRoute;
  }
> = {
  'video-consultation': {
    headerLabel: 'Sick note / Prescription',
    title: 'Medical Video Consultation',
    description:
      "Our SLMC-registered Sri Lankan doctors offer you quick and high-quality treatment via video consultation. This way, you get immediate help without long waiting times at the hospital. At the doctor's discretion, digital sick notes and prescriptions can be issued — also for your children.",
    needForThis: [
      'Your Sri Lankan NIC or SuwaDoc ID.',
      'A stable internet connection (Dialog / Mobitel / SLT Fibre).',
      'A quiet environment for the consultation.',
    ],
    suitableFor: [
      'General medical concerns and advice.',
      'Minor acute complaints (e.g., cold, viral fever, skin rashes).',
      'Follow-up discussions or queries about existing treatments.',
      'Issuing of digital medical certificates (sick notes) or e-prescriptions, if medically justifiable.',
    ],
    considered: [
      'Not all complaints can be treated digitally. In acute emergencies, please dial the Sri Lanka emergency number (1990 Suwa Seriya) directly.',
      'Medical services are provided in compliance with Sri Lanka Personal Data Protection Act (PDPA) and SLMC guidelines.',
    ],
    providerNote: 'Provided by SuwaDoc LK verified SLMC doctors across Sri Lanka.',
    targetRoute: { name: 'video-consultation', isPediatric: false },
  },
  'video-consultation-children': {
    headerLabel: 'Services',
    title: 'Medical Video Consultation for Children',
    description:
      'Connect with an experienced Sri Lankan pediatrician via video call for quick medical support, fever management, rashes, and parenting health advice.',
    needForThis: [
      'Parent/guardian NIC and child details.',
      'A stable internet connection.',
    ],
    suitableFor: [
      'Childhood fever, cough, cold, or mild allergies.',
      'Skin rashes and feeding questions.',
      'Follow-up advice on prescribed pediatric medications.',
    ],
    considered: [
      'For high persistent fever, breathing difficulty, or emergencies, dial 1990 Suwa Seriya or visit Lady Ridgeway / nearest hospital immediately.',
    ],
    providerNote: 'Provided by SLMC-registered Consultant Pediatricians.',
    targetRoute: { name: 'video-consultation', isPediatric: true },
  },
  'symptom-checker': {
    headerLabel: 'Services',
    title: 'Symptom Checker',
    description:
      'With the Symptom Checker, you immediately receive a first medical assessment of your symptoms.',
    suitableFor: [
      'You can check your symptoms or those of other people, such as your child, digitally. The Symptom Checker determines possible causes for your complaints.',
      'The initial assessment includes a recommendation for action and information about possible illnesses.',
      'The result can be accessed via "Activities" and downloaded as a summary.',
    ],
    considered: [
      'Scientifically sound, with assistance from artificial intelligence.',
      'A symptom check is possible if you are 18 years or older (or by a parent/guardian for minors).',
      'Protection of your data: Your entries are encrypted and private.',
    ],
    providerNote: 'AI-assisted clinical triage adapted for Sri Lankan health guidelines.',
    targetRoute: { name: 'symptom-checker' },
  },
  'live-chat': {
    headerLabel: 'Services',
    title: 'Medical Live Chat',
    description:
      'Chat with our Sri Lankan medical team to get immediate help, without long waiting times at the practice.',
    needForThis: ['No special preparation required — just describe your question.'],
    suitableFor: [
      'Diseases and symptoms',
      'Examination and treatment methods',
      'Medications and their effects',
      'Prevention and early detection (e.g., Dengue prevention, nutrition)',
    ],
    considered: [
      'No issuing of prescriptions or sick notes possible in Live Chat. For that, the Medical Video Consultation can be used.',
      'You chat with qualified SLMC doctors.',
    ],
    providerNote: '24/7 Medical Live Chat by SuwaDoc LK.',
    targetRoute: { name: 'live-chat' },
  },
  dermatology: {
    headerLabel: 'Services',
    title: 'Online Dermatology Consultation',
    description:
      'Upload clear photos of your skin concern and receive a specialist assessment and treatment plan from a Sri Lankan Consultant Dermatologist.',
    needForThis: ['1–3 clear, well-lit photos of the affected skin area.'],
    suitableFor: [
      'Acne, eczema, fungal infections, and allergic rashes.',
      'Insect bites and tropical skin irritations.',
    ],
    considered: [
      'Response typically within a few hours. Severe allergic swelling requires emergency care (dial 1990).',
    ],
    providerNote: 'Reviewed by SLMC Consultant Dermatologists.',
    targetRoute: { name: 'dermatology' },
  },
  'appointment-service': {
    headerLabel: 'Services',
    title: 'Lanka Appointment Service',
    description:
      'The Lanka Appointment Service helps you find and book a doctor’s appointment at leading Sri Lankan hospitals and channeling centers in Colombo, Kandy, Galle, and Jaffna.',
    needForThis: ['Your preferred city/hospital and specialty.'],
    suitableFor: [
      'In-person General Practitioner and Specialist consultations.',
      'Channeling at Asiri, Lanka Hospitals, Nawaloka, Durdans, Ninewells, and regional hospitals.',
    ],
    considered: [
      'Appointments are confirmed directly with the hospital channeling desk.',
    ],
    providerNote: 'Integrated with Sri Lanka hospital channeling networks.',
    targetRoute: { name: 'appointment-service' },
  },
};

export const ServiceInfoPage: React.FC<ServiceInfoPageProps> = ({
  serviceId,
  onBack,
  onNavigate,
}) => {
  const data = SERVICE_CONTENT[serviceId];

  return (
    <div className="min-h-full bg-white flex flex-col">
      <div className="px-4 py-3.5 border-b border-slate-100 flex items-center gap-3 sticky top-0 bg-white z-10">
        <button
          onClick={onBack}
          className="p-1.5 -ml-1.5 rounded-full hover:bg-slate-100 text-slate-700"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-[15px] font-semibold text-slate-800">{data.headerLabel}</span>
      </div>

      <div className="flex-1 p-5 overflow-y-auto">
        <h1 className="text-[24px] font-bold text-slate-900 leading-tight mb-3">
          {data.title}
        </h1>
        <p className="text-[14px] text-slate-600 leading-relaxed mb-6">
          {data.description}
        </p>

        <div className="border-t border-slate-200">
          {data.needForThis && (
            <AccordionItem title="What do I need for this?">
              <ul className="list-disc pl-5 space-y-1.5">
                {data.needForThis.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </AccordionItem>
          )}

          <AccordionItem title="What is the service suitable for?" defaultOpen>
            <ul className="list-disc pl-5 space-y-1.5">
              {data.suitableFor.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </AccordionItem>

          <AccordionItem title="What needs to be considered?">
            <ul className="list-disc pl-5 space-y-1.5">
              {data.considered.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </AccordionItem>
        </div>

        <p className="text-xs text-slate-400 mt-6">{data.providerNote}</p>
      </div>

      <div className="p-5 border-t border-slate-100 bg-white">
        <button
          onClick={() => onNavigate(data.targetRoute)}
          className="w-full py-3.5 rounded-xl bg-[#0066CC] text-white font-semibold text-[15px] hover:bg-[#0055AA] active:scale-[0.99] transition"
        >
          Start now
        </button>
      </div>
    </div>
  );
};
