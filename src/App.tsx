/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { Phone, Calendar } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AppointmentSubmission } from './components/AppointmentForm';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import {
  AboutPage,
  HealthPackagesPage,
  DepartmentsPage,
  DoctorsPage,
  InsightsListPage,
  InsightArticlePage,
  ContactPage,
  ConfirmationPage,
  LegalPage,
  NotFoundPage,
} from './pages/InnerPages';
import {
  CENTRE_INFO,
  DIAGNOSTIC_SERVICES,
  HEALTH_INSIGHTS,
} from './data/diagnosticsData';

function parseHashRoute(): { path: string; anchor?: string } {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') return { path: '/' };
  const [pathPart, anchorPart] = raw.split('#');
  const normalizedPath = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  return { path: normalizedPath || '/', anchor: anchorPart };
}

export default function App() {
  const [routeState, setRouteState] = useState<{ path: string; anchor?: string }>(() =>
    parseHashRoute()
  );
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [lastSubmission, setLastSubmission] = useState<AppointmentSubmission | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setRouteState(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((target: string, serviceToSelect?: string) => {
    if (serviceToSelect) {
      setPreselectedService(serviceToSelect);
    }

    const [pathPart, anchorPart] = target.split('#');
    const cleanPath = pathPart || '/';
    const hashValue = anchorPart ? `${cleanPath}#${anchorPart}` : cleanPath;

    window.location.hash = hashValue;
    setRouteState({ path: cleanPath, anchor: anchorPart });

    if (anchorPart) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(anchorPart);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleAppointmentSubmit = useCallback(
    (submission: AppointmentSubmission) => {
      setLastSubmission(submission);
      navigate('/confirmation');
    },
    [navigate]
  );

  // Update page title per route
  useEffect(() => {
    const path = routeState.path;
    const matchedService = DIAGNOSTIC_SERVICES.find((s) => s.route === path);
    if (matchedService) {
      document.title = `${matchedService.shortTitle} — ${CENTRE_INFO.brandName}`;
    } else if (path === '/about') {
      document.title = `About Us — ${CENTRE_INFO.brandName}`;
    } else if (path === '/health-packages') {
      document.title = `Preventive Health Packages (₹) — ${CENTRE_INFO.brandName}`;
    } else if (path === '/departments') {
      document.title = `Clinical Departments — ${CENTRE_INFO.brandName}`;
    } else if (path === '/doctors') {
      document.title = `Doctor Consultation — ${CENTRE_INFO.brandName}`;
    } else if (path === '/insights') {
      document.title = `Health Insights — ${CENTRE_INFO.brandName}`;
    } else if (path.startsWith('/insights/')) {
      const slug = path.replace('/insights/', '');
      const article = HEALTH_INSIGHTS.find((a) => a.slug === slug);
      document.title = article
        ? `${article.title} — ${CENTRE_INFO.brandName}`
        : `Health Insights — ${CENTRE_INFO.brandName}`;
    } else if (path === '/contact') {
      document.title = `Contact & Appointments — ${CENTRE_INFO.brandName}`;
    } else if (path === '/confirmation') {
      document.title = `Appointment Confirmed — ${CENTRE_INFO.brandName}`;
    } else if (path === '/privacy') {
      document.title = `Privacy Policy — ${CENTRE_INFO.brandName}`;
    } else if (path === '/terms') {
      document.title = `Terms & Conditions — ${CENTRE_INFO.brandName}`;
    } else {
      document.title = `${CENTRE_INFO.brandName} — Modern Clinical Diagnostics & Preventive Healthcare`;
    }
  }, [routeState.path]);

  const renderPage = () => {
    const path = routeState.path;

    if (path === '/' || path === '') {
      return (
        <HomePage
          onNavigate={navigate}
          onAppointmentSubmit={handleAppointmentSubmit}
          defaultService={preselectedService}
        />
      );
    }

    // Core 5 Diagnostic Service Pages
    const serviceMatch = DIAGNOSTIC_SERVICES.find(
      (s) => s.route === path && s.availableTests.length > 0
    );
    if (serviceMatch) {
      return <ServiceDetailPage service={serviceMatch} onNavigate={navigate} />;
    }

    if (path === '/about') return <AboutPage onNavigate={navigate} />;
    if (path === '/health-packages') return <HealthPackagesPage onNavigate={navigate} />;
    if (path === '/departments') return <DepartmentsPage onNavigate={navigate} />;
    if (path === '/doctors') return <DoctorsPage onNavigate={navigate} />;
    if (path === '/insights') return <InsightsListPage onNavigate={navigate} />;

    if (path.startsWith('/insights/')) {
      const slug = path.replace('/insights/', '');
      const article = HEALTH_INSIGHTS.find((a) => a.slug === slug);
      if (article) {
        return <InsightArticlePage article={article} onNavigate={navigate} />;
      }
      return <NotFoundPage onNavigate={navigate} />;
    }

    if (path === '/contact') {
      return (
        <ContactPage
          defaultService={preselectedService}
          onAppointmentSubmit={handleAppointmentSubmit}
        />
      );
    }

    if (path === '/confirmation') {
      return <ConfirmationPage submission={lastSubmission} onNavigate={navigate} />;
    }

    if (path === '/privacy') return <LegalPage type="privacy" onNavigate={navigate} />;
    if (path === '/terms') return <LegalPage type="terms" onNavigate={navigate} />;

    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F5] text-[#1D191A] pb-14 sm:pb-0">
      <Header currentRoute={routeState.path} onNavigate={navigate} />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} />

      {/* Compact Mobile Sticky Call & Book Bar (Strictly <= 52px height) */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#1D191A]/10 px-3 py-2 grid grid-cols-2 gap-2">
        <a
          href={CENTRE_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-[#1D191A]/15 text-xs font-semibold text-[#1D191A] whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[#BC102A]" aria-hidden="true" />
          <span>Call Centre</span>
        </a>
        <button
          type="button"
          onClick={() => navigate('/contact#appointment-form')}
          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#BC102A] text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Book Visit</span>
        </button>
      </div>
    </div>
  );
}
