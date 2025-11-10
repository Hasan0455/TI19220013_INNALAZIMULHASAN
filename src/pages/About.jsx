// src/pages/About.jsx
import React from 'react';
import { APP_NAME } from '../constants';

export default function About() {
  return (
    <div>
      <h1>Tentang {APP_NAME}</h1>
      <p>
        {APP_NAME} adalah aplikasi manajemen tugas berbasis React yang
        menggunakan Redux Toolkit sebagai state management dan React Router
        untuk navigasi antar halaman.
      </p>
      <p>
        Aplikasi ini dirancang untuk membantu pengguna mencatat, memantau,
        dan menyelesaikan tugas sehari-hari dengan mudah.
      </p>
    </div>
  );
}
