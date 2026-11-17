import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { PropertiesPage } from './pages/PropertiesPage';
import { PropertyDetailsPage } from './pages/PropertyDetailsPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ProjectsDirectoryPage } from './pages/ProjectsDirectoryPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { BookMeetingPage } from './pages/BookMeetingPage';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AuthModal } from './components/modals/AuthModal';
import { BookingSuccessModal } from './components/modals/BookingSuccessModal';
import { BookCallModal } from './components/modals/BookCallModal';
import { SiteDataProvider, useSiteData } from './context/SiteDataContext';
import { MOCK_PROPERTIES } from './data/mockData';
import { BookingDetails, ConfirmedReservation, UserProfile } from './types';
import { trackPublicPageView } from './utils/analytics';

function normalizeRoutePath(raw: string): string {
  const withoutQuery = raw.split('?')[0].trim();
  if (!withoutQuery || withoutQuery === '/') return '/';
  const withLeadingSlash = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
  return withLeadingSlash.replace(/\/+$/, '') || '/';
}

function resolvePathFromLocation(): string {
  if (typeof window === 'undefined') return '/';
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    return normalizeRoutePath(hash.slice(1));
  }
  return normalizeRoutePath(window.location.pathname);
}

function AppContent() {
  const { siteData, addBooking } = useSiteData();
  const properties = siteData.properties;
  const projects = siteData.projects;

  const [currentPath, setCurrentPath] = useState<string>(() => resolvePathFromLocation());
  const [selectedPropertySlug, setSelectedPropertySlug] = useState<string>(
    () => properties[0]?.slug || MOCK_PROPERTIES[0].slug
  );
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string>(
    () => projects[0]?.slug || 'construction'
  );
  const [meetingDepartment] = useState<string>('General Business Enquiry');
  const [isBookCallModalOpen, setIsBookCallModalOpen] = useState(false);
  const [bookCallDepartment, setBookCallDepartment] = useState('Real Estate Residencies');

  const handleOpenBookCall = (department?: string) => {
    if (department) {
      setBookCallDepartment(department);
    }
    setIsBookCallModalOpen(true);
  };

  // Active booking for checkout flow
  const fallbackProperty = properties[0] || MOCK_PROPERTIES[0];
  const fallbackUnit = fallbackProperty.units[0] || MOCK_PROPERTIES[0].units[0];
  const [activeBooking, setActiveBooking] = useState<BookingDetails>({
    propertyId: fallbackProperty.id,
    propertyName: fallbackProperty.name,
    propertyAddress: fallbackProperty.address,
    propertyImage: fallbackProperty.images[0] || '',
    unitId: fallbackUnit.id,
    unitName: fallbackUnit.name,
    checkIn: '2025-03-20',
    checkOut: '2025-03-28',
    nights: 8,
    guests: 2,
    nightlyRate: fallbackUnit.pricePerNight,
    subtotal: 630,
    weeklyDiscount: 75.6,
    cleaningFee: fallbackProperty.cleaningFee,
    taxes: 69.3,
    total: 708.7,
    paymentOption: 'full',
  });

  // User Authentication & Reservations (persisted in localStorage)
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('src_user_profile');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return {
      name: 'Hasnain Ali',
      email: 'hasnainaliskardu@gmail.com',
      reservations: [
        {
          bookingId: 'SRC-RES-786402',
          propertyId: fallbackProperty.id,
          propertyName: fallbackProperty.name,
          propertyAddress: fallbackProperty.address,
          propertyImage: fallbackProperty.images[0] || '',
          unitId: fallbackUnit.id,
          unitName: fallbackUnit.name,
          checkIn: '2025-03-20',
          checkOut: '2025-03-28',
          nights: 8,
          guests: 2,
          nightlyRate: fallbackUnit.pricePerNight,
          subtotal: 630,
          weeklyDiscount: 75.6,
          cleaningFee: fallbackProperty.cleaningFee,
          taxes: 69.3,
          total: 708.7,
          paymentOption: 'full',
          status: 'Confirmed',
          createdAt: '2025-02-14',
          guestName: 'Hasnain Ali',
          guestEmail: 'hasnainaliskardu@gmail.com',
          guestPhone: '+92 300 8594123',
        },
      ],
    };
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [confirmedReservation, setConfirmedReservation] = useState<ConfirmedReservation | null>(null);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  // Sync route on popstate & hashchange (supports direct /admin and /#/admin)
  useEffect(() => {
    const syncFromLocation = () => {
      setCurrentPath(resolvePathFromLocation());
    };

    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  // Save user profile changes to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('src_user_profile', JSON.stringify(user));
    } else {
      localStorage.removeItem('src_user_profile');
    }
  }, [user]);

  // Sync dynamic per-route SEO title, meta description, OpenGraph, canonical URL & robots directive
  useEffect(() => {
    const seo = siteData.seo;
    const brandName = siteData.companyInfo.fullName || 'SRS & Co (Pvt) Ltd';
    const isAdminRoute = currentPath === '/admin';
    const cleanDomain = (seo?.domain || 'srspakistan.com')
      .replace(/^https?:\/\//i, '')
      .replace(/\/+$/, '');
    const baseUrl = `https://${cleanDomain}`;
    const canonicalUrl = `${baseUrl}${currentPath === '/' ? '/' : currentPath}`;

    let pageTitle = seo?.siteTitle || `${brandName} — Real Estate & Industrial Group`;
    let pageDescription =
      seo?.metaDescription ||
      `${brandName} delivers real estate, civil construction, pipe manufacturing, agriculture, crusher plants, and BPO solutions across Pakistan.`;
    let pageImage = seo?.ogImage || '/assets/images/hero_modern_architecture_1794461372619.jpg';

    if (isAdminRoute) {
      pageTitle = `Admin CMS — ${brandName}`;
    } else if (currentPath === '/about') {
      pageTitle = `About Us — ${brandName}`;
      pageDescription = `Learn about ${brandName}, our 25+ year corporate heritage, 6 operating industries, and governance across Pakistan.`;
    } else if (currentPath === '/projects') {
      pageTitle = `Corporate Projects — ${brandName}`;
      pageDescription = `Explore ${brandName} construction sites, industrial pipe manufacturing, agriculture farms, crusher plants, and BPO operations.`;
    } else if (currentPath.startsWith('/projects/')) {
      const slug = currentPath.replace('/projects/', '').split('?')[0];
      const matchedProj = projects.find((p) => p.slug === slug);
      if (matchedProj) {
        pageTitle = `${matchedProj.name} — ${brandName}`;
        pageDescription = matchedProj.shortDescription || pageDescription;
        if (matchedProj.image) pageImage = matchedProj.image;
      }
    } else if (currentPath === '/properties') {
      pageTitle = `Luxury Properties in Skardu — ${brandName}`;
      pageDescription = `Browse residential apartments, mountain villas, and luxury off-plan properties in Skardu by ${brandName}.`;
    } else if (currentPath.startsWith('/property/')) {
      const slug = currentPath.replace('/property/', '').split('?')[0];
      const matchedProp = properties.find((p) => p.slug === slug);
      if (matchedProp) {
        pageTitle = `${matchedProp.name} (${matchedProp.city}) — ${brandName}`;
        pageDescription = matchedProp.shortDescription || pageDescription;
        if (matchedProp.images?.[0]) pageImage = matchedProp.images[0];
      }
    } else if (currentPath === '/contact') {
      pageTitle = `Contact Us — ${brandName}`;
      pageDescription = `Contact ${brandName} offices in Islamabad, Rawalpindi, and Skardu for real estate, construction tenders, and procurement.`;
    } else if (currentPath === '/book-meeting') {
      pageTitle = `Book a Corporate Meeting — ${brandName}`;
      pageDescription = `Schedule an executive consultation or site visit with ${brandName} directors.`;
    }

    document.title = pageTitle;

    const setMetaTag = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el && content) el.setAttribute('content', content);
    };

    const resolvedOgImage = pageImage.startsWith('http')
      ? pageImage
      : `${baseUrl}${pageImage.startsWith('/') ? pageImage : `/${pageImage}`}`;

    setMetaTag('meta[name="robots"]', isAdminRoute ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    setMetaTag('meta[name="description"]', pageDescription);
    setMetaTag('meta[property="og:title"]', pageTitle);
    setMetaTag('meta[property="og:description"]', pageDescription);
    setMetaTag('meta[property="og:url"]', canonicalUrl);
    setMetaTag('meta[property="og:image"]', resolvedOgImage);
    setMetaTag('meta[name="twitter:title"]', pageTitle);
    setMetaTag('meta[name="twitter:description"]', pageDescription);
    setMetaTag('meta[name="twitter:image"]', resolvedOgImage);

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    }

    if (!isAdminRoute) {
      trackPublicPageView(currentPath, pageTitle, seo?.gaMeasurementId);
    }
  }, [currentPath, siteData.seo, siteData.companyInfo.fullName, projects, properties]);

  const navigateTo = (path: string) => {
    const normalized = normalizeRoutePath(path);
    setCurrentPath(normalized);
    if (window.location.pathname !== normalized || window.location.hash) {
      window.history.pushState({}, '', normalized);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProperty = (slug: string) => {
    setSelectedPropertySlug(slug);
    navigateTo(`/property/${slug}`);
  };

  const handleSelectProject = (slug: string) => {
    setSelectedProjectSlug(slug);
    navigateTo(`/projects/${slug}`);
  };

  const handleProceedToCheckout = (booking: BookingDetails) => {
    setActiveBooking(booking);
    navigateTo('/checkout');
  };

  const handleConfirmBooking = (confirmed: ConfirmedReservation) => {
    setConfirmedReservation(confirmed);
    if (user) {
      const updatedUser: UserProfile = {
        ...user,
        reservations: [confirmed, ...user.reservations],
      };
      setUser(updatedUser);
    }
    void addBooking({
      id: confirmed.bookingId,
      fullName: confirmed.guestName,
      email: confirmed.guestEmail,
      phone: confirmed.guestPhone,
      department: 'Real Estate Residencies',
      subject: `Property Reservation — ${confirmed.propertyName} (${confirmed.unitName})`,
      preferredDate: confirmed.checkIn,
      preferredTime: `${confirmed.nights} Nights · Total $${confirmed.total.toFixed(2)}`,
      message: `Check-in ${confirmed.checkIn} to ${confirmed.checkOut} · Guests: ${confirmed.guests} · Method: ${confirmed.paymentMethod || 'Card'}`,
      status: 'Confirmed',
      source: 'Book a Meeting',
      channel: 'in_person',
    });
    setIsSuccessModalOpen(true);
  };

  // Dedicated full-screen Admin Dashboard at /admin (and /#/admin)
  if (currentPath === '/admin') {
    return <AdminPage onNavigate={navigateTo} />;
  }

  // Resolve active property by URL slug first, then selected slug, then first property
  const urlPropertySlug = currentPath.startsWith('/property/')
    ? currentPath.replace('/property/', '').split('?')[0]
    : selectedPropertySlug;
  const currentProperty =
    properties.find((p) => p.slug === urlPropertySlug) ||
    properties.find((p) => p.slug === selectedPropertySlug) ||
    properties[0];

  // Route Rendering
  const renderCurrentPage = () => {
    if (currentPath === '/') {
      return (
        <HomePage
          onNavigate={navigateTo}
          onSelectProperty={handleSelectProperty}
          onSelectProject={handleSelectProject}
          onOpenBookCall={handleOpenBookCall}
        />
      );
    }

    if (currentPath === '/projects') {
      return (
        <ProjectsDirectoryPage
          onNavigate={navigateTo}
          onSelectProject={handleSelectProject}
        />
      );
    }

    if (currentPath.startsWith('/projects/')) {
      const projectSlug = currentPath.replace('/projects/', '').split('?')[0];
      const matched =
        projects.find((p) => p.slug === projectSlug) ||
        projects.find((p) => p.slug === selectedProjectSlug) ||
        projects[0];

      if (!matched) {
        return <NotFoundPage onNavigateHome={() => navigateTo('/')} />;
      }

      return (
        <ProjectDetailPage
          key={matched.id}
          project={matched}
          onNavigate={navigateTo}
          onBookMeeting={(dept) => {
            handleOpenBookCall(dept);
          }}
        />
      );
    }

    if (currentPath === '/book-meeting') {
      return (
        <BookMeetingPage
          onNavigate={navigateTo}
          preselectedDepartment={meetingDepartment}
        />
      );
    }

    if (currentPath === '/properties') {
      return (
        <PropertiesPage
          onSelectProperty={handleSelectProperty}
          onNavigate={navigateTo}
        />
      );
    }

    if (currentPath.startsWith('/property/')) {
      if (!currentProperty) {
        return <NotFoundPage onNavigateHome={() => navigateTo('/')} />;
      }
      return (
        <PropertyDetailsPage
          key={currentProperty.id}
          property={currentProperty}
          onNavigate={navigateTo}
          onProceedToCheckout={handleProceedToCheckout}
        />
      );
    }

    if (currentPath === '/checkout') {
      return (
        <CheckoutPage
          booking={activeBooking}
          onNavigate={navigateTo}
          onConfirmBooking={handleConfirmBooking}
        />
      );
    }

    if (currentPath === '/agents') {
      return (
        <BookMeetingPage
          onNavigate={navigateTo}
          preselectedDepartment="Real Estate"
        />
      );
    }

    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigateTo} />;
    }

    if (currentPath === '/contact') {
      return <ContactPage onNavigate={navigateTo} />;
    }

    if (currentPath === '/404') {
      return <NotFoundPage onNavigateHome={() => navigateTo('/')} />;
    }

    return <NotFoundPage onNavigateHome={() => navigateTo('/')} />;
  };

  return (
    <div className="min-h-screen bg-white text-[#121212] flex flex-col font-sans selection:bg-[#CBCEED] selection:text-[#121212]">
      {/* Sticky Top Navigation Bar */}
      <Navbar
        currentPath={currentPath}
        onNavigate={navigateTo}
        user={user}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenBookCall={handleOpenBookCall}
      />

      {/* Main Page Content */}
      <main className="flex-1 w-full">
        {renderCurrentPage()}
      </main>

      {/* Footer */}
      <Footer onNavigate={navigateTo} onOpenBookCall={handleOpenBookCall} />

      {/* Book a Call Interactive Modal (Popup) */}
      <BookCallModal
        isOpen={isBookCallModalOpen}
        onClose={() => setIsBookCallModalOpen(false)}
        initialDepartment={bookCallDepartment}
      />

      {/* Global Auth / Profile Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        user={user}
        onLogin={(newUser) => setUser(newUser)}
        onLogout={() => setUser(null)}
        onNavigateToProperty={handleSelectProperty}
      />

      {/* Booking Confirmation / Receipt Modal */}
      <BookingSuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        reservation={confirmedReservation}
        onNavigateHome={() => navigateTo('/')}
        onViewReservations={() => setIsAuthModalOpen(true)}
      />
    </div>
  );
}

export default function App() {
  return (
    <SiteDataProvider>
      <AppContent />
    </SiteDataProvider>
  );
}
