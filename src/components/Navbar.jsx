// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { APP_NAME } from '../constants';

export default function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: '#2c3e50',
        color: '#fff',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <h2>{APP_NAME}</h2>
      <div>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/about" style={linkStyle}>About</Link>
        <Link to="/profile" style={linkStyle}>Profile</Link>
      </div>
    </nav>
  );
}

const linkStyle = {
  color: '#ecf0f1',
  marginLeft: '1rem',
  textDecoration: 'none',
  fontWeight: 'bold',
};
