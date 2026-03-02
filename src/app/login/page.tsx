'use client'

import { login, signup } from './actions'
import { useSearchParams } from 'next/navigation'
import { useState, Suspense } from 'react'

function LoginForm() {
    const searchParams = useSearchParams()
    const error = searchParams.get('error')
    const message = searchParams.get('message')
    const [isSignUp, setIsSignUp] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (formData: FormData) => {
        setLoading(true)
        try {
            if (isSignUp) {
                await signup(formData)
            } else {
                await login(formData)
            }
        } catch {
            // Redirect happens in the action
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="login-container">
            {/* Animated background orbs */}
            <div className="login-bg-orb login-bg-orb-1" />
            <div className="login-bg-orb login-bg-orb-2" />
            <div className="login-bg-orb login-bg-orb-3" />

            <div className="login-card">
                {/* Logo / Branding */}
                <div className="login-header">
                    <div className="login-logo">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                            <rect width="48" height="48" rx="12" fill="url(#logo-gradient)" />
                            <path d="M14 24L20 30L34 16" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            <defs>
                                <linearGradient id="logo-gradient" x1="0" y1="0" x2="48" y2="48">
                                    <stop stopColor="#6366f1" />
                                    <stop offset="1" stopColor="#8b5cf6" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                    <h1 className="login-title">Linxea Dashboard</h1>
                    <p className="login-subtitle">
                        {isSignUp ? 'Créez votre compte' : 'Connectez-vous à votre espace'}
                    </p>
                </div>

                {/* Error / Success messages */}
                {error && (
                    <div className="login-alert login-alert-error">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm-.75 4.25a.75.75 0 011.5 0v3a.75.75 0 01-1.5 0v-3zM8 11a.75.75 0 100 1.5A.75.75 0 008 11z" />
                        </svg>
                        <span>{error}</span>
                    </div>
                )}
                {message && (
                    <div className="login-alert login-alert-success">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm3.22 5.47a.75.75 0 00-1.06-1.06L7 8.56 5.84 7.41a.75.75 0 00-1.06 1.06l1.75 1.75a.75.75 0 001.06 0l3.63-3.63z" />
                        </svg>
                        <span>{message}</span>
                    </div>
                )}

                {/* Form */}
                <form action={handleSubmit} className="login-form">
                    <div className="login-field">
                        <label htmlFor="email" className="login-label">Email</label>
                        <div className="login-input-wrapper">
                            <svg className="login-input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="2" y="4" width="20" height="16" rx="2" />
                                <path d="M22 7l-10 6L2 7" />
                            </svg>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="votre@email.com"
                                required
                                className="login-input"
                                autoComplete="email"
                            />
                        </div>
                    </div>

                    <div className="login-field">
                        <label htmlFor="password" className="login-label">Mot de passe</label>
                        <div className="login-input-wrapper">
                            <svg className="login-input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                <path d="M7 11V7a5 5 0 0110 0v4" />
                            </svg>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="••••••••"
                                required
                                minLength={6}
                                className="login-input"
                                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? (
                            <div className="login-spinner" />
                        ) : (
                            isSignUp ? 'Créer mon compte' : 'Se connecter'
                        )}
                    </button>
                </form>

                {/* Toggle */}
                <div className="login-toggle">
                    <span className="login-toggle-text">
                        {isSignUp ? 'Déjà un compte ?' : 'Pas encore de compte ?'}
                    </span>
                    <button
                        type="button"
                        className="login-toggle-button"
                        onClick={() => setIsSignUp(!isSignUp)}
                    >
                        {isSignUp ? 'Se connecter' : 'Créer un compte'}
                    </button>
                </div>
            </div>

            <style jsx>{`
        .login-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #000;
          position: relative;
          overflow: hidden;
          padding: 20px;
        }

        .login-bg-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.3;
          animation: float 20s ease-in-out infinite;
        }

        .login-bg-orb-1 {
          width: 600px;
          height: 600px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          top: -200px;
          right: -200px;
          animation-delay: 0s;
        }

        .login-bg-orb-2 {
          width: 500px;
          height: 500px;
          background: linear-gradient(135deg, #3b82f6, #06b6d4);
          bottom: -200px;
          left: -200px;
          animation-delay: -7s;
        }

        .login-bg-orb-3 {
          width: 400px;
          height: 400px;
          background: linear-gradient(135deg, #8b5cf6, #ec4899);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation-delay: -14s;
          opacity: 0.15;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(30px, -30px) scale(1.05); }
          50% { transform: translate(-20px, 20px) scale(0.95); }
          75% { transform: translate(20px, 10px) scale(1.02); }
        }

        .login-card {
          position: relative;
          width: 100%;
          max-width: 420px;
          padding: 40px;
          border-radius: 24px;
          background: rgba(10, 10, 10, 0.8);
          backdrop-filter: blur(40px);
          -webkit-backdrop-filter: blur(40px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow:
            0 0 0 1px rgba(255, 255, 255, 0.03),
            0 20px 60px rgba(0, 0, 0, 0.5),
            0 0 120px rgba(99, 102, 241, 0.05);
          animation: cardAppear 0.6s ease-out;
        }

        @keyframes cardAppear {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .login-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .login-logo {
          display: flex;
          justify-content: center;
          margin-bottom: 20px;
        }

        .login-title {
          font-size: 28px;
          font-weight: 700;
          color: #fff;
          margin: 0 0 8px 0;
          letter-spacing: -0.02em;
        }

        .login-subtitle {
          font-size: 14px;
          color: #9ca3af;
          margin: 0;
        }

        .login-alert {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 16px;
          border-radius: 12px;
          font-size: 13px;
          margin-bottom: 20px;
          animation: alertSlide 0.3s ease-out;
        }

        @keyframes alertSlide {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .login-alert-error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #fca5a5;
        }

        .login-alert-success {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          color: #6ee7b7;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .login-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .login-label {
          font-size: 13px;
          font-weight: 500;
          color: #d1d5db;
          padding-left: 2px;
        }

        .login-input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .login-input-icon {
          position: absolute;
          left: 14px;
          color: #6b7280;
          pointer-events: none;
          transition: color 0.2s;
        }

        .login-input {
          width: 100%;
          padding: 14px 14px 14px 44px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.04);
          color: #fff;
          font-size: 15px;
          outline: none;
          transition: all 0.2s ease;
        }

        .login-input::placeholder {
          color: #4b5563;
        }

        .login-input:focus {
          border-color: rgba(99, 102, 241, 0.5);
          background: rgba(255, 255, 255, 0.06);
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .login-input:focus + .login-input-icon,
        .login-input-wrapper:focus-within .login-input-icon {
          color: #6366f1;
        }

        .login-button {
          width: 100%;
          padding: 14px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: #fff;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 4px;
          min-height: 50px;
        }

        .login-button:hover:not(:disabled) {
          background: linear-gradient(135deg, #4f46e5, #7c3aed);
          transform: translateY(-1px);
          box-shadow: 0 8px 25px rgba(99, 102, 241, 0.25);
        }

        .login-button:active:not(:disabled) {
          transform: translateY(0);
        }

        .login-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .login-spinner {
          width: 22px;
          height: 22px;
          border: 2.5px solid rgba(255, 255, 255, 0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .login-toggle {
          text-align: center;
          margin-top: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        .login-toggle-text {
          font-size: 13px;
          color: #6b7280;
        }

        .login-toggle-button {
          background: none;
          border: none;
          color: #6366f1;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          padding: 0;
          transition: color 0.2s;
        }

        .login-toggle-button:hover {
          color: #818cf8;
        }
      `}</style>
        </div>
    )
}

export default function LoginPage() {
    return (
        <Suspense fallback={
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
                <div style={{ width: 22, height: 22, border: '2.5px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }} />
            </div>
        }>
            <LoginForm />
        </Suspense>
    )
}
