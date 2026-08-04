import { useState } from 'react';
import { usePlacesStore } from '../store/placesStore';
import type { Place } from '../types';
import { PlaceForm, type PlaceFormValues } from '../components/PlaceForm';
import { PlacesMap } from '../components/PlacesMap';
import { Badge, Button, Card, EmptyState, Modal, SectionHeader, StarRating } from '../components/ui';

const statusColor: Record<string, string> = {
  considering: 'slate',
  toured: 'indigo',
  applied: 'amber',
  offer: 'purple',
  chosen: 'green',
  rejected: 'red',
};

const statusLabel: Record<string, string> = {
  considering: 'Considering',
  toured: 'Toured',
  applied: 'Applied',
  offer: 'Offer received',
  chosen: 'Chosen',
  rejected: 'Ruled out',
};

export default function PlacesPage() {
  const places = usePlacesStore((s) => s.places);
  const addPlace = usePlacesStore((s) => s.addPlace);
  const updatePlace = usePlacesStore((s) => s.updatePlace);
  const removePlace = usePlacesStore((s) => s.removePlace);

  const [tab, setTab] = useState<'list' | 'map'>('list');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Place | null>(null);

  function openAdd() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(place: Place) {
    setEditing(place);
    setModalOpen(true);
  }

  function handleSubmit(values: PlaceFormValues) {
    if (editing) {
      updatePlace(editing.id, values);
    } else {
      addPlace(values);
    }
    setModalOpen(false);
  }

  return (
    <div>
      <SectionHeader
        title="Potential Places"
        subtitle="Track every place you're considering, compare pros and cons, and see them on a map."
        action={<Button onClick={openAdd}>+ Add place</Button>}
      />

      <div className="flex gap-1 mb-4 border-b border-slate-200 dark:border-slate-800">
        {(['list', 'map'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
              tab === t
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            {t === 'list' ? 'List' : 'Map'}
          </button>
        ))}
      </div>

      {tab === 'map' ? (
        <PlacesMap places={places} />
      ) : places.length === 0 ? (
        <Card>
          <EmptyState icon="🏠" title="No places added yet" subtitle="Add the first place you're considering." />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {places.map((place) => (
            <Card key={place.id} className="p-4 flex flex-col gap-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{place.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {[place.address, place.city, place.state, place.zip].filter(Boolean).join(', ') || 'No address yet'}
                  </p>
                </div>
                <Badge color={statusColor[place.status]}>{statusLabel[place.status]}</Badge>
              </div>

              <StarRating value={place.rating} />

              {place.rentOrPrice && <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{place.rentOrPrice}</p>}

              {(place.contactName || place.contactPhone || place.contactEmail) && (
                <div className="text-xs text-slate-500 dark:text-slate-400 space-y-0.5">
                  {place.contactName && <p>👤 {place.contactName}</p>}
                  {place.contactPhone && <p>📞 {place.contactPhone}</p>}
                  {place.contactEmail && <p>✉️ {place.contactEmail}</p>}
                </div>
              )}

              {place.pros.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-green-600 dark:text-green-400">Pros</p>
                  <ul className="text-xs text-slate-600 dark:text-slate-300 list-disc list-inside">
                    {place.pros.map((pro, i) => (
                      <li key={i}>{pro}</li>
                    ))}
                  </ul>
                </div>
              )}
              {place.cons.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-red-600 dark:text-red-400">Cons</p>
                  <ul className="text-xs text-slate-600 dark:text-slate-300 list-disc list-inside">
                    {place.cons.map((con, i) => (
                      <li key={i}>{con}</li>
                    ))}
                  </ul>
                </div>
              )}

              {place.notes && <p className="text-xs italic text-slate-500 dark:text-slate-400">{place.notes}</p>}

              <div className="flex justify-end gap-2 mt-auto pt-2">
                <Button variant="secondary" onClick={() => openEdit(place)}>
                  Edit
                </Button>
                <Button variant="danger" onClick={() => removePlace(place.id)}>
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit place' : 'Add a place'}>
        <PlaceForm initial={editing ?? undefined} onSubmit={handleSubmit} onCancel={() => setModalOpen(false)} />
      </Modal>
    </div>
  );
}
