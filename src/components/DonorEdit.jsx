// src/components/DonorEdit.jsx
import React, { useEffect, useState } from 'react';
import { getDonorById, updateDonor, deleteDonor } from '../services/donorService';
import { useNavigate, useParams } from 'react-router-dom';

export default function DonorEdit() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    const d = getDonorById(id);
    if (!d) {
      alert('Donor not found');
      nav('/donors');
      return;
    }
    setForm({ name: d.name || '', bloodGroup: d.bloodGroup || '', phone: d.phone || '', email: d.email || '' });
  }, [id, nav]);

  function onChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.bloodGroup) {
      alert('Name and blood group are required');
      return;
    }
    updateDonor(id, form);
    alert('Saved');
    nav('/donors');
  }

  function handleDelete() {
    if (!confirm('Delete donor and their donations?')) return;
    deleteDonor(id);
    nav('/donors');
  }

  if (!form) return <div>Loading...</div>;

  return (
    <div>
      <h2>Edit Donor</h2>
      <form onSubmit={onSubmit}>
        <div style={{ marginBottom: 8 }}>
          <label style={{ display: 'block' }}>Name</label>
          <input name="name" value={form.name} onChange={onChange} />
        </div>

        <div style={{ marginBottom: 8 }}>
          <label style={{ display: 'block' }}>Blood Group</label>
          <input name="bloodGroup" value={form.bloodGroup} onChange={onChange} placeholder="e.g. A+"/>
        </div>

        <div style={{ marginBottom: 8 }}>
          <label style={{ display: 'block' }}>Phone</label>
          <input name="phone" value={form.phone} onChange={onChange} />
        </div>

        <div style={{ marginBottom: 8 }}>
          <label style={{ display: 'block' }}>Email</label>
          <input name="email" value={form.email} onChange={onChange} />
        </div>

        <div style={{ marginTop: 12 }}>
          <button type="submit">Save</button>{' '}
          <button type="button" onClick={() => nav('/donors')}>Cancel</button>{' '}
          <button type="button" onClick={handleDelete} style={{ color: 'red' }}>Delete</button>
        </div>
      </form>
    </div>
  );
}
