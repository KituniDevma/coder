import { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { StartPage } from './pages/StartPage';
import { HealthIssuesWizard } from './pages/HealthIssuesWizard';
import { FindingClarifyPage } from './pages/FindingClarifyPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceInfoPage } from './pages/ServiceInfoPage';
import { VideoConsultationFlow } from './pages/VideoConsultationFlow';
import { SymptomCheckerFlow } from './pages/SymptomCheckerFlow';
import { LiveChatFlow } from './pages/LiveChatFlow';
import { DermatologyFlow } from './pages/DermatologyFlow';
import { AppointmentServiceFlow } from './pages/AppointmentServiceFlow';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { AccountPage } from './pages/AccountPage';
import { DEFAULT_USER, INITIAL_ACTIVITIES } from './data/sriLankaData';
import type { ActivityItem, ScreenRoute, TabId, UserProfile } from './types';

const STORAGE_ACTIVITIES_KEY = 'suwadoc_lk_activities_v1';
const STORAGE_USER_KEY = 'suwadoc_lk_user_v1';

export function App() {
  const [route, setRoute] = useState<ScreenRoute>({ name: 'tab', tab: 'start' });
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);

  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_USER_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_USER;
    } catch {
      return DEFAULT_USER;
    }
  });

  const [activities, setActivities] = useState<ActivityItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ACTIVITIES_KEY);
      return saved ? JSON.parse(saved) : INITIAL_ACTIVITIES;
    } catch {
      return INITIAL_ACTIVITIES;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_ACTIVITIES_KEY, JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
  }, [user]);

  const addActivity = (item: ActivityItem) => {
    setActivities((prev) => [item, ...prev]);
  };

  const updateActivity = (updated: ActivityItem) => {
    setActivities((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
  };

  const activeTab: TabId = route.name === 'tab' ? route.tab : 'services';
  const showBottomNav = route.name === 'tab' && !selectedActivityId;

  return (
    <Layout
      activeTab={activeTab}
      showBottomNav={showBottomNav}
      showQuickCallFab={route.name === 'tab' && route.tab === 'start'}
      onQuickCall={() => setRoute({ name: 'live-chat' })}
      onSelectTab={(tab) => {
        setSelectedActivityId(null);
        setRoute({ name: 'tab', tab });
      }}
    >
      {route.name === 'tab' && route.tab === 'start' && (
        <StartPage user={user} onNavigate={setRoute} />
      )}

      {route.name === 'tab' && route.tab === 'services' && (
        <ServicesPage onNavigate={setRoute} />
      )}

      {route.name === 'tab' && route.tab === 'activities' && (
        <ActivitiesPage
          activities={activities}
          selectedActivityId={selectedActivityId || undefined}
          onSelectActivity={setSelectedActivityId}
          onUpdateActivity={updateActivity}
          onNavigate={(r) => {
            setSelectedActivityId(null);
            setRoute(r);
          }}
        />
      )}

      {route.name === 'tab' && route.tab === 'account' && (
        <AccountPage user={user} onUpdateUser={setUser} />
      )}

      {route.name === 'health-issues-wizard' && (
        <HealthIssuesWizard
          onBack={() => setRoute({ name: 'tab', tab: 'start' })}
          onNavigate={setRoute}
        />
      )}

      {route.name === 'finding-clarify' && (
        <FindingClarifyPage
          user={user}
          onBack={() => setRoute({ name: 'tab', tab: 'start' })}
          onAddActivity={addActivity}
        />
      )}

      {route.name === 'service-info' && (
        <ServiceInfoPage
          serviceId={route.serviceId}
          onBack={() => setRoute({ name: 'tab', tab: 'services' })}
          onNavigate={setRoute}
        />
      )}

      {route.name === 'video-consultation' && (
        <VideoConsultationFlow
          user={user}
          isPediatric={route.isPediatric}
          preselectedConcern={route.preselectedConcern}
          preselectedDoctorId={route.preselectedDoctorId}
          onClose={() => setRoute({ name: 'tab', tab: 'activities' })}
          onComplete={addActivity}
        />
      )}

      {route.name === 'symptom-checker' && (
        <SymptomCheckerFlow
          user={user}
          onBack={() => setRoute({ name: 'tab', tab: 'services' })}
          onNavigate={setRoute}
          onSaveAssessment={addActivity}
        />
      )}

      {route.name === 'live-chat' && (
        <LiveChatFlow
          onClose={() => setRoute({ name: 'tab', tab: 'services' })}
          onNavigate={setRoute}
        />
      )}

      {route.name === 'dermatology' && (
        <DermatologyFlow
          user={user}
          onBack={() => setRoute({ name: 'tab', tab: 'services' })}
          onSubmit={addActivity}
        />
      )}

      {route.name === 'appointment-service' && (
        <AppointmentServiceFlow
          user={user}
          onBack={() => setRoute({ name: 'tab', tab: 'services' })}
          onBook={addActivity}
        />
      )}
    </Layout>
  );
}

export default App;
