'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { CATEGORIES } from '@/data/mockData';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';

const defaultForm = {
  description: '',
  amount: '',
  type: 'expense',
  category: 'food',
  date: new Date().toISOString().split('T')[0],
  merchant: '',
};

export default function TxnForm({ isOpen, onClose, editTxn = null }) {
  const { actions } = useApp();
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editTxn) {
      setForm({
        description: editTxn.description,
        amount: String(editTxn.amount),
        type: editTxn.type,
        category: editTxn.category,
        date: editTxn.date,
        merchant: editTxn.merchant,
      });
    } else {
      setForm(defaultForm);
    }
    setErrors({});
  }, [editTxn, isOpen]);

  const validate = () => {
    const errs = {};
    if (!form.description.trim()) errs.description = 'Required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
      errs.amount = 'Enter a valid amount';
    if (!form.merchant.trim()) errs.merchant = 'Required';
    if (!form.date) errs.date = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      ...form,
      amount: Number(form.amount),
    };

    if (editTxn) {
      actions.editTransaction({ ...payload, id: editTxn.id });
    } else {
      actions.addTransaction(payload);
    }

    onClose();
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editTxn ? 'Edit Transaction' : 'Add Transaction'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Description */}
        <div>
          <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
            Description
          </label>
          <input
            type="text"
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            className="input-field"
            placeholder="e.g. Grocery Shopping"
            id="form-description"
          />
          {errors.description && (
            <p className="text-xs text-[#f43f5e] mt-1">{errors.description}</p>
          )}
        </div>

        {/* Amount + Type  */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
              Amount (Rs. )
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={form.amount}
              onChange={(e) => handleChange('amount', e.target.value)}
              className="input-field"
              placeholder="0.00"
              id="form-amount"
            />
            {errors.amount && (
              <p className="text-xs text-[#f43f5e] mt-1">{errors.amount}</p>
            )}
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
              Type
            </label>
            <select
              value={form.type}
              onChange={(e) => handleChange('type', e.target.value)}
              className="select-field w-full"
              id="form-type"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
        </div>

        {/* Category + Date  */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="select-field w-full"
              id="form-category"
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icon} {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
              Date
            </label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => handleChange('date', e.target.value)}
              className="input-field"
              id="form-date"
            />
            {errors.date && (
              <p className="text-xs text-[#f43f5e] mt-1">{errors.date}</p>
            )}
          </div>
        </div>

        {/* Merchant */}
        <div>
          <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
            Merchant
          </label>
          <input
            type="text"
            value={form.merchant}
            onChange={(e) => handleChange('merchant', e.target.value)}
            className="input-field"
            placeholder="e.g. Whole Foods"
            id="form-merchant"
          />
          {errors.merchant && (
            <p className="text-xs text-[#f43f5e] mt-1">{errors.merchant}</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            {editTxn ? 'Save Changes' : 'Add Transaction'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
