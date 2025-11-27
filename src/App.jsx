// src/App.jsx
import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import DonorList from './components/DonorList';
import AddDonor from './components/AddDonor';
import DonationHistory from './components/DonationHistory';
import SummaryDashboard from './components/SummaryDashboard';
import DonorEdit from './components/DonorEdit';
import { seedSampleData } from './services/donorService';

export default function App() {
  useEffect(() => {
    seedSampleData();
  }, []);

  return (
    <div>
      <Navbar />
      <main style={{ padding: 20 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<SummaryDashboard />} />
          <Route path="/donors" element={<DonorList />} />
          <Route path="/donors/:id/edit" element={<DonorEdit />} />
          <Route path="/add-donor" element={<AddDonor />} />
          <Route path="/donations" element={<DonationHistory />} />
        </Routes>
      </main>
    </div>
  );
}
