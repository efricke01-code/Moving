import { useState } from 'react';
import type { Place, PlaceStatus } from '../types';
import { Button, Input, Label, Select, StarRating, TextArea } from './ui';
import { geocodeAddress } from '../lib/geocode';

export type PlaceFormValues = Omit<Place, 'id' | 'createdAt'>;

const emptyValues: PlaceFormValues = {
  name: '',
  address: '',
  city: '',
  state: '',
  zip: '',
  lat: null,
  lng: null,
  contactName: '',
  contactPhone: '',
  contactEmail: '',
  rentOrPrice: '',
  status: 'considering',
  pros: [],
  cons: [],
  rating: 0,
  notes: '',
};

const statusOptions: { value: PlaceStatus; label: string }[] = [
  { value: 'considering', label: 'Considering' },
  { value: 'toured', label: 'Toured' },
  { value: 'applied', label: 'Applied' },
  { value: 'offer', label: 'Offer received' },
  { value: 'chosen', label: 'Chosen ✓' },
  { value: 'rejected', label: 'Ruled out' },
];

export function PlaceForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: Place;
  onSubmit: (values: PlaceFormValues) => void;
  onCancel: () => void;
}) {
  const [values, setValues] = useState<PlaceFormValues>(
    initial
      ? {
          name: initial.name,
          address: initial.address,
          city: initial.city,
          state: initial.state,
          zip: initial.zip,
          lat: initial.lat,
          lng: initial.lng,
          contactName: initial.contactName,
          contactPhone: initial.contactPhone,
          contactEmail: initial.contactEmail,
          rentOrPrice: initial.rentOrPrice,
          status: initial.status,
          pros: initial.pros,
          cons: initial.cons,
          rating: initial.rating,
          notes: initial.notes,
        }
      : emptyValues,
  );
  const [prosText, setProsText] = useState(initial?.pros.join('\n') ?? '');
  const [consText, setConsText] = useState(initial?.cons.join('\n') ?? '');
  const [geocoding, setGeocoding] = useState(false);
  const [geocodeError, setGeocodeError] = useState<string | null>(null);

  function update<K extends keyof PlaceFormValues>(key: K, value: PlaceFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function handleGeocode() {
    const fullAddress = [values.address, values.city, values.state, values.zip].filter(Boolean).join(', ');
    if (!fullAddress) {
      setGeocodeError('Enter an address first');
      return;
    }
    setGeocoding(true);
    setGeocodeError(null);
    try {
      const result = await geocodeAddress(fullAddress);
      if (result) {
        update('lat', result.lat);
        update('lng', result.lng);
      } else {
        setGeocodeError('No match found — try adjusting the address or enter coordinates manually');
      }
    } catch {
      setGeocodeError('Lookup failed — check your connection or enter coordinates manually');
    } finally {
      setGeocoding(false);
    }
  }

  function handleSubmit() {
    if (!values.name.trim()) return;
    onSubmit({
      ...values,
      pros: prosText.split('\n').map((s) => s.trim()).filter(Boolean),
      cons: consText.split('\n').map((s) => s.trim()).filter(Boolean),
    });
  }

  return (
    <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
      <div>
        <Label>Place name</Label>
        <Input
          value={values.name}
          onChange={(e) => update('name', e.target.value)}
          placeholder="e.g. Maple Street Apartments"
          autoFocus
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Status</Label>
          <Select value={values.status} onChange={(e) => update('status', e.target.value as PlaceStatus)}>
            {statusOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label>Rent / price</Label>
          <Input value={values.rentOrPrice} onChange={(e) => update('rentOrPrice', e.target.value)} placeholder="$1,800/mo" />
        </div>
      </div>

      <div>
        <Label>Street address</Label>
        <Input value={values.address} onChange={(e) => update('address', e.target.value)} placeholder="123 Main St" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <Label>City</Label>
          <Input value={values.city} onChange={(e) => update('city', e.target.value)} placeholder="Austin" />
        </div>
        <div>
          <Label>State</Label>
          <Input value={values.state} onChange={(e) => update('state', e.target.value)} placeholder="TX" />
        </div>
        <div>
          <Label>Zip</Label>
          <Input value={values.zip} onChange={(e) => update('zip', e.target.value)} placeholder="78701" />
        </div>
      </div>

      <div className="flex items-end gap-2">
        <div className="flex-1">
          <Label>Map coordinates</Label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              step="any"
              placeholder="Latitude"
              value={values.lat ?? ''}
              onChange={(e) => update('lat', e.target.value === '' ? null : parseFloat(e.target.value))}
            />
            <Input
              type="number"
              step="any"
              placeholder="Longitude"
              value={values.lng ?? ''}
              onChange={(e) => update('lng', e.target.value === '' ? null : parseFloat(e.target.value))}
            />
          </div>
        </div>
        <Button variant="secondary" onClick={handleGeocode} disabled={geocoding}>
          {geocoding ? 'Looking up…' : 'Find on map'}
        </Button>
      </div>
      {geocodeError && <p className="text-xs text-red-500">{geocodeError}</p>}

      <div className="grid grid-cols-3 gap-3">
        <div>
          <Label>Contact name</Label>
          <Input value={values.contactName} onChange={(e) => update('contactName', e.target.value)} />
        </div>
        <div>
          <Label>Contact phone</Label>
          <Input value={values.contactPhone} onChange={(e) => update('contactPhone', e.target.value)} />
        </div>
        <div>
          <Label>Contact email</Label>
          <Input value={values.contactEmail} onChange={(e) => update('contactEmail', e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Pros (one per line)</Label>
          <TextArea rows={4} value={prosText} onChange={(e) => setProsText(e.target.value)} placeholder="Close to work&#10;In-unit laundry" />
        </div>
        <div>
          <Label>Cons (one per line)</Label>
          <TextArea rows={4} value={consText} onChange={(e) => setConsText(e.target.value)} placeholder="No parking&#10;Small kitchen" />
        </div>
      </div>

      <div>
        <Label>Rating</Label>
        <StarRating value={values.rating} onChange={(v) => update('rating', v)} />
      </div>

      <div>
        <Label>Notes</Label>
        <TextArea rows={3} value={values.notes} onChange={(e) => update('notes', e.target.value)} />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={handleSubmit}>{initial ? 'Save changes' : 'Add place'}</Button>
      </div>
    </div>
  );
}
