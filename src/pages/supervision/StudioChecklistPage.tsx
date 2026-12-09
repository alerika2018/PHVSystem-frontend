import React, { useState, useEffect } from 'react';
import { CheckSquare, Upload, Camera, Save, CheckCircle2, Clock } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { api } from '../../services/api';
import { Store } from '../../types';

interface TaskItem {
  id: number;
  label: string;
  category: 'Opening' | 'Class Prep' | 'Closing';
  done: boolean;
}

export const StudioChecklistPage: React.FC = () => {
  const [stores, setStores] = useState<Store[]>([]);
  const [selectedStudio, setSelectedStudio] = useState(1);
  const [tasks, setTasks] = useState<TaskItem[]>([
    { id: 1, label: 'Turn on ambient studio music and signage lighting', category: 'Opening', done: true },
    { id: 2, label: 'Inspect wine bar area, verify clean cups and napkins', category: 'Opening', done: true },
    { id: 3, label: 'Pre-rinse and distribute water jars to all guest stations', category: 'Class Prep', done: true },
    { id: 4, label: 'Set out clean No. 8 and detail brushes on paper towels', category: 'Class Prep', done: false },
    { id: 5, label: 'Place pre-selected paint palettes at assigned easels', category: 'Class Prep', done: false },
    { id: 6, label: 'Empty all rinse buckets into paint-safe disposal basin', category: 'Closing', done: false },
    { id: 7, label: 'Wipe down vinyl table covers and store stools neatly', category: 'Closing', done: false },
    { id: 8, label: 'Verify studio rear exit door is locked and keypad armed', category: 'Closing', done: false },
  ]);

  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([]);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    let isMounted = true;
    api.getStores().then(data => {
      if (isMounted) setStores(data);
    });
    return () => { isMounted = false; };
  }, []);

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const handleSimulatePhotoUpload = () => {
    setUploadedPhotos(prev => [...prev, `Studio_Area_Check_${Date.now()}.jpg`]);
  };

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const completedCount = tasks.filter(t => t.done).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#22121E', margin: 0 }}>
            Daily Studio Operations Checklist
          </h1>
          <p style={{ color: '#6B5C67', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Shift tasks, station cleanliness audits, and visual photo verification.
          </p>
        </div>
        <Button variant="primary" icon={<Save size={16} />} onClick={handleSave}>
          Submit Completed Checklist
        </Button>
      </div>

      {saveSuccess && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.85rem 1.25rem',
          backgroundColor: '#E8F5E9', color: '#2E7D32', borderRadius: 10, border: '1px solid #A5D6A7', fontWeight: 600
        }}>
          <CheckCircle2 size={18} />
          <span>Checklist submitted for manager review!</span>
        </div>
      )}

      {/* Studio Selector & Progress */}
      <Card noPadding>
        <div style={{ padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontWeight: 700, fontSize: '0.875rem', color: '#22121E' }}>Studio Branch:</span>
            <select
              value={selectedStudio}
              onChange={e => setSelectedStudio(Number(e.target.value))}
              style={{ padding: '0.45rem 0.85rem', borderRadius: 8, border: '1px solid #E8DDD7', outline: 'none' }}
            >
              {stores.map(s => (
                <option key={s.id_store} value={s.id_store}>{s.cstore}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.84rem', color: '#6B5C67' }}>
              Progress: <strong>{completedCount} of {tasks.length} tasks completed</strong>
            </span>
            <Badge variant={completedCount === tasks.length ? 'success' : 'primary'}>
              {Math.round((completedCount / tasks.length) * 100)}%
            </Badge>
          </div>
        </div>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '1.5rem' }}>
        {/* Task List */}
        <Card title="Shift Routine Tasks" subtitle="Check off opening, session prep, and closing items">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {tasks.map(t => (
              <div
                key={t.id}
                onClick={() => toggleTask(t.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.85rem', padding: '0.75rem 1rem',
                  borderRadius: 8, border: '1px solid #E8DDD7', backgroundColor: t.done ? '#FAF7F5' : '#FFFFFF',
                  cursor: 'pointer', transition: 'all 0.15s'
                }}
              >
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => {}}
                  style={{ accentColor: '#7C2855', width: 17, height: 17 }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: '0.875rem', fontWeight: 600,
                    color: t.done ? '#9A8A96' : '#22121E',
                    textDecoration: t.done ? 'line-through' : 'none'
                  }}>
                    {t.label}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#6B5C67', marginTop: '0.15rem' }}>
                    Phase: {t.category}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Photo Upload Section */}
        <Card title="Visual Verification Photos" subtitle="Upload station and studio setup proof">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{
              border: '2px dashed #E8BFD6', borderRadius: 10, padding: '2rem 1rem',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              backgroundColor: '#FDFBF9', cursor: 'pointer'
            }} onClick={handleSimulatePhotoUpload}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%', backgroundColor: '#F6EBF1',
                color: '#7C2855', display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '0.75rem'
              }}>
                <Camera size={24} />
              </div>
              <strong style={{ fontSize: '0.875rem', color: '#22121E' }}>Upload Station Photo</strong>
              <span style={{ fontSize: '0.75rem', color: '#6B5C67', marginTop: '0.2rem' }}>
                Supports JPG, PNG up to 10MB
              </span>
            </div>

            {uploadedPhotos.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#22121E' }}>
                  Staged Uploads ({uploadedPhotos.length})
                </span>
                {uploadedPhotos.map((photo, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '0.5rem 0.75rem', borderRadius: 6, backgroundColor: '#FAF7F5', border: '1px solid #E8DDD7', fontSize: '0.8125rem'
                  }}>
                    <span>{photo}</span>
                    <Badge variant="success" size="sm">Ready</Badge>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
