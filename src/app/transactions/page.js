'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import TxnSearch from '@/components/transactions/TxnSearch';
import TxnFilters from '@/components/transactions/TxnFilters';
import TxnTable from '@/components/transactions/TxnTable';
import TxnForm from '@/components/transactions/TxnForm';
import Button from '@/components/ui/Button';
import { Plus } from 'lucide-react';
import { exportToCSV } from '@/data/export';

export default function TransactionsPage() {
  const { state } = useApp();

  const isAdmin = state.role === 'admin';

  const [formOpen, setFormOpen] = useState(false);
  const [selectedTxn, setSelectedTxn] = useState(null);

//Open the modal for ediitng 
  const handleEdit = (txn) => {
    setSelectedTxn(txn);
    setFormOpen(true);
  };

//Close the modal and change the state
  const handleClose = () => {
    setFormOpen(false);
    setSelectedTxn(null);
  };

//Open an empty form for adding
  const handleAdd = () => {
    setSelectedTxn(null);
    setFormOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-[var(--text-primary)]">
            Transactions
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Track and manage your expenses and income
          </p>
        </div>

        {isAdmin && (
          <div className="flex items-center gap-2">
           {/* Button to add a transaction in admin mode */}
            <Button
              onClick={handleAdd}
              className="gap-1.5 transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] shadow-sm hover:shadow-md"
            >
              <Plus size={16} />
              Add Transaction
            </Button>
            {/* Button to export csv for all transactions in admin mode */}
            <Button
              onClick={() => exportToCSV(state.transactions)}
              variant="secondary"
              className="transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] shadow-sm hover:shadow-md"
            >
              Export CSV
            </Button>
          </div>
        )}
        
      </div>

      {/* search + filters */}
      <div className="space-y-3">
        <TxnSearch />
        <TxnFilters />
      </div>

      {/* table */}
      <TxnTable onEdit={handleEdit} />

      {/* modal */}
      {isAdmin && (
        <TxnForm
          isOpen={formOpen}
          onClose={handleClose}
          editTxn={selectedTxn}
        />
      )}
    </div>
  );
}