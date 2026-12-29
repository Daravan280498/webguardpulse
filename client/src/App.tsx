import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardLayout } from './layouts/DashboardLayout';
import { DashboardOverview } from './pages/DashboardOverview';
import { WebsiteAuditPage } from './pages/WebsiteAuditPage';
import { SeoAnalysisPage } from './pages/SeoAnalysisPage';
import { PerformancePage } from './pages/PerformancePage';
import { BrokenLinksPage } from './pages/BrokenLinksPage';
import { TechnicalSeoPage } from './pages/TechnicalSeoPage';
import { AccessibilityPage } from './pages/AccessibilityPage';
import { ImageOptimizerPage } from './pages/ImageOptimizerPage';
import { AuditHistoryPage } from './pages/AuditHistoryPage';
import { ReportPage } from './pages/ReportPage';
import { SharedReportPage } from './pages/SharedReportPage';
import { SettingsPage } from './pages/SettingsPage';
import AlertsPage from './pages/AlertsPage';
import CompetitorsPage from './pages/CompetitorsPage';
import ContentExplorerPage from './pages/ContentExplorerPage';
import IntegrationsPage from './pages/IntegrationsPage';

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/shared-report/:shareToken" element={<SharedReportPage />} />


          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardOverview />} />
            <Route path="audit" element={<WebsiteAuditPage />} />
            <Route path="seo" element={<SeoAnalysisPage />} />
            <Route path="performance" element={<PerformancePage />} />
            <Route path="broken-links" element={<BrokenLinksPage />} />
            <Route path="technical-seo" element={<TechnicalSeoPage />} />
            <Route path="accessibility" element={<AccessibilityPage />} />
            <Route path="images" element={<ImageOptimizerPage />} />
            <Route path="history" element={<AuditHistoryPage />} />
            <Route path="reports" element={<ReportPage />} />
            <Route path="alerts" element={<AlertsPage />} />
            <Route path="competitors" element={<CompetitorsPage />} />
            <Route path="content-explorer" element={<ContentExplorerPage />} />
             <Route path="integrations" element={<IntegrationsPage/>} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;