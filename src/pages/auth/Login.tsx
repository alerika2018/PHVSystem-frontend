import React, { useState, useEffect } from 'react';
import { Palette, Lock, User, Sparkles, ArrowRight, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { useAuth } from '../../context/AuthContext';
import styles from './Login.module.scss';
import { useNavigate } from 'react-router-dom';

export const Login: React.FC = () => {
  const { login, isLoading, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState<string | null>(null);

  // If already logged in, redirect to home
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Password Recovery Modal State
  const [isRecoveryOpen, setIsRecoveryOpen] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [recoverySuccess, setRecoverySuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!username.trim()) {
      setError('Please enter your staff username.');
      return;
    }
    const success = await login(username, password);
    if (success) {
      navigate('/', { replace: true });
    } else {
      setError('Invalid username or password. Please verify credentials.');
    }
  };

  const handlePasswordRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryEmail) return;
    setRecoverySuccess(true);
    setTimeout(() => {
      setRecoverySuccess(false);
      setIsRecoveryOpen(false);
      setRecoveryEmail('');
    }, 2500);
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginCard}>
        {/* Brand Header */}
        <div className={styles.brandHeader}>
          <div className={styles.logoBadge}>
            <Palette size={28} />
          </div>
          <div className={styles.brandSub}>STUDIO MANAGEMENT</div>
          <div className={styles.brandTitle}>Paint & Sip</div>
          <div className={styles.brandTag}>PHV Operations Suite</div>
        </div>

        {error && (
          <div className={styles.errorAlert}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {/* Demo Credentials Helper Pill */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.65rem 0.85rem',
          backgroundColor: '#F6EBF1',
          border: '1px solid #E8BFD6',
          borderRadius: '8px',
          fontSize: '0.785rem',
          color: '#7C2855',
          marginBottom: '1.25rem'
        }}>
          <Info size={16} style={{ flexShrink: 0 }} />
          <span>Demo access ready: Username <strong>admin</strong>, Password <strong>password123</strong></span>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label>Username / Staff ID</label>
            <div className={styles.inputWrapper}>
              <User size={16} className={styles.inputIcon} />
              <input
                type="text"
                required
                placeholder="Enter username (e.g. admin)"
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <div className={styles.labelRow}>
              <label>Password</label>
              <button
                type="button"
                className={styles.forgotBtn}
                onClick={() => setIsRecoveryOpen(true)}
              >
                Forgot Password?
              </button>
            </div>
            <div className={styles.inputWrapper}>
              <Lock size={16} className={styles.inputIcon} />
              <input
                type="password"
                required
                placeholder="Enter password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className={styles.submitBtn}
            isLoading={isLoading}
            icon={<ArrowRight size={18} />}
          >
            Sign In to System
          </Button>
        </form>

        <div className={styles.footerNote}>
          <Sparkles size={14} className={styles.sparkle} />
          <span>Authorized Paint & Sip studio staff access only.</span>
        </div>
      </div>

      {/* Password Recovery Modal */}
      <Modal
        isOpen={isRecoveryOpen}
        onClose={() => setIsRecoveryOpen(false)}
        title="Account Password Recovery"
        maxWidth="sm"
      >
        {recoverySuccess ? (
          <div className={styles.recoverySuccess}>
            <CheckCircle2 size={40} className={styles.successIcon} />
            <h4>Temporary Password Sent!</h4>
            <p>
              An automated email with your recovery login code has been dispatched to <strong>{recoveryEmail}</strong>.
            </p>
          </div>
        ) : (
          <form onSubmit={handlePasswordRecovery} className={styles.recoveryForm}>
            <p className={styles.recoveryDesc}>
              Enter your registered staff email address to receive a secure password reset link.
            </p>
            <div className={styles.inputGroup}>
              <label>Registered Email Address</label>
              <input
                type="email"
                required
                placeholder="artist@paintandsip.com"
                value={recoveryEmail}
                onChange={e => setRecoveryEmail(e.target.value)}
                className={styles.recoveryInput}
              />
            </div>
            <div className={styles.modalButtons}>
              <Button variant="secondary" type="button" onClick={() => setIsRecoveryOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Send Temporary Password
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
