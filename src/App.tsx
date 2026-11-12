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
import { NotFoundPage } from './pages/NotFoundPage';
import { AuthModal } from './components/modals/AuthModal';
import { BookingSuccessModal } from './components/modals/BookingSuccessModal';
import { MOCK_PROPERTIES } from './data/mockData';
import { BookingDetails, ConfirmedReservation, UserProfile } from './types';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>('/');
  const [selectedPropertySlug, setSelectedPropertySlug] = useState<string>('786-sw-123th-ave');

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
      return <AgentsPage onNavigate={navigateTo} />;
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
      />

      {/* Main Page Content */}
      <main className="flex-1 w-full">
        {renderCurrentPage()}
      </main>

      {/* Footer */}
      <Footer onNavigate={navigateTo} />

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
