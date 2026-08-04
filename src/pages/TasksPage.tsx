import { useMemo, useState } from 'react';
import { useTasksStore } from '../store/tasksStore';
import type { ForgottenTask, ForgottenTaskCategory } from '../types';
import { Badge, Button, Card, Input, Label, Modal, SectionHeader, Select } from '../components/ui';

const categories: ForgottenTaskCategory[] = [
  'Mail & Address',
  'Utilities & Services',
  'Government & Legal',
  'Finance & Billing',
  'Health & Records',
  'Home & Landlord',
  'Household & Misc',
];

function daysUntil(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dateStr);
  due.setHours(0, 0, 0, 0);
  return Math.round((due.getTime() - today.getTime()) / 86400000);
}

function AddTaskForm({ onSubmit, onCancel }: { onSubmit: (t: { title: string; category: ForgottenTaskCategory; dueDate: string | null }) => void; onCancel: () => void }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ForgottenTaskCategory>('Household & Misc');
  const [dueDate, setDueDate] = useState('');

  return (
    <div className="space-y-4">
      <div>
        <Label>Task</Label>
        <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Cancel storage unit" autoFocus />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Category</Label>
          <Select value={category} onChange={(e) => setCategory(e.target.value as ForgottenTaskCategory)}>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label>Due date</Label>
          <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          onClick={() => {
            if (!title.trim()) return;
            onSubmit({ title, category, dueDate: dueDate || null });
          }}
        >
          Add task
        </Button>
      </div>
    </div>
  );
}

export default function TasksPage() {
  const tasks = useTasksStore((s) => s.tasks);
  const addTask = useTasksStore((s) => s.addTask);
  const updateTask = useTasksStore((s) => s.updateTask);
  const removeTask = useTasksStore((s) => s.removeTask);
  const toggleDone = useTasksStore((s) => s.toggleDone);

  const [modalOpen, setModalOpen] = useState(false);
  const [hideDone, setHideDone] = useState(false);

  const doneCount = tasks.filter((t) => t.done).length;

  const grouped = useMemo(() => {
    const map = new Map<ForgottenTaskCategory, ForgottenTask[]>();
    for (const cat of categories) map.set(cat, []);
    for (const t of tasks) {
      if (hideDone && t.done) continue;
      if (!map.has(t.category)) map.set(t.category, []);
      map.get(t.category)!.push(t);
    }
    return map;
  }, [tasks, hideDone]);

  return (
    <div>
      <SectionHeader
        title="Don't Forget"
        subtitle="Commonly overlooked moving tasks — address changes, legal, utilities, and more."
        action={<Button onClick={() => setModalOpen(true)}>+ Add task</Button>}
      />

      <Card className="p-4 mb-4 flex items-center justify-between">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {doneCount} / {tasks.length} completed
        </p>
        <label className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <input type="checkbox" checked={hideDone} onChange={(e) => setHideDone(e.target.checked)} />
          Hide completed
        </label>
      </Card>

      <div className="space-y-6">
        {categories
          .filter((cat) => (grouped.get(cat) ?? []).length > 0)
          .map((cat) => (
            <div key={cat}>
              <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">{cat}</h3>
              <Card className="divide-y divide-slate-100 dark:divide-slate-800">
                {(grouped.get(cat) ?? []).map((task) => {
                  const overdue = task.dueDate && !task.done && daysUntil(task.dueDate) < 0;
                  const soon = task.dueDate && !task.done && daysUntil(task.dueDate) >= 0 && daysUntil(task.dueDate) <= 7;
                  return (
                    <div key={task.id} className="flex items-center gap-3 px-4 py-2.5">
                      <input type="checkbox" checked={task.done} onChange={() => toggleDone(task.id)} className="shrink-0" />
                      <span className={`flex-1 min-w-0 text-sm ${task.done ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-200'}`}>
                        {task.title}
                      </span>
                      {task.dueDate && (
                        <Badge color={overdue ? 'red' : soon ? 'amber' : 'slate'}>
                          <span className="sm:hidden">{new Date(task.dueDate).toLocaleDateString()}</span>
                          <span className="hidden sm:inline">{overdue ? 'Overdue' : soon ? 'Due soon' : 'Scheduled'}</span>
                        </Badge>
                      )}
                      <div className="w-36 shrink-0 hidden sm:block">
                        <Input
                          type="date"
                          value={task.dueDate ?? ''}
                          onChange={(e) => updateTask(task.id, { dueDate: e.target.value || null })}
                        />
                      </div>
                      {task.custom && (
                        <Button variant="danger" onClick={() => removeTask(task.id)}>
                          Delete
                        </Button>
                      )}
                    </div>
                  );
                })}
              </Card>
            </div>
          ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add a task">
        <AddTaskForm
          onSubmit={(t) => {
            addTask({ ...t, done: false, notes: '', custom: true });
            setModalOpen(false);
          }}
          onCancel={() => setModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
