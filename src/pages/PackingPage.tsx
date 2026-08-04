import { useMemo, useState } from 'react';
import { usePackingStore } from '../store/packingStore';
import type { PackingBox } from '../types';
import { BoxForm, type BoxFormValues } from '../components/BoxForm';
import { Badge, Button, Card, EmptyState, Modal, ProgressBar, SectionHeader, Select } from '../components/ui';

function daysUntil(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dateStr);
  due.setHours(0, 0, 0, 0);
  return Math.round((due.getTime() - today.getTime()) / 86400000);
}

export default function PackingPage() {
  const boxes = usePackingStore((s) => s.boxes);
  const addBox = usePackingStore((s) => s.addBox);
  const updateBox = usePackingStore((s) => s.updateBox);
  const removeBox = usePackingStore((s) => s.removeBox);
  const togglePacked = usePackingStore((s) => s.togglePacked);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PackingBox | null>(null);
  const [roomFilter, setRoomFilter] = useState('all');

  const rooms = useMemo(() => Array.from(new Set(boxes.map((b) => b.room).filter(Boolean))).sort(), [boxes]);
  const filtered = roomFilter === 'all' ? boxes : boxes.filter((b) => b.room === roomFilter);

  const packedCount = boxes.filter((b) => b.packed).length;
  const progress = boxes.length ? (packedCount / boxes.length) * 100 : 0;

  const upcomingReminders = boxes
    .filter((b) => b.dueDate && !b.packed)
    .sort((a, b) => (a.dueDate! < b.dueDate! ? -1 : 1));

  function openAdd() {
    setEditing(null);
    setModalOpen(true);
  }
  function openEdit(box: PackingBox) {
    setEditing(box);
    setModalOpen(true);
  }
  function handleSubmit(values: BoxFormValues) {
    if (editing) updateBox(editing.id, values);
    else addBox(values);
    setModalOpen(false);
  }

  return (
    <div>
      <SectionHeader
        title="Packing"
        subtitle="Organize boxes by room, track what's packed, and set reminders."
        action={<Button onClick={openAdd}>+ Add box</Button>}
      />

      <Card className="p-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            {packedCount} / {boxes.length} boxes packed
          </p>
          <p className="text-sm text-slate-500">{Math.round(progress)}%</p>
        </div>
        <ProgressBar value={progress} />
      </Card>

      {upcomingReminders.length > 0 && (
        <Card className="p-4 mb-4 border-amber-200 dark:border-amber-900">
          <p className="text-sm font-semibold text-amber-700 dark:text-amber-400 mb-2">Upcoming packing reminders</p>
          <ul className="space-y-1">
            {upcomingReminders.slice(0, 5).map((b) => {
              const d = daysUntil(b.dueDate!);
              return (
                <li key={b.id} className="text-sm flex items-center justify-between gap-2">
                  <span className="text-slate-700 dark:text-slate-200">
                    {b.label} {b.room && <span className="text-slate-400">({b.room})</span>}
                  </span>
                  <Badge color={d < 0 ? 'red' : d <= 3 ? 'amber' : 'slate'}>
                    {d < 0 ? `${Math.abs(d)}d overdue` : d === 0 ? 'Due today' : `in ${d}d`}
                  </Badge>
                </li>
              );
            })}
          </ul>
        </Card>
      )}

      {rooms.length > 0 && (
        <div className="mb-4 max-w-xs">
          <Select value={roomFilter} onChange={(e) => setRoomFilter(e.target.value)}>
            <option value="all">All rooms</option>
            {rooms.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </Select>
        </div>
      )}

      {boxes.length === 0 ? (
        <Card>
          <EmptyState icon="📦" title="No boxes yet" subtitle="Add your first box to start tracking your packing." />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((box) => (
            <Card key={box.id} className={`p-4 flex flex-col gap-2 ${box.packed ? 'opacity-60' : ''}`}>
              <div className="flex items-start justify-between gap-2">
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={box.packed}
                    onChange={() => togglePacked(box.id)}
                    className="mt-1"
                  />
                  <div>
                    <h3 className={`font-semibold text-slate-900 dark:text-white ${box.packed ? 'line-through' : ''}`}>
                      {box.label}
                    </h3>
                    {box.room && <p className="text-xs text-slate-500 dark:text-slate-400">{box.room}</p>}
                  </div>
                </label>
                {box.fragile && <Badge color="red">Fragile</Badge>}
              </div>

              {box.items.length > 0 && (
                <ul className="text-xs text-slate-600 dark:text-slate-300 list-disc list-inside">
                  {box.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}

              {box.dueDate && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  📅 {new Date(box.dueDate).toLocaleDateString()}
                </p>
              )}
              {box.notes && <p className="text-xs italic text-slate-500 dark:text-slate-400">{box.notes}</p>}

              <div className="flex justify-end gap-2 mt-auto pt-2">
                <Button variant="secondary" onClick={() => openEdit(box)}>
                  Edit
                </Button>
                <Button variant="danger" onClick={() => removeBox(box.id)}>
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit box' : 'Add a box'}>
        <BoxForm initial={editing ?? undefined} onSubmit={handleSubmit} onCancel={() => setModalOpen(false)} />
      </Modal>
    </div>
  );
}
