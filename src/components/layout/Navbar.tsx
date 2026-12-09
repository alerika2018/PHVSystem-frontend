import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Building2, 
  Bell, 
  LogOut, 
  Key, 
  ChevronDown, 
  Sparkles,
  ShieldAlert
} from 'lucide-react';
import styles from './Navbar.module.scss';
import { api } from '../../services/api';
import { Store } from '../../types';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stores, setStores] = useState<Store[]>([]);
  const [selectedStudio, setSelectedStudio] = useState<number>(1);
  const [isDoorCodeOpen, setIsDoorCodeOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    api.getStores().then(data => {
      if (isMounted) {
        setStores(data);
        if (data.length > 0) setSelectedStudio(data[0].id_store);
      }
    });
    return () => { isMounted = false; };
  }, []);

  return (
    <>
      <header className={styles.navbar}>
        {/* Studio Selector & Title */}
        <div className={styles.leftSection}>
          <div className={styles.studioSelector}>
            <Building2 size={18} className={styles.studioIcon} />
            <select
              value={selectedStudio}
              onChange={e => setSelectedStudio(Number(e.target.value))}
              className={styles.studioSelect}
            >
              {stores.map(store => (
                <option key={store.id_store} value={store.id_store}>
                  {store.cstore}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.systemBadge}>
            <Sparkles size={14} className={styles.sparkleIcon} />
            <span>{user?.systemTitle || 'PHV Management System'}</span>
          </div>
        </div>

        {/* Right Section */}
        <div className={styles.rightSection}>
          {/* Door Code Quick Action */}
          <Button
            variant="ghost"
            size="sm"
            icon={<Key size={15} />}
            onClick={() => setIsDoorCodeOpen(true)}
            title="View Door Access Code"
          >
            Door Code
          </Button>

          {/* Notifications */}
          <button className={styles.iconBtn} title="System Notifications">
            <Bell size={18} />
            <span className={styles.notifDot} />
          </button>

          {/* User Menu */}
          <div className={styles.userMenuWrapper}>
            <button 
              className={styles.userTrigger} 
              onClick={() => setIsUserMenuOpen(prev => !prev)}
            >
              <div className={styles.avatar}>
                {user?.cnameuser?.charAt(0) || 'U'}
              </div>
              <div className={styles.userMeta}>
                <span className={styles.userName}>{user?.cnameuser}</span>
                <span className={styles.userProfile}>{user?.cprofile}</span>
              </div>
              <ChevronDown size={14} className={styles.chevron} />
            </button>

            {isUserMenuOpen && (
              <div className={styles.dropdownMenu}>
                <div className={styles.dropdownHeader}>
                  <div className={styles.dropdownName}>{user?.cnameuser}</div>
                  <div className={styles.dropdownEmail}>{user?.mail || user?.cuser}</div>
                </div>
                <div className={styles.dropdownDivider} />
                <button 
                  className={styles.dropdownItem}
                  onClick={() => { setIsDoorCodeOpen(true); setIsUserMenuOpen(false); }}
                >
                  <Key size={16} />
                  <span>My Door Access Code</span>
                </button>
                <div className={styles.dropdownDivider} />
                <button 
                  className={`${styles.dropdownItem} ${styles['dropdownItem--danger']}`}
                  onClick={() => { logout(); setIsUserMenuOpen(false); navigate('/login'); }}
                >
                  <LogOut size={16} />
                  <span>Log Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Door Code Modal */}
      <Modal
        isOpen={isDoorCodeOpen}
        onClose={() => setIsDoorCodeOpen(false)}
        title="Studio Security Access Code"
        maxWidth="sm"
        footer={
          <Button variant="primary" onClick={() => setIsDoorCodeOpen(false)}>
            Close
          </Button>
        }
      >
        <div className={styles.doorCodeContent}>
          <div className={styles.keyIconWrapper}>
            <Key size={32} />
          </div>
          <h4>Studio Security Keypad</h4>
          <p className={styles.doorCodeDesc}>
            Your assigned 4-digit keypad door code for studio entry:
          </p>
          <div className={styles.codeDisplay}>
            <span>4</span>
            <span>8</span>
            <span>1</span>
            <span>9</span>
          </div>
          <div className={styles.codeNotice}>
            <ShieldAlert size={16} />
            <span>Do not share this access code with unauthorized personnel.</span>
          </div>
        </div>
      </Modal>
    </>
  );
};
