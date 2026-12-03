import React, { useState } from 'react';
import { X, ArrowRight, CheckCircle2, Lock, Mail } from 'lucide-react';
import { LandingPage } from './components/landing/LandingPage';

type AuthMode = 'login' | 'register';

export default function App() {
  const [authModal, setAuthModal] = useState<{ open: boolean; mode: AuthMode }>({
    open: false,
    mode: 'register',
  });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const openModal = (mode: AuthMode) => {
    setSubmitted(false);
    setEmail('');
    setPassword('');
    setAuthModal({ open: true, mode });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <LandingPage
        onLogin={() => openModal('login')}
        onStartFree={() => openModal('register')}
      />

      {authModal.open && (
        <div
          className="fixed inset-0 z-[110] bg-[#0A1630]/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Colakin DeX Security Access"
          onClick={() => setAuthModal((prev) => ({ ...prev, open: false }))}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden text-[#0F172A]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-gradient-to-r from-[#0A1630] to-[#1E40AF] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/DeX-Security-app-icon.svg"
                  alt="DeX Security"
                  className="w-5 h-5 object-contain"
                />
                <span className="font-extrabold text-sm">
                  {authModal.mode === 'login'
                    ? 'Sign In to Colakin DeX Security'
                    : 'Start Free with Colakin DeX Security'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setAuthModal((prev) => ({ ...prev, open: false }))}
                className="p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="p-7 text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-[#10B981]" />
                </div>
                <h3 className="text-xl font-extrabold">
                  {authModal.mode === 'login' ? 'Workspace Ready' : 'Free Account Provisioned'}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Continue into{' '}
                  <span className="font-bold text-[#2563EB]">dex-security.colakin.com</span> with{' '}
                  <span className="font-semibold text-[#0F172A]">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setAuthModal((prev) => ({ ...prev, open: false }))}
                  className="dex-pill-btn-primary text-white text-xs font-bold px-6 py-2.5 rounded-full cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="p-1 rounded-xl bg-slate-100 grid grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setAuthModal({ open: true, mode: 'login' })}
                    className={`py-2 rounded-lg text-xs font-bold cursor-pointer ${
                      authModal.mode === 'login'
                        ? 'bg-[#2563EB] text-white shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthModal({ open: true, mode: 'register' })}
                    className={`py-2 rounded-lg text-xs font-bold cursor-pointer ${
                      authModal.mode === 'register'
                        ? 'bg-[#2563EB] text-white shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    Start for Free
                  </button>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Work Email</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full dex-pill-btn-primary text-white text-sm font-bold py-2.5 rounded-full inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>
                    {authModal.mode === 'login' ? 'Sign In to Studio' : 'Create Free Workspace'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
