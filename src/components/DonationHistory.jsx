// src/components/DonationHistory.jsx
import React, { useEffect, useState } from 'react';
import { getDonations, getDonors } from '../services/donorService';

export default function DonationHistory() {
  const [donations, setDonations] = useState([]);
  const [donorsMap, setDonorsMap] = useState({});

  useEffect(() => {
    const ds = getDonations();
    setDonations(ds);
    const donors = getDonors();
    const map = donors.reduce((acc, d) => { acc[d.id] = d; return acc; }, {});
    setDonorsMap(map);
  }, []);

  return (
    <div>
      <h2>Donation History</h2>
      {donations.length === 0 ? <p>No donations yet.</p> : (
        <ul>
          {donations.map(d => (
            <li key={d.id}>{new Date(d.date).toLocaleString()} — {donorsMap[d.donorId]?.name || 'Unknown'} — {d.quantityMl} ml</li>
          ))}
        </ul>
      )}
    </div>
  );
}
