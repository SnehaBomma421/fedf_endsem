// src/services/donorService.js
const STORAGE_KEY = 'blood_donation_data_v1';

function _load() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const seed = {
      donors: [],
      donations: []
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse storage, resetting', e);
    const seed = { donors: [], donations: [] };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }
}

function _save(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function _id(prefix = '') {
  return prefix + Math.random().toString(36).slice(2, 9);
}

export function seedSampleData() {
  const data = _load();
  if (data.donors.length === 0) {
    const donors = [
      { id: _id('d_'), name: 'Alice Brown', bloodGroup: 'A+', phone: '555-0101', email: 'alice@example.com' },
      { id: _id('d_'), name: 'Bob Green', bloodGroup: 'B-', phone: '555-0202', email: 'bob@example.com' },
      { id: _id('d_'), name: 'Charlie Blue', bloodGroup: 'O+', phone: '555-0303', email: 'charlie@example.com' }
    ];
    const donations = [
      { id: _id('don_'), donorId: donors[0].id, date: new Date().toISOString(), quantityMl: 450 },
      { id: _id('don_'), donorId: donors[2].id, date: new Date().toISOString(), quantityMl: 500 }
    ];
    const seed = { donors, donations };
    _save(seed);
    return seed;
  }
  return data;
}

/* Donor operations */
export function getDonors() {
  return _load().donors.slice();
}

export function getDonorById(id) {
  return _load().donors.find(d => d.id === id) || null;
}

export function addDonor(donor) {
  const data = _load();
  const newDonor = { id: _id('d_'), ...donor };
  data.donors.push(newDonor);
  _save(data);
  return newDonor;
}

export function updateDonor(id, patch) {
  const data = _load();
  const idx = data.donors.findIndex(d => d.id === id);
  if (idx === -1) return null;
  data.donors[idx] = { ...data.donors[idx], ...patch };
  _save(data);
  return data.donors[idx];
}

export function deleteDonor(id) {
  const data = _load();
  data.donors = data.donors.filter(d => d.id !== id);
  // optionally also remove their donations
  data.donations = data.donations.filter(x => x.donorId !== id);
  _save(data);
  return true;
}

/* Donation operations */
export function getDonations() {
  return _load().donations.slice();
}

export function getDonationsByDonor(donorId) {
  return _load().donations.filter(d => d.donorId === donorId);
}

export function addDonation({ donorId, quantityMl, date = new Date().toISOString() }) {
  const data = _load();
  const donation = { id: _id('don_'), donorId, quantityMl, date };
  data.donations.push(donation);
  _save(data);
  return donation;
}

/* Summary utility */
export function getDonorsCountByBloodGroup() {
  const donors = _load().donors;
  return donors.reduce((acc, d) => {
    acc[d.bloodGroup] = (acc[d.bloodGroup] || 0) + 1;
    return acc;
  }, {});
}
