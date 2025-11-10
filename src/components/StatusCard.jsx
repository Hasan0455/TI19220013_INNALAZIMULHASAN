// src/components/StatusCard.jsx
import React from 'react';
import { useSelector } from 'react-redux';

export default function StatusCard() {
  const tasks = useSelector((state) => state.tasks);
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const active = total - completed;

  return (
    <div
      style={{
        display: 'flex',
        gap: '1rem',
        marginBottom: '1.5rem',
      }}
    >
      <div style={cardStyle('#2980b9')}>
        <h3>Total</h3>
        <p>{total}</p>
      </div>
      <div style={cardStyle('#27ae60')}>
        <h3>Selesai</h3>
        <p>{completed}</p>
      </div>
      <div style={cardStyle('#e67e22')}>
        <h3>Belum</h3>
        <p>{active}</p>
      </div>
    </div>
  );
}

function cardStyle(color) {
  return {
    backgroundColor: color,
    color: '#fff',
    padding: '1rem',
    borderRadius: '8px',
    flex: 1,
    textAlign: 'center',
  };
}
