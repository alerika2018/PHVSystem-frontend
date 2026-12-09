import React, { useState, useEffect } from 'react';
import { Palette, Plus, Phone, Mail, DollarSign, Pencil } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { DataTable, Column } from '../../components/common/DataTable';
import { Modal } from '../../components/common/Modal';
import { api } from '../../services/api';
import { Artist, Store } from '../../types';

export const ArtistsPage: React.FC = () => {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newArtist, setNewArtist] = useState({
    cname: '',
    clastname: '',
    cmail: '',
    cphone: '',
    id_store: 1,
    hourlyRate: 22.00
  });
  const [editingArtist, setEditingArtist] = useState<Artist | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    Promise.all([api.getArtists(), api.getStores()]).then(([artistsData, storesData]) => {
      if (isMounted) {
        const enriched = artistsData.map(a => ({
          ...a,
          storeName: a.storeName || storesData.find(s => s.id_store === a.id_store)?.cstore || 'Studio'
        }));
        setArtists(enriched);
        setStores(storesData);
        setLoading(false);
      }
    });
    return () => { isMounted = false; };
  }, []);

  const handleOpenEdit = (artist: Artist) => {
    setEditingArtist({ ...artist });
    setIsEditModalOpen(true);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArtist || !editingArtist.cname) return;
    const store = stores.find(s => s.id_store === Number(editingArtist.id_store));
    const updated = await api.updateArtist(editingArtist.id_artist, editingArtist);
    updated.storeName = store?.cstore || editingArtist.storeName || 'Studio';
    setArtists(prev => prev.map(a => a.id_artist === updated.id_artist ? updated : a));
    setIsEditModalOpen(false);
    setEditingArtist(null);
  };

  const columns: Column<Artist>[] = [
    {
      header: 'Artist Name',
      sortable: true,
      render: a => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            backgroundColor: '#7C2855', color: '#ffffff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: '0.85rem'
          }}>
            {a.cname.charAt(0)}{a.clastname.charAt(0)}
          </div>
          <div>
            <div style={{ fontWeight: 700, color: '#22121E' }}>{a.cname} {a.clastname}</div>
            <div style={{ fontSize: '0.75rem', color: '#6B5C67' }}>ID #{a.id_artist}</div>
          </div>
        </div>
      )
    },
    {
      header: 'Home Studio',
      accessor: 'storeName',
      sortable: true,
      render: a => <Badge variant="neutral" size="sm">{a.storeName}</Badge>
    },
    {
      header: 'Contact Info',
      render: a => (
        <div style={{ fontSize: '0.8125rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Mail size={13} style={{ color: '#7C2855' }} />
            <span>{a.cmail}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#6B5C67' }}>
            <Phone size={13} />
            <span>{a.cphone}</span>
          </div>
        </div>
      )
    },
    {
      header: 'Hourly Rate',
      accessor: 'hourlyRate',
      sortable: true,
      align: 'right',
      render: a => (
        <span style={{ fontWeight: 700, color: '#22121E' }}>
          ${a.hourlyRate?.toFixed(2)}/hr
        </span>
      )
    },
    {
      header: 'Status',
      accessor: 'bActive',
      align: 'center',
      render: a => (
        <Badge variant={a.bActive ? 'success' : 'neutral'} size="sm">
          {a.bActive ? 'Active' : 'Inactive'}
        </Badge>
      )
    },
    {
      header: 'Actions',
      align: 'right',
      render: a => (
        <Button
          variant="secondary"
          size="sm"
          icon={<Pencil size={14} />}
          onClick={() => handleOpenEdit(a)}
        >
          Edit
        </Button>
      )
    }
  ];

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newArtist.cname || !newArtist.clastname) return;
    const store = stores.find(s => s.id_store === Number(newArtist.id_store));
    const created = await api.createArtist(newArtist);
    created.storeName = store?.cstore || 'Studio';
    setArtists(prev => [...prev, created]);
    setIsModalOpen(false);
    setNewArtist({ cname: '', clastname: '', cmail: '', cphone: '', id_store: 1, hourlyRate: 22.00 });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#22121E', margin: 0 }}>
            Artists Directory
          </h1>
          <p style={{ color: '#6B5C67', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Manage instructors, home studios, hourly payroll rates, and artist rosters.
          </p>
        </div>
        <Button variant="primary" icon={<Plus size={16} />} onClick={() => setIsModalOpen(true)}>
          Add New Artist
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={artists}
        keyField="id_artist"
        searchPlaceholder="Search artist name, studio, email..."
        searchableFields={['cname', 'clastname', 'storeName', 'cmail']}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Instructor / Artist"
      >
        <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                First Name *
              </label>
              <input
                type="text"
                required
                value={newArtist.cname}
                onChange={e => setNewArtist({ ...newArtist, cname: e.target.value })}
                style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                Last Name *
              </label>
              <input
                type="text"
                required
                value={newArtist.clastname}
                onChange={e => setNewArtist({ ...newArtist, clastname: e.target.value })}
                style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                Email Address
              </label>
              <input
                type="email"
                value={newArtist.cmail}
                onChange={e => setNewArtist({ ...newArtist, cmail: e.target.value })}
                style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                Phone Number
              </label>
              <input
                type="text"
                value={newArtist.cphone}
                onChange={e => setNewArtist({ ...newArtist, cphone: e.target.value })}
                style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                Primary Studio
              </label>
              <select
                value={newArtist.id_store}
                onChange={e => setNewArtist({ ...newArtist, id_store: Number(e.target.value) })}
                style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
              >
                {stores.map(s => (
                  <option key={s.id_store} value={s.id_store}>{s.cstore}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                Hourly Rate ($)
              </label>
              <input
                type="number"
                step="0.5"
                value={newArtist.hourlyRate}
                onChange={e => setNewArtist({ ...newArtist, hourlyRate: Number(e.target.value) })}
                style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
            <Button variant="secondary" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Artist
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingArtist(null);
        }}
        title="Edit Instructor / Artist"
      >
        {editingArtist && (
          <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  First Name *
                </label>
                <input
                  type="text"
                  required
                  value={editingArtist.cname}
                  onChange={e => setEditingArtist({ ...editingArtist, cname: e.target.value })}
                  style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Last Name
                </label>
                <input
                  type="text"
                  value={editingArtist.clastname}
                  onChange={e => setEditingArtist({ ...editingArtist, clastname: e.target.value })}
                  style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={editingArtist.cmail}
                  onChange={e => setEditingArtist({ ...editingArtist, cmail: e.target.value })}
                  style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Phone Number
                </label>
                <input
                  type="text"
                  value={editingArtist.cphone}
                  onChange={e => setEditingArtist({ ...editingArtist, cphone: e.target.value })}
                  style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Primary Studio
                </label>
                <select
                  value={editingArtist.id_store}
                  onChange={e => setEditingArtist({ ...editingArtist, id_store: Number(e.target.value) })}
                  style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
                >
                  {stores.map(s => (
                    <option key={s.id_store} value={s.id_store}>{s.cstore}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Hourly Rate ($)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={editingArtist.hourlyRate ?? 22}
                  onChange={e => setEditingArtist({ ...editingArtist, hourlyRate: Number(e.target.value) })}
                  style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
                />
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 600, color: '#22121E', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={editingArtist.bActive}
                onChange={e => setEditingArtist({ ...editingArtist, bActive: e.target.checked })}
                style={{ width: 16, height: 16, accentColor: '#7C2855' }}
              />
              Active Artist
            </label>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
              <Button
                variant="secondary"
                type="button"
                onClick={() => {
                  setIsEditModalOpen(false);
                  setEditingArtist(null);
                }}
              >
                Discard Changes
              </Button>
              <Button variant="primary" type="submit">
                Save Changes
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
