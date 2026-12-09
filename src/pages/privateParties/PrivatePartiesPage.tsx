import React, { useState, useEffect } from 'react';
import { PartyPopper, Plus, Phone, Mail, Calendar, MapPin, CreditCard } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { DataTable, Column } from '../../components/common/DataTable';
import { Tabs, TabItem } from '../../components/common/Tabs';
import { api } from '../../services/api';
import { PrivateParty } from '../../types';

export const PrivatePartiesPage: React.FC = () => {
  const [parties, setParties] = useState<PrivateParty[]>([]);
  const [activeTab, setActiveTab] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    api.getPrivateParties().then(data => {
      if (isMounted) {
        setParties(data);
        setLoading(false);
      }
    });
    return () => { isMounted = false; };
  }, []);

  const tabs: TabItem[] = [
    { id: 'all', label: 'All Reservations', count: parties.length },
    { id: 'Pending', label: 'Pending Deposit', count: parties.filter(p => p.cStatus === 'Pending').length },
    { id: 'Confirmed', label: 'Confirmed Events', count: parties.filter(p => p.cStatus === 'Confirmed').length },
    { id: 'offsite', label: 'Off-site Only', count: parties.filter(p => p.bOffsite).length },
  ];

  const filtered = parties.filter(p => {
    if (activeTab === 'all') return true;
    if (activeTab === 'offsite') return p.bOffsite;
    return p.cStatus === activeTab;
  });

  const columns: Column<PrivateParty>[] = [
    {
      header: 'Event Host',
      accessor: 'cHostName',
      sortable: true,
      render: p => (
        <div>
          <div style={{ fontWeight: 700, color: '#22121E' }}>{p.cHostName}</div>
          <div style={{ fontSize: '0.75rem', color: '#6B5C67' }}>Reservation #{p.id_privateparty}</div>
        </div>
      )
    },
    {
      header: 'Studio & Type',
      render: p => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
          <span style={{ fontWeight: 600, color: '#22121E', fontSize: '0.85rem' }}>{p.storeName}</span>
          <Badge variant={p.bOffsite ? 'wine' : 'neutral'} size="sm">
            {p.bOffsite ? 'Off-site Location' : 'In-studio Party'}
          </Badge>
        </div>
      )
    },
    {
      header: 'Date & Time',
      accessor: 'dtEvent',
      sortable: true,
      render: p => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8125rem' }}>
          <Calendar size={13} style={{ color: '#7C2855' }} />
          <span>{p.dtEvent}</span>
        </div>
      )
    },
    {
      header: 'Attendees',
      accessor: 'iEstimatedAttendees',
      align: 'center',
      render: p => <strong>{p.iEstimatedAttendees} guests</strong>
    },
    {
      header: 'Deposit & Card',
      align: 'right',
      render: p => (
        <div style={{ fontSize: '0.8125rem', textAlign: 'right' }}>
          <div style={{ fontWeight: 700, color: '#2E7D32' }}>${p.nDepositAmount.toFixed(2)}</div>
          {p.cCardLastFour && (
            <div style={{ fontSize: '0.72rem', color: '#6B5C67', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.25rem' }}>
              <CreditCard size={11} /> {p.cCardType} •••• {p.cCardLastFour}
            </div>
          )}
        </div>
      )
    },
    {
      header: 'Status',
      accessor: 'cStatus',
      align: 'center',
      render: p => {
        const variant = p.cStatus === 'Confirmed' ? 'primary' : p.cStatus === 'Pending' ? 'warning' : 'neutral';
        return <Badge variant={variant} size="sm">{p.cStatus}</Badge>;
      }
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#22121E', margin: 0 }}>
            Private Party Bookings
          </h1>
          <p style={{ color: '#6B5C67', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            In-site and off-site group reservations, credit card deposits, and guest count tracking.
          </p>
        </div>
        <Button variant="primary" icon={<Plus size={16} />}>
          New Party Inquiry
        </Button>
      </div>

      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      <DataTable
        columns={columns}
        data={filtered}
        keyField="id_privateparty"
        searchPlaceholder="Search host name, studio, card details..."
        searchableFields={['cHostName', 'storeName', 'cEmail']}
      />
    </div>
  );
};
