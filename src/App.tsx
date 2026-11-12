import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { PropertiesPage } from './pages/PropertiesPage';
import { PropertyDetailsPage } from './pages/PropertyDetailsPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AgentsPage } from './pages/AgentsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ProjectsDirectoryPage } from './pages/ProjectsDirectoryPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { BookMeetingPage } from './pages/BookMeetingPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AuthModal } from './components/modals/AuthModal';
import { BookingSuccessModal } from './components/modals/BookingSuccessModal';
import { BookCallModal } from './components/modals/BookCallModal';
import { MOCK_PROPERTIES, MOCK_CORPORATE_PROJECTS } from './data/mockData';
import { BookingDetails, ConfirmedReservation, UserProfile } from './types';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>('/');
  const [selectedPropertySlug, setSelectedPropertySlug] = useState<string>('786-sw-123th-ave');
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string>('construction');
  const [meetingDepartment, setMeetingDepartment] = useState<string>('General Business Enquiry');
  const [isBookCallModalOpen, setIsBookCallModalOpen] = useState(false);
  const [bookCallDepartment, setBookCallDepartment] = useState('Real Estate Residencies');

  const handleOpenBookCall = (department?: string) => {
    if (department) {
      setBookCallDepartment(department);
    }
    setIsBookCallModalOpen(true);
  };

  // Active booking for checkout flow
  const defaultProperty = MOCK_PROPERTIES[0];
  const [activeBooking, setActiveBooking] = useState<BookingDetails>({
    propertyId: defaultProperty.id,
    propertyName: defaultProperty.name,
    propertyAddress: defaultProperty.address,
    propertyImage: defaultProperty.images[0],
    unitId: defaultProperty.units[0].id,
    unitName: defaultProperty.units[0].name,
    checkIn: '2025-03-20',
    checkOut: '2025-03-28',
    nights: 8,
    guests: 2,
    nightlyRate: defaultProperty.units[0].pricePerNight,
    subtotal: 630,
    weeklyDiscount: 75.6,
    cleaningFee: defaultProperty.cleaningFee,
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
    // Default demo profile
    return {
      name: 'Hasnain Ali',
      email: 'hasnainaliskardu@gmail.com',
      reservations: [
        {
          bookingId: 'SRC-RES-786402',
          propertyId: defaultProperty.id,
          propertyName: defaultProperty.name,
          propertyAddress: defaultProperty.address,
          propertyImage: defaultProperty.images[0],
          unitId: 'apt-4043',
          unitName: 'Apt 4043',
          checkIn: '2025-03-20',
          checkOut: '2025-03-28',
          nights: 8,
          guests: 2,
          nightlyRate: 75,
          subtotal: 630,
          weeklyDiscount: 75.6,
          cleaningFee: 85,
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

  // Sync route on mount / popstate
  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash.replace('#', '') || '/';
      setCurrentPath(hash);
    };

    if (window.location.hash) {
      setCurrentPath(window.location.hash.replace('#', ''));
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Save user profile changes to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('src_user_profile', JSON.stringify(user));
    } else {
      localStorage.removeItem('src_user_profile');
    }
  }, [user]);

  const navigateTo = (path: string) => {
    setCurrentPath(path);
    window.location.hash = path;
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
    setIsSuccessModalOpen(true);
  };

  // Find currently viewed property
  const currentProperty =
    MOCK_PROPERTIES.find((p) => p.slug === selectedPropertySlug) || MOCK_PROPERTIES[0];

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
        MOCK_CORPORATE_PROJECTS.find((p) => p.slug === projectSlug) ||
        MOCK_CORPORATE_PROJECTS.find((p) => p.slug === selectedProjectSlug) ||
        MOCK_CORPORATE_PROJECTS[0];

      return (
        <ProjectDetailPage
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
      return (
        <PropertyDetailsPage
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
      // Directs gracefully to Book a Meeting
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
