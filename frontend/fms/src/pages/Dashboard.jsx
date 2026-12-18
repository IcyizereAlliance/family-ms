import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();

  function handleLogout() {
    navigate('/Logout');
  }

  return (
    <div className="dashboard-container">

      <aside className="sidebar">
        <h2>FMS</h2>
        <p>Family Management</p>

        <nav >
          <a href="/dashboard">Dashboard</a>
          <a href="/members">Family Members</a>
          <a href="/events">Family Events</a>
          <a href="/expenses">Expenses</a>
          <a href="/tasks">Family Tasks</a>
          <a href="/reports">Reports</a>
        </nav>

        <button onClick={handleLogout}>Logout</button>
      </aside>

      <main className="dashboard-content">
        <header>
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to your Family Management System</p>
          </div>
        </header>

        <section className="stats">
          <div className="stat-card">
            <h3>Family Members</h3>
            <h2>0</h2>
          </div>

          <div className="stat-card">
            <h3>Family Events</h3>
            <h2>0</h2>
          </div>

          <div className="stat-card">
            <h3>Family Expenses</h3>
            <h2>0</h2>
          </div>

          <div className="stat-card">
            <h3>Pending Tasks</h3>
            <h2>0</h2>
          </div>
        </section>

        <section className="welcome-card">
          <h2>Welcome to FMS!</h2>
          <p>
            Manage your family members, events, expenses
            and daily activities in one place.
          </p>
        </section>
      </main>

    </div>
  );
}

export default Dashboard;