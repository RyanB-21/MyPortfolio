import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../api';

// Signup collects a name, email and password, sends them to the
// backend to create a new account, then sends the user to Sign In.
export default function Signup() {
  const navigate = useNavigate();

  // formData holds the current value of every input as the user types
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Updates one field in formData without touching the others
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      await apiRequest('/api/users', 'POST', {
        name: formData.name,
        email: formData.email,
        password: formData.password
      });
      setMessage('Account created! Redirecting to Sign In...');
      setTimeout(() => navigate('/signin'), 1500);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>Sign Up</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {message && <p style={{ color: 'lightgreen' }}>{message}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'inline-block', textAlign: 'left' }}>
        <div style={{ marginBottom: '15px' }}>
          <label>Name: </label><br />
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Email: </label><br />
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Password (6+ characters): </label><br />
          <input type="password" name="password" value={formData.password} onChange={handleChange} required minLength={6} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Confirm Password: </label><br />
          <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required minLength={6} />
        </div>
        <div style={{ textAlign: 'center', marginTop: '10px' }}>
          <button type="submit">Sign Up</button>
        </div>
      </form>
    </div>
  );
}