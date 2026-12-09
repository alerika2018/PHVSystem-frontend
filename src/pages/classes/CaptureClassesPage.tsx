import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { CalendarCheck, Save, CheckCircle2, AlertCircle, List, PlusCircle, Pencil, Users, Clock } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { DataTable, Column } from '../../components/common/DataTable';
import { Modal } from '../../components/common/Modal';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { ClassCaptureForm, ClassRecord, Store, Artist, Painting, Surface } from '../../types';
import styles from './CaptureClassesPage.module.scss';

export const CaptureClassesPage: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  const isAdmin = Boolean(
    user?.bViewEveryoneInfo ||
    user?.id_profile === 1 ||
    user?.cprofile?.toLowerCase().includes('admin')
  );
  const loggedInArtistId = user?.id_artist ?? 101;

  const [activeTab, setActiveTab] = useState<'list' | 'capture'>(() =>
    location.pathname.includes('history') ? 'list' : 'capture'
  );

  const [stores, setStores] = useState<Store[]>([]);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [paintings, setPaintings] = useState<Painting[]>([]);
  const [surfaces, setSurfaces] = useState<Surface[]>([]);
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [loadingClasses, setLoadingClasses] = useState(true);

  // Admin filter: '' means all artists, or a numeric artist ID
  const [selectedArtistFilter, setSelectedArtistFilter] = useState<string>(() =>
    isAdmin ? '' : String(loggedInArtistId)
  );

  const [formData, setFormData] = useState<ClassCaptureForm>({
    dtclass: new Date().toISOString().split('T')[0],
    id_store: 1,
    id_artist: loggedInArtistId,
    id_assistant: undefined,
    id_painting: 501,
    iattendees: 20,
    bPreSketch: false,
    bPrePaint: false,
    bOffSite: false,
    id_surface: 1,
    nHours: 3.0,
    cnotes: ''
  });

  const [editingClass, setEditingClass] = useState<ClassRecord | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setActiveTab(location.pathname.includes('history') ? 'list' : 'capture');
  }, [location.pathname]);

  useEffect(() => {
    let isMounted = true;
    Promise.all([
      api.getStores(),
      api.getArtists(true),
      api.getPaintings(),
      api.getSurfaces()
    ]).then(([st, ar, pt, sf]) => {
      if (isMounted) {
        setStores(st);
        setArtists(ar);
        setPaintings(pt);
        setSurfaces(sf);
        setFormData(prev => ({
          ...prev,
          id_store: st.length > 0 ? st[0].id_store : prev.id_store,
          id_artist: user?.id_artist ?? (ar.length > 0 ? ar[0].id_artist : prev.id_artist),
          id_painting: pt.length > 0 ? pt[0].id_painting : prev.id_painting,
          id_surface: sf.length > 0 ? sf[0].id_surface : prev.id_surface,
        }));
      }
    });
    return () => { isMounted = false; };
  }, [user?.id_artist]);

  const loadClasses = useCallback(async () => {
    setLoadingClasses(true);
    try {
      const artistIdToFetch = isAdmin
        ? (selectedArtistFilter ? Number(selectedArtistFilter) : undefined)
        : loggedInArtistId;
      const data = await api.getClasses(undefined, artistIdToFetch);
      setClasses(data);
    } finally {
      setLoadingClasses(false);
    }
  }, [isAdmin, selectedArtistFilter, loggedInArtistId]);

  useEffect(() => {
    loadClasses();
  }, [loadClasses]);

  const enrichClassRecord = (record: ClassRecord): ClassRecord => {
    const store = stores.find(s => s.id_store === record.id_store);
    const artist = artists.find(a => a.id_artist === record.id_artist);
    const assistant = artists.find(a => a.id_artist === record.id_assistant);
    const painting = paintings.find(p => p.id_painting === record.id_painting);
    const surface = surfaces.find(sf => sf.id_surface === record.id_surface);

    return {
      ...record,
      storeName: record.storeName || store?.cstore || `Studio #${record.id_store}`,
      artistName: record.artistName || (artist ? `${artist.cname} ${artist.clastname}`.trim() : `Artist #${record.id_artist}`),
      assistantName: record.assistantName || (assistant ? `${assistant.cname} ${assistant.clastname}`.trim() : undefined),
      paintingName: record.paintingName || painting?.cpainting || `Painting #${record.id_painting}`,
      surfaceName: record.surfaceName || surface?.csurface || `Surface #${record.id_surface}`,
    };
  };

  const enrichedClasses = classes.map(enrichClassRecord);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.id_painting) {
      setNotification({ type: 'error', message: 'Please select a painting for this session.' });
      return;
    }
    setIsSubmitting(true);
    setNotification(null);
    try {
      const payload: ClassCaptureForm = {
        ...formData,
        id_artist: isAdmin ? formData.id_artist : loggedInArtistId,
        id_user: user?.id_user,
      };
      const res = await api.saveClass(payload);
      setNotification({ type: 'success', message: res.message || 'Class session captured and saved to database successfully!' });
      await loadClasses();
    } catch (err: any) {
      setNotification({ type: 'error', message: err.message || 'Failed to save class session.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenEdit = (record: ClassRecord) => {
    setEditingClass({ ...record });
    setIsEditModalOpen(true);
  };

  const handleDiscardEdit = () => {
    setIsEditModalOpen(false);
    setEditingClass(null);
  };

  const handleUpdateClass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingClass) return;
    setIsSavingEdit(true);
    setNotification(null);
    try {
      const payload: ClassCaptureForm = {
        dtclass: editingClass.dtclass,
        id_store: editingClass.id_store,
        id_artist: isAdmin ? editingClass.id_artist : loggedInArtistId,
        id_assistant: editingClass.id_assistant,
        id_painting: editingClass.id_painting,
        iattendees: editingClass.iattendees,
        bPreSketch: editingClass.bPreSketch,
        bPrePaint: editingClass.bPrePaint,
        bOffSite: editingClass.bOffSite,
        id_surface: editingClass.id_surface,
        nHours: editingClass.nHours,
        cnotes: editingClass.cnotes,
      };
      const res = await api.updateClass(editingClass.id_historypainting, payload);
      const updatedRecord = enrichClassRecord(
        res.record ?? { ...editingClass }
      );
      setClasses(prev =>
        prev.map(c => c.id_historypainting === updatedRecord.id_historypainting ? updatedRecord : c)
      );
      setIsEditModalOpen(false);
      setEditingClass(null);
      setNotification({ type: 'success', message: res.message || 'Class session updated successfully!' });
    } catch (err: any) {
      setNotification({ type: 'error', message: err.message || 'Failed to update class session.' });
    } finally {
      setIsSavingEdit(false);
    }
  };

  const columns: Column<ClassRecord>[] = [
    {
      header: 'Date',
      accessor: 'dtclass',
      sortable: true,
      render: c => (
        <span style={{ fontWeight: 700, color: '#22121E' }}>{c.dtclass}</span>
      )
    },
    {
      header: 'Painting Taught',
      accessor: 'paintingName',
      sortable: true,
      render: c => (
        <div>
          <div style={{ fontWeight: 700, color: '#22121E' }}>{c.paintingName}</div>
          <div style={{ fontSize: '0.75rem', color: '#6B5C67' }}>{c.surfaceName}</div>
        </div>
      )
    },
    {
      header: 'Studio',
      accessor: 'storeName',
      sortable: true,
      render: c => <Badge variant="neutral" size="sm">{c.storeName}</Badge>
    },
    {
      header: 'Lead Artist',
      accessor: 'artistName',
      sortable: true,
      render: c => (
        <div>
          <div style={{ fontWeight: 600, color: '#22121E' }}>{c.artistName}</div>
          {c.assistantName && (
            <div style={{ fontSize: '0.75rem', color: '#6B5C67' }}>Asst: {c.assistantName}</div>
          )}
        </div>
      )
    },
    {
      header: 'Guests',
      accessor: 'iattendees',
      sortable: true,
      align: 'center',
      render: c => (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontWeight: 600 }}>
          <Users size={14} style={{ color: '#7C2855' }} />
          <span>{c.iattendees}</span>
        </div>
      )
    },
    {
      header: 'Hours',
      accessor: 'nHours',
      sortable: true,
      align: 'center',
      render: c => (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontWeight: 600 }}>
          <Clock size={14} style={{ color: '#6B5C67' }} />
          <span>{c.nHours}h</span>
        </div>
      )
    },
    {
      header: 'Prep / Type',
      render: c => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
          {c.bPreSketch && <Badge variant="primary" size="sm">Pre-Sketch</Badge>}
          {c.bPrePaint && <Badge variant="warning" size="sm">Pre-Paint</Badge>}
          {c.bOffSite && <Badge variant="success" size="sm">Off-Site</Badge>}
          {!c.bPreSketch && !c.bPrePaint && !c.bOffSite && (
            <span style={{ fontSize: '0.75rem', color: '#9A8A96' }}>Standard</span>
          )}
        </div>
      )
    },
    {
      header: 'Actions',
      align: 'right',
      render: c => (
        <Button
          variant="secondary"
          size="sm"
          icon={<Pencil size={14} />}
          onClick={() => handleOpenEdit(c)}
        >
          Edit
        </Button>
      )
    }
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Artist Class Sessions</h1>
          <p className={styles.subtitle}>
            Review captured classes, update session details, or record a new studio class.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabs} role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'list'}
          className={`${styles.tab} ${activeTab === 'list' ? styles['tab--active'] : ''}`}
          onClick={() => setActiveTab('list')}
        >
          <List size={17} />
          <span>{isAdmin ? 'Classes by Artist' : 'My Classes'}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'capture'}
          className={`${styles.tab} ${activeTab === 'capture' ? styles['tab--active'] : ''}`}
          onClick={() => setActiveTab('capture')}
        >
          <PlusCircle size={17} />
          <span>Capture New Class</span>
        </button>
      </div>

      {notification && (
        <div className={`${styles.alert} ${styles[`alert--${notification.type}`]}`}>
          {notification.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{notification.message}</span>
        </div>
      )}

      {activeTab === 'list' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {isAdmin && (
            <div className={styles.filterBar}>
              <div className={styles.filterGroup}>
                <label htmlFor="artist-filter-select">Filter by Artist:</label>
                <select
                  id="artist-filter-select"
                  value={selectedArtistFilter}
                  onChange={e => setSelectedArtistFilter(e.target.value)}
                >
                  <option value="">All Artists</option>
                  {artists.map(a => (
                    <option key={a.id_artist} value={String(a.id_artist)}>
                      {a.cname} {a.clastname}
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ fontSize: '0.8125rem', color: '#6B5C67', fontWeight: 600 }}>
                {loadingClasses ? 'Loading classes...' : `${enrichedClasses.length} class record(s)`}
              </div>
            </div>
          )}

          <DataTable
            columns={columns}
            data={enrichedClasses}
            keyField="id_historypainting"
            searchPlaceholder="Search painting, studio, artist, date..."
            searchableFields={['paintingName', 'storeName', 'artistName', 'dtclass', 'cnotes']}
          />
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className={styles.formGrid}>
            {/* Main Info Card */}
            <Card title="Session Details" subtitle="Date, studio location, and attendance">
              <div className={styles.fields}>
                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label>Class Date *</label>
                    <input
                      type="date"
                      required
                      value={formData.dtclass}
                      onChange={e => setFormData({ ...formData, dtclass: e.target.value })}
                    />
                  </div>
                  <div className={styles.field}>
                    <label>Studio Location *</label>
                    <select
                      value={formData.id_store}
                      onChange={e => setFormData({ ...formData, id_store: Number(e.target.value) })}
                    >
                      {stores.map(s => (
                        <option key={s.id_store} value={s.id_store}>{s.cstore}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label>Lead Artist Instructor *</label>
                    <select
                      value={isAdmin ? formData.id_artist : loggedInArtistId}
                      disabled={!isAdmin}
                      onChange={e => setFormData({ ...formData, id_artist: Number(e.target.value) })}
                    >
                      {artists.map(a => (
                        <option key={a.id_artist} value={a.id_artist}>
                          {a.cname} {a.clastname} ({a.storeName || 'Studio'})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label>Assistant Artist (Optional)</label>
                    <select
                      value={formData.id_assistant || ''}
                      onChange={e => setFormData({ ...formData, id_assistant: e.target.value ? Number(e.target.value) : undefined })}
                    >
                      <option value="">None (Solo Instructor)</option>
                      {artists.map(a => (
                        <option key={a.id_artist} value={a.id_artist}>
                          {a.cname} {a.clastname}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label>Guest Attendance Count *</label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={formData.iattendees}
                      onChange={e => setFormData({ ...formData, iattendees: Number(e.target.value) })}
                    />
                  </div>
                  <div className={styles.field}>
                    <label>Instructor Hours *</label>
                    <input
                      type="number"
                      step="0.5"
                      min="0.5"
                      required
                      value={formData.nHours}
                      onChange={e => setFormData({ ...formData, nHours: Number(e.target.value) })}
                    />
                  </div>
                </div>
              </div>
            </Card>

            {/* Painting & Prep Work Card */}
            <Card title="Artwork & Preparation" subtitle="Pre-sketches, surfaces, and off-site setups">
              <div className={styles.fields}>
                <div className={styles.field}>
                  <label>Painting Taught *</label>
                  <select
                    value={formData.id_painting}
                    onChange={e => setFormData({ ...formData, id_painting: Number(e.target.value) })}
                  >
                    {paintings.map(p => (
                      <option key={p.id_painting} value={p.id_painting}>
                        {p.cpainting} - {p.difficulty}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.field}>
                  <label>Surface Type *</label>
                  <select
                    value={formData.id_surface}
                    onChange={e => setFormData({ ...formData, id_surface: Number(e.target.value) })}
                  >
                    {surfaces.map(s => (
                      <option key={s.id_surface} value={s.id_surface}>{s.csurface}</option>
                    ))}
                  </select>
                </div>

                {/* Toggles */}
                <div className={styles.togglesList}>
                  <label className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={formData.bPreSketch}
                      onChange={e => setFormData({ ...formData, bPreSketch: e.target.checked })}
                    />
                    <div>
                      <strong>Pre-Sketch Required</strong>
                      <span>Artist sketched canvases prior to class start</span>
                    </div>
                  </label>

                  <label className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={formData.bPrePaint}
                      onChange={e => setFormData({ ...formData, bPrePaint: e.target.checked })}
                    />
                    <div>
                      <strong>Pre-Paint Background Applied</strong>
                      <span>Base coat prepared in advance</span>
                    </div>
                  </label>

                  <label className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={formData.bOffSite}
                      onChange={e => setFormData({ ...formData, bOffSite: e.target.checked })}
                    />
                    <div>
                      <strong>Off-Site Travel Class</strong>
                      <span>Session conducted outside studio premises</span>
                    </div>
                  </label>
                </div>

                <div className={styles.field}>
                  <label>Session Notes & Comments</label>
                  <textarea
                    rows={3}
                    placeholder="Special group notes, supplies used, or follow-ups..."
                    value={formData.cnotes}
                    onChange={e => setFormData({ ...formData, cnotes: e.target.value })}
                  />
                </div>
              </div>
            </Card>
          </div>

          <div className={styles.formActions}>
            <Button variant="secondary" type="button" onClick={() => setActiveTab('list')}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" size="lg" icon={<Save size={18} />} isLoading={isSubmitting}>
              Save Class Record
            </Button>
          </div>
        </form>
      )}

      {/* Edit Class Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={handleDiscardEdit}
        title="Edit Class Session"
      >
        {editingClass && (
          <form onSubmit={handleUpdateClass} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label>Class Date *</label>
                <input
                  type="date"
                  required
                  value={editingClass.dtclass}
                  onChange={e => setEditingClass({ ...editingClass, dtclass: e.target.value })}
                />
              </div>
              <div className={styles.field}>
                <label>Studio Location *</label>
                <select
                  value={editingClass.id_store}
                  onChange={e => setEditingClass({ ...editingClass, id_store: Number(e.target.value) })}
                >
                  {stores.map(s => (
                    <option key={s.id_store} value={s.id_store}>{s.cstore}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label>Lead Artist Instructor *</label>
                <select
                  value={isAdmin ? editingClass.id_artist : loggedInArtistId}
                  disabled={!isAdmin}
                  onChange={e => setEditingClass({ ...editingClass, id_artist: Number(e.target.value) })}
                >
                  {artists.map(a => (
                    <option key={a.id_artist} value={a.id_artist}>
                      {a.cname} {a.clastname}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.field}>
                <label>Assistant Artist</label>
                <select
                  value={editingClass.id_assistant || ''}
                  onChange={e => setEditingClass({ ...editingClass, id_assistant: e.target.value ? Number(e.target.value) : undefined })}
                >
                  <option value="">None (Solo Instructor)</option>
                  {artists.map(a => (
                    <option key={a.id_artist} value={a.id_artist}>
                      {a.cname} {a.clastname}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label>Painting Taught *</label>
                <select
                  value={editingClass.id_painting}
                  onChange={e => setEditingClass({ ...editingClass, id_painting: Number(e.target.value) })}
                >
                  {paintings.map(p => (
                    <option key={p.id_painting} value={p.id_painting}>
                      {p.cpainting}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.field}>
                <label>Surface Type *</label>
                <select
                  value={editingClass.id_surface}
                  onChange={e => setEditingClass({ ...editingClass, id_surface: Number(e.target.value) })}
                >
                  {surfaces.map(s => (
                    <option key={s.id_surface} value={s.id_surface}>{s.csurface}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label>Guest Attendance *</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={editingClass.iattendees}
                  onChange={e => setEditingClass({ ...editingClass, iattendees: Number(e.target.value) })}
                />
              </div>
              <div className={styles.field}>
                <label>Instructor Hours *</label>
                <input
                  type="number"
                  step="0.5"
                  min="0.5"
                  required
                  value={editingClass.nHours}
                  onChange={e => setEditingClass({ ...editingClass, nHours: Number(e.target.value) })}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', padding: '0.5rem 0' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={editingClass.bPreSketch}
                  onChange={e => setEditingClass({ ...editingClass, bPreSketch: e.target.checked })}
                  style={{ accentColor: '#7C2855' }}
                />
                Pre-Sketch
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={editingClass.bPrePaint}
                  onChange={e => setEditingClass({ ...editingClass, bPrePaint: e.target.checked })}
                  style={{ accentColor: '#7C2855' }}
                />
                Pre-Paint
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={editingClass.bOffSite}
                  onChange={e => setEditingClass({ ...editingClass, bOffSite: e.target.checked })}
                  style={{ accentColor: '#7C2855' }}
                />
                Off-Site
              </label>
            </div>

            <div className={styles.field}>
              <label>Session Notes & Comments</label>
              <textarea
                rows={3}
                value={editingClass.cnotes || ''}
                onChange={e => setEditingClass({ ...editingClass, cnotes: e.target.value })}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
              <Button variant="secondary" type="button" onClick={handleDiscardEdit}>
                Discard Changes
              </Button>
              <Button variant="primary" type="submit" isLoading={isSavingEdit}>
                Save Changes
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
