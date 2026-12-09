import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Palette, 
  LayoutDashboard, 
  Store as StoreIcon, 
  Users, 
  Image as ImageIcon, 
  Package, 
  CalendarCheck, 
  ClipboardList, 
  PartyPopper, 
  DollarSign, 
  CheckSquare, 
  ShieldCheck, 
  ChevronDown, 
  ChevronRight,
  Menu,
  Layers
} from 'lucide-react';
import styles from './Sidebar.module.scss';
import { useAuth } from '../../context/AuthContext';

interface NavGroup {
  label: string;
  icon: React.ReactNode;
  children: { label: string; path: string }[];
}

export const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    catalogs: true,
    artistOps: false,
    inventory: false,
    privateParties: false,
    payroll: false,
    supervision: false,
    admin: false
  });

  const toggleGroup = (key: string) => {
    setOpenGroups(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <aside className={`${styles.sidebar} ${isCollapsed ? styles['sidebar--collapsed'] : ''}`}>
      {/* Brand Header */}
      <div className={styles.brand}>
        <div className={styles.brandLogo}>
          <Palette className={styles.brandIcon} size={24} />
        </div>
        {!isCollapsed && (
          <div className={styles.brandText}>
            <span className={styles.brandSub}>STUDIO MANAGEMENT</span>
            <span className={styles.brandTitle}>Paint & Sip</span>
            <span className={styles.brandTag}>PHV Operations</span>
          </div>
        )}
      </div>

      {/* Nav List */}
      <nav className={styles.nav}>
        {/* Single item: Dashboard */}
        <NavLink 
          to="/" 
          className={({ isActive }) => `${styles.navItem} ${isActive ? styles['navItem--active'] : ''}`}
          title="Dashboard"
        >
          <LayoutDashboard size={20} className={styles.navIcon} />
          {!isCollapsed && <span>Dashboard</span>}
        </NavLink>

        {/* Group 1: Catalogs */}
        <div className={styles.navGroup}>
          <button 
            type="button" 
            className={styles.groupHeader} 
            onClick={() => toggleGroup('catalogs')}
            title="Catalogs"
          >
            <div className={styles.groupHeaderLeft}>
              <StoreIcon size={20} className={styles.navIcon} />
              {!isCollapsed && <span>Catalogs</span>}
            </div>
            {!isCollapsed && (
              openGroups.catalogs ? <ChevronDown size={16} /> : <ChevronRight size={16} />
            )}
          </button>
          {(!isCollapsed && openGroups.catalogs) && (
            <div className={styles.groupSubNav}>
              <NavLink to="/catalogs/stores" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                Studios & Stores
              </NavLink>
              <NavLink to="/catalogs/artists" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                Artists
              </NavLink>
              <NavLink to="/catalogs/paintings" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                Painting Catalog
              </NavLink>
              <NavLink to="/catalogs/products" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                Products & Supplies
              </NavLink>
              <NavLink to="/catalogs/surfaces" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                Surfaces & Canvas
              </NavLink>
            </div>
          )}
        </div>

        {/* Group 2: Artist Operations */}
        <div className={styles.navGroup}>
          <button 
            type="button" 
            className={styles.groupHeader} 
            onClick={() => toggleGroup('artistOps')}
            title="Artist Operations"
          >
            <div className={styles.groupHeaderLeft}>
              <CalendarCheck size={20} className={styles.navIcon} />
              {!isCollapsed && <span>Artist Operations</span>}
            </div>
            {!isCollapsed && (
              openGroups.artistOps ? <ChevronDown size={16} /> : <ChevronRight size={16} />
            )}
          </button>
          {(!isCollapsed && openGroups.artistOps) && (
            <div className={styles.groupSubNav}>
              <NavLink to="/classes/capture" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                Capture Classes
              </NavLink>
              <NavLink to="/classes/history" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                Class Review History
              </NavLink>
              <NavLink to="/artists/bonuses" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                Artist Bonuses
              </NavLink>
            </div>
          )}
        </div>

        {/* Group 3: Physical Inventory */}
        <div className={styles.navGroup}>
          <button 
            type="button" 
            className={styles.groupHeader} 
            onClick={() => toggleGroup('inventory')}
            title="Inventory"
          >
            <div className={styles.groupHeaderLeft}>
              <Package size={20} className={styles.navIcon} />
              {!isCollapsed && <span>Physical Inventory</span>}
            </div>
            {!isCollapsed && (
              openGroups.inventory ? <ChevronDown size={16} /> : <ChevronRight size={16} />
            )}
          </button>
          {(!isCollapsed && openGroups.inventory) && (
            <div className={styles.groupSubNav}>
              <NavLink to="/inventory/count" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                Stock Count Entry
              </NavLink>
              <NavLink to="/inventory/review" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                Review Inventory
              </NavLink>
            </div>
          )}
        </div>

        {/* Group 4: Private Parties */}
        <div className={styles.navGroup}>
          <button 
            type="button" 
            className={styles.groupHeader} 
            onClick={() => toggleGroup('privateParties')}
            title="Private Parties"
          >
            <div className={styles.groupHeaderLeft}>
              <PartyPopper size={20} className={styles.navIcon} />
              {!isCollapsed && <span>Private Parties</span>}
            </div>
            {!isCollapsed && (
              openGroups.privateParties ? <ChevronDown size={16} /> : <ChevronRight size={16} />
            )}
          </button>
          {(!isCollapsed && openGroups.privateParties) && (
            <div className={styles.groupSubNav}>
              <NavLink to="/private-parties" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                Party Reservations
              </NavLink>
              <NavLink to="/private-parties/new" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                Book In-site / Off-site
              </NavLink>
            </div>
          )}
        </div>

        {/* Group 5: Payroll & Billing */}
        <div className={styles.navGroup}>
          <button 
            type="button" 
            className={styles.groupHeader} 
            onClick={() => toggleGroup('payroll')}
            title="Payroll"
          >
            <div className={styles.groupHeaderLeft}>
              <DollarSign size={20} className={styles.navIcon} />
              {!isCollapsed && <span>Payroll & Billing</span>}
            </div>
            {!isCollapsed && (
              openGroups.payroll ? <ChevronDown size={16} /> : <ChevronRight size={16} />
            )}
          </button>
          {(!isCollapsed && openGroups.payroll) && (
            <div className={styles.groupSubNav}>
              <NavLink to="/payroll" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                Generate Payroll
              </NavLink>
              <NavLink to="/payroll/notifications" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                PDF Notifications
              </NavLink>
            </div>
          )}
        </div>

        {/* Group 6: Studio Supervision */}
        <div className={styles.navGroup}>
          <button 
            type="button" 
            className={styles.groupHeader} 
            onClick={() => toggleGroup('supervision')}
            title="Supervision"
          >
            <div className={styles.groupHeaderLeft}>
              <CheckSquare size={20} className={styles.navIcon} />
              {!isCollapsed && <span>Supervision</span>}
            </div>
            {!isCollapsed && (
              openGroups.supervision ? <ChevronDown size={16} /> : <ChevronRight size={16} />
            )}
          </button>
          {(!isCollapsed && openGroups.supervision) && (
            <div className={styles.groupSubNav}>
              <NavLink to="/supervision/checklist" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                Studio Checklist
              </NavLink>
              <NavLink to="/supervision/photos" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                Upload Verification Pics
              </NavLink>
            </div>
          )}
        </div>

        {/* Group 7: Administration */}
        {user?.bViewEveryoneInfo && (
          <div className={styles.navGroup}>
            <button 
              type="button" 
              className={styles.groupHeader} 
              onClick={() => toggleGroup('admin')}
              title="Administration"
            >
              <div className={styles.groupHeaderLeft}>
                <ShieldCheck size={20} className={styles.navIcon} />
                {!isCollapsed && <span>Administration</span>}
              </div>
              {!isCollapsed && (
                openGroups.admin ? <ChevronDown size={16} /> : <ChevronRight size={16} />
              )}
            </button>
            {(!isCollapsed && openGroups.admin) && (
              <div className={styles.groupSubNav}>
                <NavLink to="/admin/users" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                  Users & Accounts
                </NavLink>
                <NavLink to="/admin/permissions" className={({ isActive }) => `${styles.subItem} ${isActive ? styles['subItem--active'] : ''}`}>
                  Profiles & Permissions
                </NavLink>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* User Footer */}
      <div className={styles.footer}>
        <div className={styles.userBadge}>
          <div className={styles.userAvatar}>
            {user?.cnameuser?.charAt(0) || 'U'}
          </div>
          {!isCollapsed && (
            <div className={styles.userInfo}>
              <span className={styles.userName}>{user?.cnameuser || 'Guest'}</span>
              <span className={styles.userRole}>{user?.cprofile || 'Staff'}</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
