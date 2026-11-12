import React, { useState } from 'react';
import { X, User, Mail, Lock, CheckCircle2, Calendar, MapPin } from 'lucide-react';
import { UserProfile } from '../../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile | null;
  onLogin: (user: UserProfile) => void;
  onLogout: () => void;
  onNavigateToProperty?: (slug: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  user,
  onLogin,
  onLogout,
  onNavigateToProperty,
}) => {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'forgot') {
      setForgotSent(true);
      return;
    }

    const newUser: UserProfile = {
      name: name.trim() || (email.split('@')[0] ? email.split('@')[0].toUpperCase() : 'Guest Member'),
      email: email || 'guest@src-properties.com',
      reservations: user?.reservations || [],
    };

    onLogin(newUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-[24px] max-w-md w-full p-8 relative shadow-2xl overflow-hidden border border-neutral-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-neutral-100 text-[#121212] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {user ? (
          /* Profile & Reservations view */
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-[#CBCEED] flex items-center justify-center text-[#121212] font-bold text-xl">
                {user.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#121212]">{user.name}</h3>
                <p className="text-xs text-[#717171]">{user.email}</p>
              </div>
            </div>

            <div className="border-t border-neutral-100 pt-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#121212] mb-4">
                My Bookings & Reservations ({user.reservations.length})
              </h4>

              {user.reservations.length === 0 ? (
                <div className="bg-neutral-50 rounded-2xl p-6 text-center text-sm text-[#717171] mb-6">
                  <Calendar className="w-8 h-8 mx-auto text-neutral-400 mb-2 stroke-[1.5]" />
                  <p>You have no active reservations yet.</p>
                  <p className="text-xs text-neutral-400 mt-1">
                    Book an apartment or residence to view your itinerary here.
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1 mb-6">
                  {user.reservations.map((res) => (
                    <div
                      key={res.bookingId}
                      className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100 hover:border-[#CBCEED] transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-[#121212]">
                          {res.propertyName} — {res.unitName}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          {res.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-[#717171] mb-2">
                        <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                        <span>{res.propertyAddress}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-[#717171] pt-2 border-t border-neutral-200/60">
                        <span>
                          {res.checkIn} to {res.checkOut} ({res.nights} nights)
                        </span>
                        <span className="font-bold text-[#121212]">${res.total.toFixed(2)}</span>
                      </div>
                      {onNavigateToProperty && (
                        <button
                          onClick={() => {
                            onClose();
                            onNavigateToProperty('786-sw-123th-ave');
                          }}
                          className="mt-2 text-xs font-semibold text-[#121212] underline hover:opacity-80"
                        >
                          View Property Listing
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="w-full py-3 rounded-full border border-neutral-200 text-sm font-semibold text-[#121212] hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          /* Authentication Form */
          <div>
            <div className="mb-6">
              <h3 className="text-2xl font-bold tracking-tight text-[#121212]">
                {mode === 'login'
                  ? 'Welcome to SRC'
                  : mode === 'register'
                  ? 'Create an Account'
                  : 'Reset Password'}
              </h3>
              <p className="text-xs text-[#717171] mt-1">
                {mode === 'login'
                  ? 'Sign in to access reservations, saved properties, and member rates.'
                  : mode === 'register'
                  ? 'Join SRC to reserve luxury mountain residences across Skardu.'
                  : "Enter your registered email address and we'll send reset instructions."}
              </p>
            </div>

            {forgotSent ? (
              <div className="p-6 rounded-2xl bg-emerald-50 text-emerald-800 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-600" />
                <h4 className="text-sm font-bold">Password Reset Link Sent</h4>
                <p className="text-xs text-emerald-700">
                  Please check your inbox at {email}. Follow the instructions to reset your password.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForgotSent(false);
                    setMode('login');
                  }}
                  className="mt-4 px-6 py-2 rounded-full bg-[#121212] text-white text-xs font-semibold"
                >
                  Return to Login
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'register' && (
                  <div>
                    <label className="block text-xs font-semibold text-[#121212] mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        placeholder="Hasnain Ali"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-[#121212] transition-colors"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#121212] mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      required
                      placeholder="client@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-[#121212] transition-colors"
                    />
                  </div>
                </div>

                {mode !== 'forgot' && (
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-semibold text-[#121212]">
                        Password
                      </label>
                      {mode === 'login' && (
                        <button
                          type="button"
                          onClick={() => setMode('forgot')}
                          className="text-xs text-[#717171] hover:text-[#121212] cursor-pointer"
                        >
                          Forgot?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-[#121212] transition-colors"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#121212] text-white text-sm font-semibold hover:bg-black/85 transition-colors cursor-pointer mt-2"
                >
                  {mode === 'login'
                    ? 'Log In'
                    : mode === 'register'
                    ? 'Create Account'
                    : 'Send Reset Link'}
                </button>

                <div className="pt-4 text-center border-t border-neutral-100 text-xs text-[#717171]">
                  {mode === 'login' ? (
                    <p>
                      Don't have an account?{' '}
                      <button
                        type="button"
                        onClick={() => setMode('register')}
                        className="font-bold text-[#121212] underline cursor-pointer"
                      >
                        Create Account
                      </button>
                    </p>
                  ) : (
                    <p>
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => setMode('login')}
                        className="font-bold text-[#121212] underline cursor-pointer"
                      >
                        Log In
                      </button>
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
