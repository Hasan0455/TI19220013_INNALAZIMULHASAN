// src/components/FilterBar.jsx
import React from 'react';

export default function FilterBar({ filter, setFilter }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <button
        onClick={() => setFilter('all')}
        style={{
          marginRight: '0.5rem',
          backgroundColor: filter === 'all' ? '#2980b9' : '#bdc3c7',
          color: '#fff',
          border: 'none',
          borderRadius: '5px',
          padding: '0.4rem 0.8rem',
          cursor: 'pointer',
        }}
      >
        Semua
      </button>

      <button
        onClick={() => setFilter('active')}
        style={{
          marginRight: '0.5rem',
          backgroundColor: filter === 'active' ? '#27ae60' : '#bdc3c7',
          color: '#fff',
          border: 'none',
          borderRadius: '5px',
          padding: '0.4rem 0.8rem',
          cursor: 'pointer',
        }}
      >
        Belum Selesai
      </button>

      <button
        onClick={() => setFilter('completed')}
        style={{
          backgroundColor: filter === 'completed' ? '#8e44ad' : '#bdc3c7',
          color: '#fff',
          border: 'none',
          borderRadius: '5px',
          padding: '0.4rem 0.8rem',
          cursor: 'pointer',
        }}
      >
        Selesai
      </button>
    </div>
  );
}
