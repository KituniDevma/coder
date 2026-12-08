export type TabId = 'start' | 'services' | 'activities' | 'account';

export type ScreenRoute =
  | { name: 'tab'; tab: TabId }
  | { name: 'health-issues-wizard' }
  | { name: 'finding-clarify' }
  | { name: 'service-info'; serviceId: ServiceId }
  | { name: 'video-consultation'; isPediatric?: boolean; preselectedConcern?: string; preselectedDoctorId?: string }
  | { name: 'symptom-checker' }
  | { name: 'live-chat' }
  | { name: 'dermatology' }
  | { name: 'appointment-service' }
  | { name: 'activity-detail'; activityId: string }
  | { name: 'account-subpage'; subpage: 'profile' | 'faq' | 'feedback' | 'accessibility' | 'consents' | 'settings' | 'legal' | 'privacy' | 'terms' | 'imprint' | 'licenses' };

export type ServiceId =
  | 'symptom-checker'
  | 'video-consultation'
  | 'video-consultation-children'
  | 'live-chat'
  | 'dermatology'
  | 'appointment-service';

export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  slmcNo: string;
  hospital: string;
  city: string;
  languages: string[];
  availableNow: boolean;
  rating: number;
  feeLkr: number;
  initials: string;
}

export interface MedicalDocument {
  id: string;
  type: 'prescription' | 'sick-note' | 'doctors-letter' | 'assessment-report';
  title: string;
  date: string;
  content: string;
}

export interface ActivityItem {
  id: string;
  monthLabel: string;
  date: string;
  type: 'Medical Video Consultation' | 'Symptom Checker Assessment' | 'Online Dermatology' | 'Lanka Appointment Service' | 'Medical Report Review';
  title: string;
  doctorName?: string;
  doctorSpecialty?: string;
  patientName: string;
  statusLabel: string;
  documents: MedicalDocument[];
  allowSupportAccess: boolean;
  securedInSuwaSafe: boolean;
  doctorId?: string;
}

export interface UserProfile {
  fullName: string;
  shortName: string;
  initials: string;
  suwaId: string;
  nic: string;
  phone: string;
  email: string;
  district: string;
  bloodGroup: string;
  allergies: string;
  language: 'English' | 'සිංහල' | 'தமிழ்';
}
