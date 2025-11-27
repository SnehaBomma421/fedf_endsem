// src/components/AddDonor.jsx
import React, { useState } from 'react';
import { addDonor } from '../services/donorService';
import { useNavigate } from 'react-router-dom';

export default function AddDonor() {
  const [form, setForm] = useState({ name: '', bloodGroup: '', phone: '', email: '' });
  const nav = useNavigate();

  function onChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.bloodGroup) {
      alert('Name and blood group required');
      return;
    }
    addDonor(form);
    nav('/donors');
  }

  return (
    <div>
      <h2>Add Donor</h2>
      <form onSubmit={onSubmit}>
        <div><input name="name" placeholder="Name" value={form.name} onChange={onChange} /></div>
        <div><input name="bloodGroup" placeholder="Blood Group (e.g. A+)" value={form.bloodGroup} onChange={onChange} /></div>
        <div><input name="phone" placeholder="Phone" value={form.phone} onChange={onChange} /></div>
        <div><input name="email" placeholder="Email" value={form.email} onChange={onChange} /></div>
        <div style={{ marginTop: 8 }}>
          <button type="submit">Add</button>{' '}
          <button type="button" onClick={() => nav('/donors')}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
