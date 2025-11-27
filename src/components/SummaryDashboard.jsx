// src/components/SummaryDashboard.jsx
import React, { useEffect, useState } from 'react';
import { getDonors, getDonations, getDonorsCountByBloodGroup } from '../services/donorService';

export default function SummaryDashboard() {
  const [donors, setDonors] = useState([]);
  const [donations, setDonations] = useState([]);
  const [byGroup, setByGroup] = useState({});

  useEffect(() => {
    setDonors(getDonors());
    setDonations(getDonations());
    setByGroup(getDonorsCountByBloodGroup());
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Total donors: {donors.length}</p>
      <p>Total donations: {donations.length}</p>

      <h3>Donors per blood group</h3>
      {Object.keys(byGroup).length === 0 ? <p>No data</p> : (
        <ul>
          {Object.entries(byGroup).map(([bg, count]) => <li key={bg}>{bg}: {count}</li>)}
        </ul>
      )}
    </div>
  );
}
