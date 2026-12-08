import React, { useState } from 'react';
import { ArrowLeft, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { SRI_LANKA_HOSPITALS } from '../data/sriLankaData';
import type { ActivityItem, UserProfile } from '../types';

interface AppointmentServiceFlowProps {
  user: UserProfile;
  onBack: () => void;
  onBook: (activity: ActivityItem) => void;
}

export const AppointmentServiceFlow: React.FC<AppointmentServiceFlowProps> = ({
  user,
  onBack,
  onBook,
}) => {
  const [hospital, setHospital] = useState(SRI_LANKA_HOSPITALS[0].name);
  const [specialty, setSpecialty] = useState('General Physician');
  const [preferredDate, setPreferredDate] = useState('2026-12-10');
  const [timeSlot, setTimeSlot] = useState('Morning (8:30 AM – 12:00 PM)');
  const [booked, setBooked] = useState(false);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    const today = new Date().toLocaleDateString('en-GB').replace(/\//g, '.');
    onBook({
      id: `act-${Date.now()}`,
      monthLabel: 'December 2026',
      date: today,
      type: 'Lanka Appointment Service',
      title: `${specialty} — ${hospital}`,
      doctorName: `${hospital} Channeling Desk`,
      doctorSpecialty: specialty,
      patientName: user.fullName,
      statusLabel: 'Appointment confirmed',
      allowSupportAccess: false,
      securedInSuwaSafe: false,
      documents: [
        {
          id: `apt-${Date.now()}`,
          type: 'doctors-letter',
          title: 'Hospital Channeling Confirmation',
          date: today,
          content: `SUWADOC LK — APPOINTMENT CONFIRMATION\nHospital: ${hospital}\nSpecialty: ${specialty}\nDate: ${preferredDate}\nTime: ${timeSlot}\nPatient: ${user.fullName} (NIC: ${user.nic})\nReference: SL-APT-${Math.floor(
            100000 + Math.random() * 900000
          )}`,
        },
      ],
    });
    setBooked(true);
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
          Lanka Appointment Service
        </span>
      </div>

      {booked ? (
        <div className="flex-1 p-6 flex flex-col items-center justify-center text-center">
          <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4" />
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Appointment Confirmed
          </h2>
          <p className="text-sm text-slate-600 max-w-xs mb-6">
            Your channeling request for <strong>{specialty}</strong> at{' '}
            <strong>{hospital}</strong> on <strong>{preferredDate}</strong> has been saved to{' '}
            <strong>Activities</strong>.
          </p>
          <button
            onClick={onBack}
            className="w-full py-3.5 rounded-xl bg-[#0066CC] text-white font-semibold text-sm"
          >
            Back to Services
          </button>
        </div>
      ) : (
        <form onSubmit={handleBook} className="flex-1 p-5 space-y-4 overflow-y-auto">
          <div>
            <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
              <MapPin className="w-4 h-4 text-[#0066CC]" />
              Select Sri Lankan Hospital / Center
            </label>
            <select
              value={hospital}
              onChange={(e) => setHospital(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-3 text-sm bg-white"
            >
              {SRI_LANKA_HOSPITALS.map((h) => (
                <option key={h.name} value={h.name}>
                  {h.name} ({h.city})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Specialty
            </label>
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-3 text-sm bg-white"
            >
              <option>General Physician</option>
              <option>Dermatologist</option>
              <option>Pediatrician</option>
              <option>Cardiologist</option>
              <option>ENT Surgeon</option>
              <option>Orthopedic Surgeon</option>
              <option>Obstetrician &amp; Gynecologist</option>
            </select>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
              <Calendar className="w-4 h-4 text-[#0066CC]" />
              Preferred Date
            </label>
            <input
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Preferred Session
            </label>
            <select
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-3 text-sm bg-white"
            >
              <option>Morning (8:30 AM – 12:00 PM)</option>
              <option>Afternoon (1:30 PM – 4:30 PM)</option>
              <option>Evening Channeling (5:00 PM – 9:00 PM)</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#0066CC] text-white font-semibold text-sm mt-2"
          >
            Confirm Hospital Appointment
          </button>
        </form>
      )}
    </div>
  );
};
