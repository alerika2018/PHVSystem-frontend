import React, { useState, useEffect } from 'react';
import { 
  Users, 
  CalendarCheck, 
  PartyPopper, 
  AlertTriangle, 
  PlusCircle, 
  ArrowUpRight, 
  DollarSign, 
  Sparkles,
  ClipboardCheck,
  TrendingUp
} from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { ClassRecord, PrivateParty } from '../../types';
import styles from './Dashboard.module.scss';
import { useNavigate } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [parties, setParties] = useState<PrivateParty[]>([]);

  useEffect(() => {
    let isMounted = true;
    Promise.all([api.getClasses(), api.getPrivateParties()]).then(([cls, pts]) => {
      if (isMounted) {
        setClasses(cls);
        setParties(pts);
      }
    });
    return () => { isMounted = false; };
  }, []);

  const stats = [
    {
      title: "Today's Classes",
      value: "8",
      sub: "Across 4 Studios",
      icon: <CalendarCheck size={22} />,
      color: "magenta"
    },
    {
      title: "Active Artists",
      value: "14",
      sub: "On shift today",
      icon: <Users size={22} />,
      color: "wine"
    },
    {
      title: "Pending Private Parties",
      value: "3",
      sub: "Require confirmation",
      icon: <PartyPopper size={22} />,
      color: "gold"
    },
    {
      title: "Low Stock Items",
      value: "4",
      sub: "Canvases & Fragrances",
      icon: <AlertTriangle size={22} />,
      color: "rose"
    }
  ];

  return (
    <div className={styles.dashboard}>
      {/* Welcome Banner */}
      <div className={styles.welcomeBanner}>
        <div className={styles.welcomeText}>
          <div className={styles.tag}>
            <Sparkles size={14} />
            <span>Studio Operations Center</span>
          </div>
          <h1>Welcome back, {user?.cnameuser || 'Administrator'}</h1>
          <p>
            Welcome to the Studio Operations Center. Class schedules, artist payroll, inventory audits, and bookings are ready to manage.
          </p>
        </div>
        <div className={styles.quickActions}>
          <Button 
            variant="primary" 
            icon={<PlusCircle size={16} />}
            onClick={() => navigate('/classes/capture')}
          >
            Capture Class
          </Button>
          <Button 
            variant="secondary" 
            icon={<PartyPopper size={16} />}
            onClick={() => navigate('/private-parties')}
          >
            Private Parties
          </Button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className={styles.kpiGrid}>
        {stats.map((s, idx) => (
          <div key={idx} className={`${styles.kpiCard} ${styles[`kpiCard--${s.color}`]}`}>
            <div className={styles.kpiIconWrapper}>{s.icon}</div>
            <div className={styles.kpiContent}>
              <span className={styles.kpiTitle}>{s.title}</span>
              <span className={styles.kpiValue}>{s.value}</span>
              <span className={styles.kpiSub}>{s.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content 2-Columns */}
      <div className={styles.gridTwoCols}>
        {/* Left: Recent Classes */}
        <Card
          title="Recent Class Sessions"
          subtitle="Latest recorded artist sessions and attendee turnouts"
          action={
            <Button variant="ghost" size="sm" onClick={() => navigate('/classes/capture')}>
              View All <ArrowUpRight size={14} />
            </Button>
          }
          noPadding
        >
          <div className={styles.tableResponsive}>
            <table className={styles.simpleTable}>
              <thead>
                <tr>
                  <th>Studio</th>
                  <th>Painting</th>
                  <th>Artist</th>
                  <th>Attendees</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {classes.map(c => (
                  <tr key={c.id_historypainting}>
                    <td><strong>{c.storeName}</strong></td>
                    <td>{c.paintingName}</td>
                    <td>{c.artistName}</td>
                    <td>
                      <span className={styles.attendeePill}>
                        {c.iattendees} guests
                      </span>
                    </td>
                    <td>
                      <Badge variant="success" size="sm">Completed</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Right: Studio Supervision & Pending Parties */}
        <div className={styles.rightCol}>
          {/* Private Parties Alert */}
          <Card
            title="Private Party Inquiries"
            subtitle="Upcoming group and offsite reservations"
            action={
              <Button variant="ghost" size="sm" onClick={() => navigate('/private-parties')}>
                Review <ArrowUpRight size={14} />
              </Button>
            }
          >
            <div className={styles.partyList}>
              {parties.slice(0, 2).map(p => (
                <div key={p.id_privateparty} className={styles.partyItem}>
                  <div className={styles.partyHeader}>
                    <strong>{p.cHostName}</strong>
                    <Badge variant={p.cStatus === 'Confirmed' ? 'primary' : 'warning'} size="sm">
                      {p.cStatus}
                    </Badge>
                  </div>
                  <div className={styles.partyMeta}>
                    <span>{p.storeName}</span>
                    <span>•</span>
                    <span>{p.dtEvent}</span>
                    <span>•</span>
                    <span>{p.iEstimatedAttendees} attendees</span>
                  </div>
                  {p.bOffsite && (
                    <div className={styles.offsiteNotice}>
                      <Badge variant="wine" size="sm">Off-site Event: {p.cCity}</Badge>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Shortcuts */}
          <Card title="Quick Management Links">
            <div className={styles.shortcutsGrid}>
              <button className={styles.shortcutBtn} onClick={() => navigate('/inventory/count')}>
                <ClipboardCheck size={20} className={styles.shortcutIcon} />
                <span>Physical Inventory</span>
              </button>
              <button className={styles.shortcutBtn} onClick={() => navigate('/payroll')}>
                <DollarSign size={20} className={styles.shortcutIcon} />
                <span>Run Payroll</span>
              </button>
              <button className={styles.shortcutBtn} onClick={() => navigate('/supervision/checklist')}>
                <TrendingUp size={20} className={styles.shortcutIcon} />
                <span>Studio Checklist</span>
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
