import React, { useState, useEffect } from 'react';
import { Building2, Plus, Phone, Mail, MapPin, Pencil } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { DataTable, Column } from '../../components/common/DataTable';
import { Modal } from '../../components/common/Modal';
import { api } from '../../services/api';
import { Store } from '../../types';

export const StoresPage: React.FC = () => {
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newStore, setNewStore] = useState({
    cstore: '',
    caddress: '',
    cphone: '',
    cmail: ''
  });
  const [editingStore, setEditingStore] = useState<Store | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    api.getStores().then(data => {
      if (isMounted) {
        setStores(data);
        setLoading(false);
      }
    });
    return () => { isMounted = false; };
  }, []);

  const handleOpenEdit = (store: Store) => {
    setEditingStore({ ...store });
    setIsEditModalOpen(true);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStore || !editingStore.cstore) return;
    const updated = await api.updateStore(editingStore.id_store, editingStore);
    setStores(prev => prev.map(s => s.id_store === updated.id_store ? updated : s));
    setIsEditModalOpen(false);
    setEditingStore(null);
  };

  const columns: Column<Store>[] = [
    {
      header: 'Studio Name',
      accessor: 'cstore',
      sortable: true,
      render: s => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div style={{
            width: 34, height: 34, borderRadius: 8,
            backgroundColor: '#F6EBF1', color: '#7C2855',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Building2 size={18} />
          </div>
          <div>
            <div style={{ fontWeight: 700, color: '#22121E' }}>{s.cstore}</div>
            <div style={{ fontSize: '0.75rem', color: '#6B5C67' }}>ID #{s.id_store}</div>
          </div>
        </div>
      )
    },
    {
      header: 'Address',
      accessor: 'caddress',
      render: s => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#1F191E' }}>
          <MapPin size={14} style={{ color: '#9A8A96', flexShrink: 0 }} />
          <span>{s.caddress}</span>
        </div>
      )
    },
    {
      header: 'Contact',
      render: s => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', fontSize: '0.8125rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Phone size={13} style={{ color: '#7C2855' }} />
            <span>{s.cphone}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#6B5C67' }}>
            <Mail size={13} />
            <span>{s.cmail}</span>
          </div>
        </div>
      )
    },
    {
      header: 'Status',
      accessor: 'bActive',
      align: 'center',
      render: s => (
        <Badge variant={s.bActive ? 'success' : 'neutral'} size="sm">
          {s.bActive ? 'Active Studio' : 'Inactive'}
        </Badge>
      )
    },
    {
      header: 'Actions',
      align: 'right',
      render: s => (
        <Button
          variant="secondary"
          size="sm"
          icon={<Pencil size={14} />}
          onClick={() => handleOpenEdit(s)}
        >
          Edit
        </Button>
      )
    }
  ];

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStore.cstore) return;
    const created = await api.createStore(newStore);
    setStores(prev => [...prev, created]);
    setIsModalOpen(false);
    setNewStore({ cstore: '', caddress: '', cphone: '', cmail: '' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#22121E', margin: 0 }}>
            Studios & Franchise Stores
          </h1>
          <p style={{ color: '#6B5C67', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Manage physical studio branches, locations, and active operational statuses.
          </p>
        </div>
        <Button variant="primary" icon={<Plus size={16} />} onClick={() => setIsModalOpen(true)}>
          Add New Studio
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={stores}
        keyField="id_store"
        searchPlaceholder="Search studio name, city, address..."
        searchableFields={['cstore', 'caddress', 'cmail']}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Register New Franchise Studio"
      >
        <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
              Studio Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Memorial City Studio"
              value={newStore.cstore}
              onChange={e => setNewStore({ ...newStore, cstore: e.target.value })}
              style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
              Full Physical Address
            </label>
            <input
              type="text"
              placeholder="Street, City, State ZIP"
              value={newStore.caddress}
              onChange={e => setNewStore({ ...newStore, caddress: e.target.value })}
              style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                Phone Number
              </label>
              <input
                type="text"
                placeholder="(713) 000-0000"
                value={newStore.cphone}
                onChange={e => setNewStore({ ...newStore, cphone: e.target.value })}
                style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                Studio Contact Email
              </label>
              <input
                type="email"
                placeholder="studio@paintandsip.com"
                value={newStore.cmail}
                onChange={e => setNewStore({ ...newStore, cmail: e.target.value })}
                style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
            <Button variant="secondary" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Studio
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingStore(null);
        }}
        title="Edit Studio Details"
      >
        {editingStore && (
          <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                Studio Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Memorial City Studio"
                value={editingStore.cstore}
                onChange={e => setEditingStore({ ...editingStore, cstore: e.target.value })}
                style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                Full Physical Address
              </label>
              <input
                type="text"
                placeholder="Street, City, State ZIP"
                value={editingStore.caddress}
                onChange={e => setEditingStore({ ...editingStore, caddress: e.target.value })}
                style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Phone Number
                </label>
                <input
                  type="text"
                  placeholder="(713) 000-0000"
                  value={editingStore.cphone}
                  onChange={e => setEditingStore({ ...editingStore, cphone: e.target.value })}
                  style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Studio Contact Email
                </label>
                <input
                  type="email"
                  placeholder="studio@paintandsip.com"
                  value={editingStore.cmail}
                  onChange={e => setEditingStore({ ...editingStore, cmail: e.target.value })}
                  style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7' }}
                />
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 600, color: '#22121E', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={editingStore.bActive}
                onChange={e => setEditingStore({ ...editingStore, bActive: e.target.checked })}
                style={{ width: 16, height: 16, accentColor: '#7C2855' }}
              />
              Active Studio
            </label>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
              <Button
                variant="secondary"
                type="button"
                onClick={() => {
                  setIsEditModalOpen(false);
                  setEditingStore(null);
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
