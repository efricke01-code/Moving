import { useState } from 'react';
import { useBudgetStore } from '../store/budgetStore';
import type { BudgetExpense, BudgetOption } from '../types';
import { ExpenseForm, type ExpenseFormValues, OptionForm, type OptionFormValues } from '../components/BudgetForms';
import { Badge, Button, Card, EmptyState, Input, Modal, SectionHeader } from '../components/ui';

function currency(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

export default function BudgetPage() {
  const options = useBudgetStore((s) => s.options);
  const expenses = useBudgetStore((s) => s.expenses);
  const totalBudget = useBudgetStore((s) => s.totalBudget);
  const setTotalBudget = useBudgetStore((s) => s.setTotalBudget);
  const addOption = useBudgetStore((s) => s.addOption);
  const updateOption = useBudgetStore((s) => s.updateOption);
  const removeOption = useBudgetStore((s) => s.removeOption);
  const selectOption = useBudgetStore((s) => s.selectOption);
  const addExpense = useBudgetStore((s) => s.addExpense);
  const updateExpense = useBudgetStore((s) => s.updateExpense);
  const removeExpense = useBudgetStore((s) => s.removeExpense);

  const [optionModalOpen, setOptionModalOpen] = useState(false);
  const [editingOption, setEditingOption] = useState<BudgetOption | null>(null);
  const [expenseModalOpen, setExpenseModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<BudgetExpense | null>(null);

  const selected = options.find((o) => o.selected);
  const expensesEstimatedTotal = expenses.reduce((sum, e) => sum + e.estimated, 0);
  const expensesActualTotal = expenses.reduce((sum, e) => sum + e.actual, 0);
  const totalEstimated = (selected?.estimate ?? 0) + expensesEstimatedTotal;
  const totalActual = (selected?.estimate ?? 0) + expensesActualTotal;
  const remaining = totalBudget - totalEstimated;

  function handleOptionSubmit(values: OptionFormValues) {
    if (editingOption) updateOption(editingOption.id, values);
    else addOption({ ...values, selected: options.length === 0 });
    setOptionModalOpen(false);
  }
  function handleExpenseSubmit(values: ExpenseFormValues) {
    if (editingExpense) updateExpense(editingExpense.id, values);
    else addExpense(values);
    setExpenseModalOpen(false);
  }

  return (
    <div>
      <SectionHeader
        title="Budget"
        subtitle="Compare moving companies vs. doing it yourself, and track every expense."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Total budget</p>
          <Input
            type="number"
            min="0"
            step="0.01"
            value={totalBudget}
            onChange={(e) => setTotalBudget(parseFloat(e.target.value) || 0)}
            className="text-lg font-semibold"
          />
        </Card>
        <Card className="p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Estimated total</p>
          <p className="text-lg font-semibold text-slate-900 dark:text-white">{currency(totalEstimated)}</p>
          <p className="text-xs text-slate-400">{selected ? selected.name : 'No moving option selected'} + expenses</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Actual spent</p>
          <p className="text-lg font-semibold text-slate-900 dark:text-white">{currency(totalActual)}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Remaining vs. budget</p>
          <p className={`text-lg font-semibold ${remaining < 0 ? 'text-red-500' : 'text-green-600 dark:text-green-400'}`}>
            {currency(remaining)}
          </p>
        </Card>
      </div>

      <SectionHeader title="Moving company vs. DIY" action={<Button onClick={() => { setEditingOption(null); setOptionModalOpen(true); }}>+ Add option</Button>} />
      {options.length === 0 ? (
        <Card className="mb-6">
          <EmptyState icon="🚛" title="No options yet" subtitle="Add moving company quotes and a DIY estimate to compare." />
        </Card>
      ) : (
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="text-left text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <th className="py-2 pr-2">Selected</th>
                <th className="py-2 pr-2">Name</th>
                <th className="py-2 pr-2">Type</th>
                <th className="py-2 pr-2">Estimate</th>
                <th className="py-2 pr-2">Deposit</th>
                <th className="py-2 pr-2">Notes</th>
                <th className="py-2 pr-2"></th>
              </tr>
            </thead>
            <tbody>
              {options.map((opt) => (
                <tr key={opt.id} className="border-b border-slate-100 dark:border-slate-800/60">
                  <td className="py-2 pr-2">
                    <input type="radio" name="selectedOption" checked={opt.selected} onChange={() => selectOption(opt.id)} />
                  </td>
                  <td className="py-2 pr-2 font-medium text-slate-800 dark:text-slate-100">{opt.name}</td>
                  <td className="py-2 pr-2">
                    <Badge color={opt.type === 'diy' ? 'indigo' : 'purple'}>{opt.type === 'diy' ? 'DIY' : 'Moving company'}</Badge>
                  </td>
                  <td className="py-2 pr-2">{currency(opt.estimate)}</td>
                  <td className="py-2 pr-2">{currency(opt.deposit)}</td>
                  <td className="py-2 pr-2 text-xs text-slate-500 max-w-[200px] truncate">{opt.notes}</td>
                  <td className="py-2 pr-2 whitespace-nowrap">
                    <Button variant="secondary" onClick={() => { setEditingOption(opt); setOptionModalOpen(true); }}>
                      Edit
                    </Button>{' '}
                    <Button variant="danger" onClick={() => removeOption(opt.id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <SectionHeader title="Expenses" action={<Button onClick={() => { setEditingExpense(null); setExpenseModalOpen(true); }}>+ Add expense</Button>} />
      {expenses.length === 0 ? (
        <Card>
          <EmptyState icon="🧾" title="No expenses yet" subtitle="Track boxes, tape, storage, tips, and everything else." />
        </Card>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="text-left text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <th className="py-2 pr-2">Category</th>
                <th className="py-2 pr-2">Description</th>
                <th className="py-2 pr-2">Estimated</th>
                <th className="py-2 pr-2">Actual</th>
                <th className="py-2 pr-2">Paid</th>
                <th className="py-2 pr-2"></th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((exp) => (
                <tr key={exp.id} className="border-b border-slate-100 dark:border-slate-800/60">
                  <td className="py-2 pr-2 font-medium text-slate-800 dark:text-slate-100">{exp.category}</td>
                  <td className="py-2 pr-2 text-slate-600 dark:text-slate-300">{exp.description}</td>
                  <td className="py-2 pr-2">{currency(exp.estimated)}</td>
                  <td className="py-2 pr-2">{currency(exp.actual)}</td>
                  <td className="py-2 pr-2">
                    <input type="checkbox" checked={exp.paid} onChange={(e) => updateExpense(exp.id, { paid: e.target.checked })} />
                  </td>
                  <td className="py-2 pr-2 whitespace-nowrap">
                    <Button variant="secondary" onClick={() => { setEditingExpense(exp); setExpenseModalOpen(true); }}>
                      Edit
                    </Button>{' '}
                    <Button variant="danger" onClick={() => removeExpense(exp.id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="font-semibold text-slate-700 dark:text-slate-200">
                <td className="py-2 pr-2" colSpan={2}>
                  Total
                </td>
                <td className="py-2 pr-2">{currency(expensesEstimatedTotal)}</td>
                <td className="py-2 pr-2">{currency(expensesActualTotal)}</td>
                <td colSpan={2}></td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}

      <Modal open={optionModalOpen} onClose={() => setOptionModalOpen(false)} title={editingOption ? 'Edit option' : 'Add moving option'}>
        <OptionForm initial={editingOption ?? undefined} onSubmit={handleOptionSubmit} onCancel={() => setOptionModalOpen(false)} />
      </Modal>
      <Modal open={expenseModalOpen} onClose={() => setExpenseModalOpen(false)} title={editingExpense ? 'Edit expense' : 'Add expense'}>
        <ExpenseForm initial={editingExpense ?? undefined} onSubmit={handleExpenseSubmit} onCancel={() => setExpenseModalOpen(false)} />
      </Modal>
    </div>
  );
}
