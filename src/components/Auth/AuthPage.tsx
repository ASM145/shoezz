// src/components/Auth/AuthPage.tsx
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import ReCAPTCHA from 'react-google-recaptcha';
import { authApi } from '../../api/api';
import { IconType } from 'react-icons';

interface AuthFormData {
  name?: string;
  email: string; 
  password: string;
}

const AuthPage: React.FC = () => {
  const navigate = useNavigate();
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const [failedAttempts, setFailedAttempts] = useState(0);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [oneTimeAttemptUsed, setOneTimeAttemptUsed] = useState(false);
  const [captchaTimeout, setCaptchaTimeout] = useState(false);

  const [showCaptchaModal, setShowCaptchaModal] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  const { register, handleSubmit, watch, formState: { errors }, reset } = useForm<AuthFormData>();
  const emailValue = watch('email');
  const passwordValue = watch('password');
  const nameValue = watch('name');

  const isFormDisabled = oneTimeAttemptUsed || (failedAttempts >= 5 && !captchaVerified);

  useEffect(() => {
    const handleRejection = (event: PromiseRejectionEvent) => {
      if (event.reason && String(event.reason).includes('Timeout')) {
        console.warn('CAPTCHA Timeout caught:', event.reason);
        event.preventDefault();
      }
    };
    window.addEventListener('unhandledrejection', handleRejection);
    return () => window.removeEventListener('unhandledrejection', handleRejection);
  }, []);

  useEffect(() => {
    if (!emailValue && !passwordValue && !nameValue && message?.type === 'error') {
      setMessage(null);
    }
  }, [emailValue, passwordValue, nameValue, message]);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  useEffect(() => {
    if (failedAttempts >= 5 && !captchaVerified && !oneTimeAttemptUsed) {
      setShowCaptchaModal(true);
    }
  }, [failedAttempts, captchaVerified, oneTimeAttemptUsed]);

  const onSubmit = async (data: AuthFormData) => {
    if (oneTimeAttemptUsed) {
      setMessage({ type: 'error', text: 'You have already used your only login attempt. Fields are readonly.' });
      return;
    }

    if (failedAttempts >= 5 && !captchaVerified) {
      setMessage(captchaTimeout
        ? { type: 'error', text: 'CAPTCHA timed out. You have one chance to log in.' }
        : { type: 'error', text: 'Please complete the CAPTCHA to proceed.' }
      );
      setShowCaptchaModal(true);
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const url = isRegistering ? 'api/auth/register' : 'api/auth/login';
      const res = await fetch(`http://localhost:3001/${url}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error('Authentication failed');

      setMessage({ type: 'success', text: `${isRegistering ? 'Registration' : 'Login'} successful!` });
      reset();
      setFailedAttempts(0);
      setCaptchaToken(null);
      setCaptchaVerified(false);
      setOneTimeAttemptUsed(false);
      setCaptchaTimeout(false);

      if (!isRegistering) navigate('/home');
      else setIsRegistering(false);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Authentication failed' });
      if (failedAttempts >= 5 && captchaVerified) setOneTimeAttemptUsed(true);
      setFailedAttempts(prev => prev + 1);
      setCaptchaToken(null);
      setCaptchaVerified(false);
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthLogin = (provider: 'google' | 'github' | 'linkedin') => {
    const BASE_URL = 'http://localhost:3001';
    const redirectPath = '/home';
    window.location.href = `${BASE_URL}/api/auth/oauth/${provider}?redirect=${encodeURIComponent(redirectPath)}`;
  };

  const renderIcon = (Icon: IconType, size = 20) => React.createElement(Icon as any, { size, style: { marginRight: 8 } });

  return (
    <>
      <div className={`auth-container ${showCaptchaModal ? 'blurred' : ''}`}>
        {message && <div className={`global-message ${message.type}`}>{message.text}</div>}

        <div className="auth-image" />
        <div className="auth-form">
          <div className="auth-form-container">
            <h2>{isRegistering ? 'Register' : 'Login'}</h2>

            <form onSubmit={handleSubmit(onSubmit)}>
              {isRegistering && (
                <div>
                  <label>Name</label>
                  <input
                    type="text"
                    {...register('name', {
                      required: 'Name is required',
                      minLength: { value: 2, message: 'Name must be at least 2 characters' },
                      maxLength: { value: 50, message: 'Name cannot exceed 50 characters' },
                    })}
                    className={errors.name ? 'input-error' : ''}
                    disabled={isFormDisabled}
                  />
                  {errors.name && <span className="field-error">{errors.name.message}</span>}
                </div>
              )}

              <div>
                <label>Email</label>
                <input
                  type="email"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' },
                  })}
                  className={errors.email ? 'input-error' : ''}
                  disabled={isFormDisabled}
                />
                {errors.email && <span className="field-error">{errors.email.message}</span>}
              </div>

           <div>
                <label>Password</label>
                <input
                  type="password"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: { value: 6, message: 'Password must be at least 6 characters' },
                    maxLength: { value: 100, message: 'Password cannot exceed 100 characters' },
                  })}
                  className={errors.password ? 'input-error' : ''}
                  disabled={isFormDisabled}
                />
                {/* Render password errors */}
                {errors.password && (
                  <span className="field-error">{errors.password.message}</span>
                )}
                {!isRegistering && (
                  <p className="forgot-password">
                    <span
                      className="forgot-link"
                      onClick={() => setShowForgotModal(true)}
                    >
                      Forgot Password?
                    </span>
                  </p>
                )}
              </div>


              <div className="captcha-submit-group">
                <button type="submit" disabled={loading || isFormDisabled}>
                  {loading ? (isRegistering ? 'Registering...' : 'Logging in...') : (isRegistering ? 'Register' : 'Login')}
                </button>
              </div>
            </form>

            <div className="switch-form-container">
              {!isRegistering ? (
                <p className="switch-form">
                  Don't have an account?{' '}
                  <span
                    className="switch-link"
                    onClick={() => {
                      setIsRegistering(true); reset(); setMessage(null);
                      setFailedAttempts(0); setCaptchaToken(null); setCaptchaVerified(false);
                      setOneTimeAttemptUsed(false); setCaptchaTimeout(false);
                    }}
                  >
                    Create an account
                  </span>
                </p>
              ) : (
                <p className="switch-form">
                  Already have an account?{' '}
                  <span
                    className="switch-link"
                    onClick={() => {
                      setIsRegistering(false); reset(); setMessage(null);
                      setFailedAttempts(0); setCaptchaToken(null); setCaptchaVerified(false);
                      setOneTimeAttemptUsed(false); setCaptchaTimeout(false);
                    }}
                  >
                    Back to login
                  </span>
                </p>
              )}
            </div>

            {!isRegistering && (
              <div className="oauth-section">
                <div className="divider"><span>OR</span></div>
                <button className="oauth-btn google" onClick={() => handleOAuthLogin('google')}>{renderIcon(FcGoogle)} Continue with Google</button>
                <button className="oauth-btn github" onClick={() => handleOAuthLogin('github')}>{renderIcon(FaGithub)} Continue with GitHub</button>
                <button className="oauth-btn linkedin" onClick={() => handleOAuthLogin('linkedin')}>{renderIcon(FaLinkedin)} Continue with LinkedIn</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="modal-backdrop" onClick={() => setShowForgotModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>Reset Password</h3>
            <p>Enter your email to receive a reset link:</p>
            <input
              type="email"
              placeholder="Email"
              value={forgotEmail}
              onChange={e => setForgotEmail(e.target.value)}
            />
            <div className="modal-buttons">
              <button
                onClick={async () => {
                  if (!forgotEmail) {
                    setMessage({ type: 'error', text: 'Please enter your email' });
                    return;
                  }
                  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                  if (!emailPattern.test(forgotEmail)) {
                    setMessage({ type: 'error', text: 'Please enter a valid email address' });
                    return;
                  }

                  try {
                    setLoading(true);
                    setMessage(null);
                    await authApi.forgotPassword({ email: forgotEmail });
                    setMessage({ type: 'success', text: 'Password reset link sent! Check your email.' });
                    setShowForgotModal(false);
                    setForgotEmail('');
                  } catch (err: any) {
                    setMessage({ type: 'error', text: err.message || 'Failed to send reset email' });
                  } finally {
                    setLoading(false);
                  }
                }}
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Link'}
              </button>
              <button onClick={() => setShowForgotModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* CAPTCHA Modal */}
      {showCaptchaModal && !oneTimeAttemptUsed && (
        <div className="captcha-modal-backdrop">
          <div className="captcha-modal">
            <h3>Please verify you are human</h3>
            <ReCAPTCHA
              sitekey="6Let7D0sAAAAADBlkYn9pESdCm_y8yp-tfW8L5hP"
              onChange={(token) => {
                setCaptchaToken(token);
                setCaptchaVerified(true);
                setShowCaptchaModal(false);
                setCaptchaTimeout(false);
              }}
              onExpired={() => {
                setCaptchaToken(null);
                setCaptchaVerified(false);
                setCaptchaTimeout(true);
                setMessage({ type: 'error', text: 'CAPTCHA timed out. You have one chance to log in.' });
              }}
              onErrored={() => {
                setCaptchaToken(null);
                setCaptchaVerified(false);
                setCaptchaTimeout(true);
                setMessage({ type: 'error', text: 'CAPTCHA error occurred. You have one chance to log in.' });
              }}
            />
            {captchaTimeout && <p className="field-error">CAPTCHA timed out or failed. Please try your one login attempt.</p>}
          </div>
        </div>
      )}
    </>
  );
};

export default AuthPage;
