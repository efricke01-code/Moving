import { useState } from 'react';
import type { BudgetExpense, BudgetOption, BudgetOptionType } from '../types';
import { Button, Input, Label, Select, TextArea } from './ui';

export type OptionFormValues = Omit<BudgetOption, 'id' | 'createdAt' | 'selected'>;

export function OptionForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: BudgetOption;
  onSubmit: (values: OptionFormValues) => void;
  onCancel: () => void;
}) {
  const [values, setValues] = useState<OptionFormValues>(
    initial
      ? { name: initial.name, type: initial.type, estimate: initial.estimate, deposit: initial.deposit, notes: initial.notes }
      : { name: '', type: 'moving_company', estimate: 0, deposit: 0, notes: '' },
  );

  function update<K extends keyof OptionFormValues>(key: K, value: OptionFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  return (
    <div className="space-y-4">
      <div>
        <Label>Name</Label>
        <Input value={values.name} onChange={(e) => update('name', e.target.value)} placeholder="e.g. ABC Movers or Rent a truck (DIY)" autoFocus />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <Label>Type</Label>
          <Select value={values.type} onChange={(e) => update('type', e.target.value as BudgetOptionType)}>
            <option value="moving_company">Moving company</option>
            <option value="diy">DIY</option>
          </Select>
        </div>
        <div>
          <Label>Total estimate ($)</Label>
          <Input type="number" min="0" step="0.01" value={values.estimate} onChange={(e) => update('estimate', parseFloat(e.target.value) || 0)} />
        </div>
        <div>
          <Label>Deposit ($)</Label>
          <Input type="number" min="0" step="0.01" value={values.deposit} onChange={(e) => update('deposit', parseFloat(e.target.value) || 0)} />
        </div>
      </div>
      <div>
        <Label>Notes</Label>
        <TextArea rows={3} value={values.notes} onChange={(e) => update('notes', e.target.value)} placeholder="Truck size, insurance, availability, quote details..." />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          onClick={() => {
            if (!values.name.trim()) return;
            onSubmit(values);
          }}
        >
          {initial ? 'Save changes' : 'Add option'}
        </Button>
      </div>
    </div>
  );
}

export type ExpenseFormValues = Omit<BudgetExpense, 'id' | 'createdAt'>;

export function ExpenseForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: BudgetExpense;
  onSubmit: (values: ExpenseFormValues) => void;
  onCancel: () => void;
}) {
  const [values, setValues] = useState<ExpenseFormValues>(
    initial
      ? { category: initial.category, description: initial.description, estimated: initial.estimated, actual: initial.actual, paid: initial.paid }
      : { category: '', description: '', estimated: 0, actual: 0, paid: false },
  );

  function update<K extends keyof ExpenseFormValues>(key: K, value: ExpenseFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Category</Label>
          <Input value={values.category} onChange={(e) => update('category', e.target.value)} placeholder="Supplies, Storage, Truck rental..." autoFocus />
        </div>
        <div>
          <Label>Description</Label>
          <Input value={values.description} onChange={(e) => update('description', e.target.value)} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Estimated ($)</Label>
          <Input type="number" min="0" step="0.01" value={values.estimated} onChange={(e) => update('estimated', parseFloat(e.target.value) || 0)} />
        </div>
        <div>
          <Label>Actual ($)</Label>
          <Input type="number" min="0" step="0.01" value={values.actual} onChange={(e) => update('actual', parseFloat(e.target.value) || 0)} />
        </div>
      </div>
      <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
        <input type="checkbox" checked={values.paid} onChange={(e) => update('paid', e.target.checked)} />
        Paid
      </label>
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          onClick={() => {
            if (!values.category.trim()) return;
            onSubmit(values);
          }}
        >
          {initial ? 'Save changes' : 'Add expense'}
        </Button>
      </div>
    </div>
  );
}
