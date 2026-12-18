

import React from 'react';
import { useNavigate } from 'react-router-dom';

function Logout() {
  const navigate = useNavigate();

  function handleLogin() {
    navigate('/');
  }

  return (
    <div>
      <h1>Logged out successfully!</h1>
      <button onClick={handleLogin}>Return to Login</button>
    </div>
  );
}

export default Logout;
