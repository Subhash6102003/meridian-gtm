import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { PricingPage } from './pages/PricingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { HomePage } from './pages/HomePage';
import { AssistantPage } from './pages/AssistantPage';
import { PeoplePage } from './pages/PeoplePage';
import { CompaniesPage } from './pages/CompaniesPage';
import { ListsPage } from './pages/ListsPage';
import { SequencesPage } from './pages/SequencesPage';
import { EnrichPage } from './pages/EnrichPage';
import { DialerPage } from './pages/DialerPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SettingsPage } from './pages/SettingsPage';
import {
  EmailsPage,
  TasksPage,
  MeetingsPage,
  ConversationsPage,
  DealsPage,
  WorkflowsPage,
  WebsiteVisitorsPage,
  FormsPage,
  EmailHealthPage,
  UpgradePage,
} from './pages/WorkspaceModules';

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user } = useStore();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Marketing & Auth Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Protected Post-Login App Workspace */}
          <Route
            path="/app"
            element={
              <RequireAuth>
                <Layout />
              </RequireAuth>
            }
          >
            <Route index element={<Navigate to="/app/home" replace />} />
            <Route path="home" element={<HomePage />} />
            <Route path="assistant" element={<AssistantPage />} />
            <Route path="people" element={<PeoplePage />} />
            <Route path="companies" element={<CompaniesPage />} />
            <Route path="lists" element={<ListsPage />} />
            <Route path="data-enrichment" element={<EnrichPage />} />
            <Route path="sequences" element={<SequencesPage />} />
            <Route path="emails" element={<EmailsPage />} />
            <Route path="calls" element={<DialerPage />} />
            <Route path="tasks" element={<TasksPage />} />
            <Route path="meetings" element={<MeetingsPage />} />
            <Route path="conversations" element={<ConversationsPage />} />
            <Route path="deals" element={<DealsPage />} />
            <Route path="workflows" element={<WorkflowsPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="website-visitors" element={<WebsiteVisitorsPage />} />
            <Route path="forms" element={<FormsPage />} />
            <Route path="upgrade" element={<UpgradePage />} />
            <Route path="onboarding" element={<HomePage />} />
            <Route path="email-health" element={<EmailHealthPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
}
