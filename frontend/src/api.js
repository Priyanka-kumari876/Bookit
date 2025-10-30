export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

// Hardcoded fallback data (same 3 items as backend seed)
export const FALLBACK_EXPERIENCES = [
  {
    _id: 'seed-1',
    title: 'Trek to Triund',
    description: 'A beautiful 1-day trek offering panoramic mountain views and a beginner-friendly trail.',
    location: 'Triund, Himachal Pradesh',
    price: 1200,
    duration: '1 Day',
    images: ['https://images.unsplash.com/photo-1500530855697-b586d89ba3ee'],
    rating: 4.8,
    slots: [
      { date: '2025-11-01', time: '07:00', capacity: 12 },
      { date: '2025-11-08', time: '07:00', capacity: 8 }
    ]
  },
  {
    _id: 'seed-2',
    title: 'Jaipur Heritage Walk',
    description: "Guided walk through Jaipur's historic lanes, forts, and palaces. Includes local snacks.",
    location: 'Jaipur, Rajasthan',
    price: 900,
    duration: '3 Hours',
    images: ['https://images.unsplash.com/photo-1509395176047-4a66953fd231'],
    rating: 4.6,
    slots: [
      { date: '2025-11-03', time: '10:00', capacity: 20 },
      { date: '2025-11-10', time: '10:00', capacity: 15 }
    ]
  },
  {
    _id: 'seed-3',
    title: 'Goa Sunset Cruise',
    description: 'Relaxing evening cruise with music and snacks — perfect for couples and friends.',
    location: 'Goa',
    price: 1500,
    duration: '3 Hours',
    images: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e'],
    rating: 4.7,
    slots: [
      { date: '2025-11-05', time: '17:30', capacity: 25 },
      { date: '2025-11-12', time: '17:30', capacity: 25 }
    ]
  }
];

export async function fetchJSON(path, opts = {}) {
  const url = `${API_BASE}${path}`;
  const defaultOpts = { headers: { 'Content-Type': 'application/json' } };
  const final = { ...defaultOpts, ...opts };

  if (final.body && typeof final.body !== 'string')
    final.body = JSON.stringify(final.body);

  const res = await fetch(url, final);
  if (!res.ok) {
    const errBody = await res.json().catch(() => null);
    throw { status: res.status, data: errBody };
  }

  const json = await res.json().catch(() => null);
  return json;
}

// ✅ Add this missing helper (used in Checkout.jsx)
export async function postJSON(path, data) {
  return fetchJSON(path, {
    method: 'POST',
    body: data,
  });
}
