// src/components/DonorList.jsx
import React, { useEffect, useState } from 'react';
import { getDonors, deleteDonor } from '../services/donorService';
import { useNavigate } from 'react-router-dom';

export default function DonorList() {
  const [donors, setDonors] = useState([]);
  const [q, setQ] = useState('');
  const nav = useNavigate();

  function load() {
    setDonors(getDonors());
  }

  useEffect(() => {
    load();
  }, []);

  function handleDelete(id) {
    if (!confirm('Delete donor and their donations?')) return;
    deleteDonor(id);
    load();
  }

  const filtered = donors.filter(d =>
    d.name.toLowerCase().includes(q.toLowerCase()) ||
    (d.email || '').toLowerCase().includes(q.toLowerCase()) ||
    (d.phone || '').includes(q)
  );

  return (
    <div>
      <h2>Donors</h2>

      <div style={{ marginBottom: 12 }}>
        <input
          placeholder="Search by name / email / phone"
          value={q}
          onChange={e => setQ(e.target.value)}
          style={{ padding: 6, width: 320 }}
        />{' '}
        <button onClick={() => nav('/add-donor')}>Add Donor</button>
      </div>

      {filtered.length === 0 ? (
        <p>No donors found.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left' }}>Name</th>
              <th>Blood</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(d => (
              <tr key={d.id}>
                <td>{d.name}</td>
                <td style={{ textAlign: 'center' }}>{d.bloodGroup}</td>
                <td style={{ textAlign: 'center' }}>{d.phone}</td>
                <td>{d.email}</td>
                <td style={{ whiteSpace: 'nowrap' }}>
                  <button onClick={() => nav(`/donors/${d.id}/edit`)}>Edit</button>{' '}
                  <button onClick={() => nav(`/donations`)}>Donations</button>{' '}
                  <button onClick={() => handleDelete(d.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
