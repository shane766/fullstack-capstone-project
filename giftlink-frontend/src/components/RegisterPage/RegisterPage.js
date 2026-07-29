import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { urlConfig } from '../../config';
import { useAppContext } from '../../context/AuthContext';
import './RegisterPage.css';

function RegisterPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showerr, setShowerr] = useState('');
  const navigate = useNavigate();
  const { setIsLoggedIn } = useAppContext();

  const handleRegister = async () => {
    try {
      const response = await fetch(`${urlConfig.backendUrl}/api/auth/register`, {
        method: 'POST',                       // method attribute
        headers: {                            // headers attribute
          'content-type': 'application/json',
        },
        body: JSON.stringify({ firstName, lastName, email, password }),
      });

      const json = await response.json();
      if (json.authtoken) {
        sessionStorage.setItem('auth-token', json.authtoken);
        sessionStorage.setItem('name', firstName);
        sessionStorage.setItem('email', json.email);
        setIsLoggedIn(true);
        navigate('/app');
      } else if (json.error) {
        setShowerr(json.error);
      }
    } catch (e) {
      console.error('Error registering:', e.message);
    }
  };

  return (
    <div className="container mt-5">
      <div className="register-card">
        <h2>Register</h2>
        <input type="text" placeholder="First Name" value={firstName}
               onChange={(e) => setFirstName(e.target.value)} />
        <input type="text" placeholder="Last Name" value={lastName}
               onChange={(e) => setLastName(e.target.value)} />
        <input type="email" placeholder="Email" value={email}
               onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password}
               onChange={(e) => setPassword(e.target.value)} />
        <div className="text-danger">{showerr}</div>
        <button className="btn btn-primary" onClick={handleRegister}>Register</button>
      </div>
    </div>
  );
}

export default RegisterPage;
