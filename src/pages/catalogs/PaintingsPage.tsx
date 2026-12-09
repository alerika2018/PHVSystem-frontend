import React, { useState, useEffect } from 'react';
import { Palette, Plus, Layers, Sparkles } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { DataTable, Column } from '../../components/common/DataTable';
import { api } from '../../services/api';
import { Painting } from '../../types';

export const PaintingsPage: React.FC = () => {
  const [paintings, setPaintings] = useState<Painting[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    api.getPaintings().then(data => {
      if (isMounted) {
        setPaintings(data);
        setLoading(false);
      }
    });
    return () => { isMounted = false; };
  }, []);

  const columns: Column<Painting>[] = [
    {
      header: 'Artwork Title',
      accessor: 'cpainting',
      sortable: true,
      render: p => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: 44, height: 44, borderRadius: 8,
            background: 'linear-gradient(135deg, #7C2855, #C2185B)',
            color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Palette size={20} />
          </div>
          <div>
            <div style={{ fontWeight: 700, color: '#22121E', fontSize: '0.9125rem' }}>
              {p.cpainting}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#6B5C67' }}>Catalog SKU #{p.id_painting}</div>
          </div>
        </div>
      )
    },
    {
      header: 'Default Surface',
      accessor: 'surfaceName',
      sortable: true,
      render: p => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#1F191E' }}>
          <Layers size={14} style={{ color: '#7C2855' }} />
          <span>{p.surfaceName}</span>
        </div>
      )
    },
    {
      header: 'Skill Level',
      accessor: 'difficulty',
      align: 'center',
      render: p => {
        const variant = p.difficulty === 'Easy' ? 'success' : p.difficulty === 'Medium' ? 'warning' : 'danger';
        return <Badge variant={variant} size="sm">{p.difficulty || 'Medium'}</Badge>;
      }
    },
    {
      header: 'Status',
      accessor: 'bActive',
      align: 'center',
      render: p => (
        <Badge variant={p.bActive ? 'primary' : 'neutral'} size="sm">
          {p.bActive ? 'Available' : 'Archived'}
        </Badge>
      )
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#22121E', margin: 0 }}>
            Painting Inventory & Art Library
          </h1>
          <p style={{ color: '#6B5C67', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Official Paint & Sip master artwork catalog with recommended surfaces and difficulty tiers.
          </p>
        </div>
        <Button variant="primary" icon={<Plus size={16} />}>
          Add Artwork
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={paintings}
        keyField="id_painting"
        searchPlaceholder="Search artwork title, surface, difficulty..."
        searchableFields={['cpainting', 'surfaceName', 'difficulty']}
      />
    </div>
  );
};
