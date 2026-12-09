import React, { useState, useEffect } from 'react';
import { Package, Save, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Tabs, TabItem } from '../../components/common/Tabs';
import { api } from '../../services/api';
import { InventoryRowItem, InventoryCategoryKey, Store } from '../../types';
import styles from './InventoryCountPage.module.scss';

export const InventoryCountPage: React.FC = () => {
  const [stores, setStores] = useState<Store[]>([]);
  const [selectedStudio, setSelectedStudio] = useState<number>(1);
  const [inventoryDate, setInventoryDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [activeCategory, setActiveCategory] = useState<InventoryCategoryKey>('canvas');
  const [items, setItems] = useState<InventoryRowItem[]>([]);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;
    Promise.all([
      api.getStores(),
      api.getInventoryItems(selectedStudio)
    ]).then(([st, invItems]) => {
      if (isMounted) {
        setStores(st);
        setItems(invItems);
        if (st.length > 0 && !selectedStudio) {
          setSelectedStudio(st[0].id_store);
        }
      }
    });
    return () => { isMounted = false; };
  }, [selectedStudio]);

  const categories: TabItem[] = [
    { id: 'canvas', label: 'Canvas Supplies', count: items.filter(i => i.category === 'canvas').length },
    { id: 'woodCutOut', label: 'Wood Cutouts', count: items.filter(i => i.category === 'woodCutOut').length },
    { id: 'paper', label: 'Paper & Drawing', count: items.filter(i => i.category === 'paper').length },
    { id: 'apparel', label: 'Aprons & Apparel', count: items.filter(i => i.category === 'apparel').length },
    { id: 'candleFragrance', label: 'Candle Fragrances', count: items.filter(i => i.category === 'candleFragrance').length },
    { id: 'easels', label: 'Easels & Hardware', count: items.filter(i => i.category === 'easels').length },
    { id: 'general', label: 'General Supplies', count: items.filter(i => i.category === 'general').length }
  ];

  const filteredItems = items.filter(i => i.category === activeCategory);

  const handleCountChange = (id: number, val: number) => {
    setItems(prev => prev.map(item => item.id_item === id ? { ...item, nPhysicalCount: val } : item));
  };

  const handleSave = async () => {
    setIsSubmitting(true);
    try {
      await api.submitInventoryCount(selectedStudio, inventoryDate, items);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3500);
    } catch (err) {
      console.error('Failed to submit inventory count:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Physical Inventory Count</h1>
          <p className={styles.subtitle}>
            Conduct studio stock audits across supplies, canvas boards, paints, and candle kits.
          </p>
        </div>
        <Button variant="primary" icon={<Save size={16} />} onClick={handleSave}>
          Submit Inventory Count
        </Button>
      </div>

      {savedSuccess && (
        <div className={styles.successBanner}>
          <CheckCircle2 size={18} />
          <span>Inventory count for {inventoryDate} saved successfully!</span>
        </div>
      )}

      {/* Controls Bar */}
      <Card noPadding>
        <div className={styles.controlsBar}>
          <div className={styles.controlGroup}>
            <label>Studio Branch</label>
            <select
              value={selectedStudio}
              onChange={e => setSelectedStudio(Number(e.target.value))}
            >
              {stores.map(s => (
                <option key={s.id_store} value={s.id_store}>{s.cstore}</option>
              ))}
            </select>
          </div>

          <div className={styles.controlGroup}>
            <label>Audit Date</label>
            <input
              type="date"
              value={inventoryDate}
              onChange={e => setInventoryDate(e.target.value)}
            />
          </div>
        </div>
      </Card>

      {/* Category Tabs */}
      <Tabs
        tabs={categories}
        activeTab={activeCategory}
        onChange={catId => setActiveCategory(catId as InventoryCategoryKey)}
      />

      {/* Inventory Table */}
      <Card noPadding>
        <div className={styles.tableResponsive}>
          <table className={styles.invTable}>
            <thead>
              <tr>
                <th>Item Description</th>
                <th style={{ width: '150px' }}>Unit Type</th>
                <th style={{ width: '150px', textAlign: 'center' }}>Expected Stock</th>
                <th style={{ width: '180px', textAlign: 'center' }}>Physical Count</th>
                <th style={{ width: '140px', textAlign: 'center' }}>Variance</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className={styles.empty}>
                    No items in this category for this studio branch.
                  </td>
                </tr>
              ) : (
                filteredItems.map(item => {
                  const variance = item.nPhysicalCount - item.nCurrentStock;
                  return (
                    <tr key={item.id_item}>
                      <td>
                        <div className={styles.itemTitle}>{item.cname}</div>
                        <div className={styles.itemSku}>SKU #{item.id_item}</div>
                      </td>
                      <td>
                        <Badge variant="neutral" size="sm">{item.cUnit}</Badge>
                      </td>
                      <td style={{ textAlign: 'center', fontWeight: 600, color: '#6B5C67' }}>
                        {item.nCurrentStock}
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <input
                          type="number"
                          min="0"
                          value={item.nPhysicalCount}
                          onChange={e => handleCountChange(item.id_item, Number(e.target.value))}
                          className={styles.countInput}
                        />
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <span className={`${styles.variance} ${variance < 0 ? styles['variance--negative'] : variance > 0 ? styles['variance--positive'] : ''}`}>
                          {variance > 0 ? `+${variance}` : variance}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
