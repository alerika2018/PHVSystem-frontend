import React, { useState, useEffect } from 'react';
import { DollarSign, FileSpreadsheet, Send, Calendar, CheckCircle, Clock, Sparkles } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { DataTable, Column } from '../../components/common/DataTable';
import { api } from '../../services/api';
import { PayrollRow } from '../../types';
import styles from './PayrollPage.module.scss';

export const PayrollPage: React.FC = () => {
  const [initDate, setInitDate] = useState('2026-11-01');
  const [endDate, setEndDate] = useState('2026-11-15');
  const [payrollRows, setPayrollRows] = useState<PayrollRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const fetchPayroll = () => {
    setLoading(true);
    api.getPayrollReport(initDate, endDate).then(data => {
      setPayrollRows(data);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchPayroll();
  }, [initDate, endDate]);

  const totalPayout = payrollRows.reduce((acc, r) => acc + r.totalPayment, 0);
  const totalHours = payrollRows.reduce((acc, r) => acc + r.totalHours, 0);
  const totalBonuses = payrollRows.reduce((acc, r) => acc + r.bonuses, 0);

  const columns: Column<PayrollRow>[] = [
    {
      header: 'Artist Name',
      accessor: 'artistName',
      sortable: true,
      render: r => (
        <div>
          <div style={{ fontWeight: 700, color: '#22121E' }}>{r.artistName}</div>
          <div style={{ fontSize: '0.75rem', color: '#6B5C67' }}>Artist ID #{r.id_artist}</div>
        </div>
      )
    },
    {
      header: 'Regular Hrs',
      accessor: 'regularHours',
      align: 'center',
      render: r => <span>{r.regularHours.toFixed(1)}</span>
    },
    {
      header: 'Offsite Hrs',
      accessor: 'offsiteHours',
      align: 'center',
      render: r => <span>{r.offsiteHours.toFixed(1)}</span>
    },
    {
      header: 'Total Hrs',
      accessor: 'totalHours',
      sortable: true,
      align: 'center',
      render: r => <strong>{r.totalHours.toFixed(1)}</strong>
    },
    {
      header: 'Hourly Rate',
      accessor: 'hourlyRate',
      align: 'right',
      render: r => <span>${r.hourlyRate.toFixed(2)}</span>
    },
    {
      header: 'Class Pay',
      accessor: 'classPayment',
      align: 'right',
      render: r => <span>${r.classPayment.toFixed(2)}</span>
    },
    {
      header: 'Bonuses',
      accessor: 'bonuses',
      align: 'right',
      render: r => (
        <span style={{ color: r.bonuses > 0 ? '#2E7D32' : 'inherit', fontWeight: r.bonuses > 0 ? 600 : 400 }}>
          ${r.bonuses.toFixed(2)}
        </span>
      )
    },
    {
      header: 'Total Payout',
      accessor: 'totalPayment',
      sortable: true,
      align: 'right',
      render: r => (
        <span style={{ fontWeight: 800, color: '#7C2855', fontSize: '0.95rem' }}>
          ${r.totalPayment.toFixed(2)}
        </span>
      )
    },
    {
      header: 'Status',
      accessor: 'bPaid',
      align: 'center',
      render: r => (
        <Badge variant={r.bPaid ? 'success' : 'warning'} size="sm">
          {r.bPaid ? 'Paid' : 'Pending'}
        </Badge>
      )
    }
  ];

  const handleExportExcel = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setSuccessMsg(`Generated Excel Payroll report: Payroll-${initDate.replace(/-/g, '')}-${endDate.replace(/-/g, '')}.xlsx`);
    }, 700);
  };

  const handleSendPdfs = () => {
    setSuccessMsg('PDF paystubs generated and scheduled for email delivery to artists.');
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Payroll & Compensation</h1>
          <p className={styles.subtitle}>
            Calculate instructor earnings, off-site bonuses, and generate formatted paystubs and Excel exports.
          </p>
        </div>
        <div className={styles.headerActions}>
          <Button 
            variant="secondary" 
            icon={<FileSpreadsheet size={16} />}
            onClick={handleExportExcel}
            isLoading={isExporting}
          >
            Export to Excel
          </Button>
          <Button 
            variant="primary" 
            icon={<Send size={16} />}
            onClick={handleSendPdfs}
          >
            Email PDF Paystubs
          </Button>
        </div>
      </div>

      {successMsg && (
        <div className={styles.alert}>
          <CheckCircle size={18} />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Date Filter Card */}
      <Card noPadding>
        <div className={styles.filterBar}>
          <div className={styles.dateInputs}>
            <div className={styles.dateField}>
              <label>Payroll Period Start</label>
              <input
                type="date"
                value={initDate}
                onChange={e => setInitDate(e.target.value)}
              />
            </div>
            <div className={styles.dateField}>
              <label>Payroll Period End</label>
              <input
                type="date"
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
              />
            </div>
            <Button variant="outline" size="sm" style={{ alignSelf: 'flex-end' }} onClick={fetchPayroll}>
              Calculate & Refresh
            </Button>
          </div>
        </div>
      </Card>

      {/* Summary KPI Cards */}
      <div className={styles.summaryGrid}>
        <div className={styles.sumCard}>
          <span className={styles.sumLabel}>Total Gross Payroll</span>
          <span className={styles.sumValue}>${totalPayout.toFixed(2)}</span>
          <span className={styles.sumSub}>{payrollRows.length} active artists</span>
        </div>
        <div className={styles.sumCard}>
          <span className={styles.sumLabel}>Total Instructor Hours</span>
          <span className={styles.sumValue}>{totalHours.toFixed(1)} hrs</span>
          <span className={styles.sumSub}>Regular + Offsite combined</span>
        </div>
        <div className={styles.sumCard}>
          <span className={styles.sumLabel}>Total Awarded Bonuses</span>
          <span className={styles.sumValue}>${totalBonuses.toFixed(2)}</span>
          <span className={styles.sumSub}>Sales & performance bonuses</span>
        </div>
      </div>

      {/* Main Table */}
      <DataTable
        columns={columns}
        data={payrollRows}
        keyField="id_artist"
        searchPlaceholder="Search artist name or payout amount..."
        searchableFields={['artistName']}
      />
    </div>
  );
};
