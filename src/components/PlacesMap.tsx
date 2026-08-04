import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import type { Place } from '../types';
import { Badge } from './ui';

const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const statusColor: Record<string, string> = {
  considering: 'slate',
  toured: 'indigo',
  applied: 'amber',
  offer: 'purple',
  chosen: 'green',
  rejected: 'red',
};

export function PlacesMap({ places }: { places: Place[] }) {
  const plotted = places.filter((p) => p.lat != null && p.lng != null);
  const center: [number, number] =
    plotted.length > 0
      ? [
          plotted.reduce((sum, p) => sum + (p.lat ?? 0), 0) / plotted.length,
          plotted.reduce((sum, p) => sum + (p.lng ?? 0), 0) / plotted.length,
        ]
      : [39.8283, -98.5795]; // center of contiguous US

  return (
    <div className="h-[520px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
      <MapContainer center={center} zoom={plotted.length ? 11 : 4} scrollWheelZoom style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {plotted.map((place) => (
          <Marker key={place.id} position={[place.lat as number, place.lng as number]} icon={defaultIcon}>
            <Popup>
              <div className="space-y-1 min-w-[180px]">
                <p className="font-semibold">{place.name}</p>
                <p className="text-xs text-slate-500">
                  {place.address}, {place.city} {place.state} {place.zip}
                </p>
                {place.rentOrPrice && <p className="text-xs">{place.rentOrPrice}</p>}
                <Badge color={statusColor[place.status]}>{place.status}</Badge>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
