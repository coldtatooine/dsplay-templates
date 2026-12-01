import {
  MapContainer,
  Marker,
  TileLayer,
} from 'react-leaflet';
import './style.sass';

/** The map of the place the data is for (`media.result.place`). */
function OSMap({ place }) {
  if (!place) return null;
  const center = [place.lat, place.lon];
  return (
    <MapContainer center={center} zoom={14} scrollWheelZoom={false}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={center} />
    </MapContainer>
  );
}

export default OSMap;
