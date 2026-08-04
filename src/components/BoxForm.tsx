import { useState } from 'react';
import type { PackingBox } from '../types';
import { Button, Input, Label, TextArea } from './ui';

export type BoxFormValues = Omit<PackingBox, 'id' | 'createdAt'>;

const emptyValues: BoxFormValues = {
  label: '',
  room: '',
  items: [],
  packed: false,
  fragile: false,
  dueDate: null,
  notes: '',
};

export function BoxForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: PackingBox;
  onSubmit: (values: BoxFormValues) => void;
  onCancel: () => void;
}) {
  const [values, setValues] = useState<BoxFormValues>(
    initial
      ? {
          label: initial.label,
          room: initial.room,
          items: initial.items,
          packed: initial.packed,
          fragile: initial.fragile,
          dueDate: initial.dueDate,
          notes: initial.notes,
        }
      : emptyValues,
  );
  const [itemsText, setItemsText] = useState(initial?.items.join('\n') ?? '');

  function update<K extends keyof BoxFormValues>(key: K, value: BoxFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function handleSubmit() {
    if (!values.label.trim()) return;
    onSubmit({
      ...values,
      items: itemsText.split('\n').map((s) => s.trim()).filter(Boolean),
    });
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Box label</Label>
          <Input value={values.label} onChange={(e) => update('label', e.target.value)} placeholder="Kitchen #1" autoFocus />
        </div>
        <div>
          <Label>Room</Label>
          <Input value={values.room} onChange={(e) => update('room', e.target.value)} placeholder="Kitchen" />
        </div>
      </div>

      <div>
        <Label>Items (one per line)</Label>
        <TextArea rows={4} value={itemsText} onChange={(e) => setItemsText(e.target.value)} placeholder="Plates&#10;Mugs&#10;Toaster" />
      </div>

      <div className="grid grid-cols-2 gap-3 items-end">
        <div>
          <Label>Reminder / due date</Label>
          <Input type="date" value={values.dueDate ?? ''} onChange={(e) => update('dueDate', e.target.value || null)} />
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 mb-1.5">
          <input type="checkbox" checked={values.fragile} onChange={(e) => update('fragile', e.target.checked)} />
          Fragile
        </label>
      </div>

      <div>
        <Label>Notes</Label>
        <TextArea rows={2} value={values.notes} onChange={(e) => update('notes', e.target.value)} />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={handleSubmit}>{initial ? 'Save changes' : 'Add box'}</Button>
      </div>
    </div>
  );
}
