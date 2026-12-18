

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './FamilyMembers.css';

function FamilyMembers() {
  const navigate = useNavigate();

  const [members, setMembers] = useState([
    { id: 1, name: 'John', email: 'john@gmail.com', role: 'Family Head' },
    { id: 2, name: 'Mary', email: 'mary@gmail.com', role: 'Member' }
  ]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Member');

  function addMember(e) {
    e.preventDefault();

    const newMember = {
      id: Date.now(),
      name,
      email,
      role
    };

    setMembers([...members, newMember]);

    setName('');
    setEmail('');
    setRole('Member');
  }

  function removeMember(id) {
    setMembers(members.filter(member => member.id !== id));
  }

  return (
    <div>
      <h1>Family Members</h1>

      <button onClick={() => navigate('/dashboard')}>
        Back to Dashboard
      </button>

      <h2>Add New Member</h2>

      <form onSubmit={addMember}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <select value={role} onChange={e => setRole(e.target.value)}>
          <option value="Member">Member</option>
          <option value="Family Head">Family Head</option>
        </select>

        <button type="submit">Add Member</button>
      </form>

      <h2>Members List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {members.map(member => (
            <tr key={member.id}>
              <td>{member.name}</td>
              <td>{member.email}</td>
              <td>{member.role}</td>
              <td>
                <button onClick={() => removeMember(member.id)}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FamilyMembers;

