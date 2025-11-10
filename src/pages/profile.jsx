// src/pages/Profile.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { login, logout } from '../store/userSlice';

export default function Profile() {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Profil Pengguna</h1>
      <p>Nama: {user.username}</p>
      <p>Status: {user.loggedIn ? 'Online' : 'Offline'}</p>

      {!user.loggedIn ? (
        <button
          onClick={() => dispatch(login('User123'))}
          style={buttonStyle('#27ae60')}
        >
          Login
        </button>
      ) : (
        <button
          onClick={() => dispatch(logout())}
          style={buttonStyle('#e74c3c')}
        >
          Logout
        </button>
      )}
    </div>
  );
}

function buttonStyle(color) {
  return {
    backgroundColor: color,
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    padding: '0.5rem 1rem',
    marginTop: '1rem',
    cursor: 'pointer',
  };
}
