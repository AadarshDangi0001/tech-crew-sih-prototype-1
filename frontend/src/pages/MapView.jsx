import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import api from '../api/client';

export default function MapView() {
  const [reports, setReports] = useState([]);
  useEffect(() => {
    api.get('/reports?limit=200').then(res => setReports(res.data.reports)).catch(() => {});
  }, []);
  return (
    <div className="card" style={{ height: '600px' }}>
      <MapContainer center={[28.6139, 77.209]} zoom={11} style={{ height: '100%', borderRadius: '8px' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {reports.map(r => (
          <Marker key={r._id} position={[r.location.coordinates[1], r.location.coordinates[0]]}>
            <Popup>
              <strong>{r.category}</strong>
              <div style={{ maxWidth: 200 }}>{r.description}</div>
              <div>Status: {r.status}</div>
              <div>Upvotes: {r.upvotes}</div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
