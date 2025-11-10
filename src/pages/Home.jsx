// src/pages/Home.jsx
import React from 'react';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import StatusCard from '../components/StatusCard';

export default function Home() {
  return (
    <div className="container">
      <h1>Daftar Tugas 🗒️</h1>
      <StatusCard />
      <TaskForm />
      <TaskList />
    </div>
  );
}
