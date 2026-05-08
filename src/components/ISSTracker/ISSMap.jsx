import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon in react-leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

const issIcon = new L.Icon({
  iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/International_Space_Station.svg',
  iconSize: [50, 50],
  iconAnchor: [25, 25],
});

// Component to dynamically update map center
function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

export default function ISSMap({ lat, lng, trajectory }) {
  const position = [lat || 0, lng || 0];
  const polylinePositions = trajectory.map(pos => [pos.lat, pos.lng]);

  if (!lat && !lng) {
    return <div className="w-full h-full flex items-center justify-center bg-muted animate-pulse rounded-xl">Loading Map...</div>;
  }

  return (
    <MapContainer 
      center={position} 
      zoom={3} 
      className="w-full h-full rounded-xl z-0"
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      <Marker position={position} icon={issIcon} />
      {polylinePositions.length > 1 && (
        <Polyline positions={polylinePositions} color="#ef4444" weight={3} opacity={0.7} />
      )}
      <MapUpdater center={position} />
    </MapContainer>
  );
}
