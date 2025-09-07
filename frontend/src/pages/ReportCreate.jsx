import React, { useState } from 'react';
import api from '../api/client';

export default function ReportCreate() {
  const [form, setForm] = useState({ category: 'road', description: '', lat: '', lng: '' });
  const [msg, setMsg] = useState('');
  async function handleSubmit(e) {
    e.preventDefault();
    setMsg('');
    try {
      const { data } = await api.post('/reports', {
        ...form,
        lat: Number(form.lat),
        lng: Number(form.lng)
      });
      setMsg('Created report ' + data.report._id);
      setForm({ category: 'road', description: '', lat: '', lng: '' });
    } catch (err) {
      setMsg(err.response?.data?.error || 'Error');
    }
  }
  function getLocation() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(pos => {
      setForm(f => ({ ...f, lat: pos.coords.latitude.toFixed(5), lng: pos.coords.longitude.toFixed(5) }));
    });
  }
  return (
    <div className="card" style={{ maxWidth: 520 }}>
      <h3>Create Report</h3>
      <form onSubmit={handleSubmit} className="grid" style={{ gap: '.75rem' }}>
        <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
          <option value="road">Road</option>
          <option value="sanitation">Sanitation</option>
          <option value="streetlight">Streetlight</option>
          <option value="water">Water</option>
          <option value="other">Other</option>
        </select>
        <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required />
        <div className="flex gap">
          <input placeholder="Latitude" value={form.lat} onChange={e => setForm({ ...form, lat: e.target.value })} required />
          <input placeholder="Longitude" value={form.lng} onChange={e => setForm({ ...form, lng: e.target.value })} required />
          <button type="button" onClick={getLocation}>GPS</button>
        </div>
        <button>Create</button>
        {msg && <div className="text-muted">{msg}</div>}
      </form>
    </div>
  );
}
