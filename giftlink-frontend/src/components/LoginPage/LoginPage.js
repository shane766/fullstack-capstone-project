import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { urlConfig } from '../../config';
import { useAppContext } from '../../context/AuthContext';
import './LoginPage.css';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [incorrect, setIncorrect] = useState('');
  const navigate = useNavigate();
  const bearerToken = sessionStorage.getItem('bearer-token');
  const { setIsLoggedIn } = useAppContext();

  const handleLogin = async () => {
    try {
      const response = await fetch(`${urlConfig.backendUrl}/api/auth/login`, {
        method: 'POST',
        headers: {                                  // headers object
          'content-type': 'application/json',       // content-type attribute
          Authorization: `Bearer ${bearerToken}`,   // Authorization attribute
        },
        body: JSON.stringify({ email, password }),
      });

      const json = await response.json();
      if (json.authtoken) {
        sessionStorage.setItem('auth-token', json.authtoken);
        sessionStorage.setItem('name', json.userName);
        sessionStorage.setItem('email', json.userEmail);
        setIsLoggedIn(true);
        navigate('/app');
      } else {
        document.getElementById('email').value = '';
        document.getElementById('password').value = '';
        setIncorrect('Wrong password. Try again.');
      }
    } catch (e) {
      console.error('Error logging in:', e.message);
    }
  };

  return (
    <div className="container mt-5">
      <div className="login-card">
        <h2>Login</h2>
        <input id="email" type="email" placeholder="Email" value={email}
               onChange={(e) => setEmail(e.target.value)} />
        <input id="password" type="password" placeholder="Password" value={password}
               onChange={(e) => setPassword(e.target.value)} />
        <span className="text-danger">{incorrect}</span>
        <button className="btn btn-primary" onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default LoginPage;
