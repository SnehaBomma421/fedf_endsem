// src/components/Navbar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const linkStyle = { marginRight: 12, textDecoration: 'none' };

export default function Navbar() {
  const loc = useLocation();
  return (
    <header style={{ padding: 12, borderBottom: '1px solid #ddd' }}>
      <nav>
        <Link style={linkStyle} to="/dashboard">Dashboard</Link>
        <Link style={linkStyle} to="/donors">Donors</Link>
        <Link style={linkStyle} to="/add-donor">Add Donor</Link>
        <Link style={linkStyle} to="/donations">Donations</Link>
        <span style={{ marginLeft: 20, color: '#666' }}>{loc.pathname}</span>
      </nav>
    </header>
  );
}
