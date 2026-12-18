import React, { useState } from 'react';
import './Register.css';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [formData, setFormData] = useState({
    familyName: '',
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    alert('Registration successful!');
    nav('/')
  }
  const nav = useNavigate();

  return (
    <div className="register  ">
      <form onSubmit={handleSubmit}>
        <h1>Create Account</h1>
        <p>Family Management System</p>

        <input type="text" name="familyName" placeholder="Family Name"
          value={formData.familyName}
          onChange={handleChange} required />
          <br />

        <input type="text" name="fullName" placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange} required/><br />

        <input type="email" name="email" placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}required/><br />

        <input type="password" name="password" placeholder="Password"
          value={formData.password}
          onChange={handleChange}   minLength="8"   required /><br />

        <input type="password" name="confirmPassword"
          placeholder="Confirm Password"value={formData.confirmPassword}
          onChange={handleChange} required /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;