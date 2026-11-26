import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../api';

// Contact displays contact info and a form that captures visitor
// input, saves it to the database through the backend, then
// redirects back to the Home page after submission.
export default function Contact() {
  const navigate = useNavigate();

  // formData holds the current value of every input field as the
  // user types, keyed by field name
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: ''
  });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Runs every time any input field changes; updates that field's
  // value in formData while leaving the others untouched
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Runs when the form is submitted
  const handleSubmit = async (e) => {
    e.preventDefault(); // stops the default full-page reload/submit
    setError('');
    setMessage('');

    try {
      // The form uses firstName/lastName, the database uses
      // firstname/lastname, so the names are mapped here
      await apiRequest('/api/contacts', 'POST', {
        firstname: formData.firstName,
        lastname: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        message: formData.message
      });
      setMessage('Thank you! Your message was sent. Redirecting to Home...');
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>Contact Me</h1>
      <p>Email: ryanbaboolal21@gmail.com</p>
      <p>Location: Brampton, Ontario</p>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {message && <p style={{ color: 'lightgreen' }}>{message}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'inline-block', textAlign: 'left' }}>
        <div style={{ marginBottom: '15px' }}>
          <label>First Name: </label><br />
          <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Last Name: </label><br />
          <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Phone: </label><br />
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Email: </label><br />
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Message: </label><br />
          <textarea name="message" value={formData.message} onChange={handleChange} required />
        </div>
        <div style={{ textAlign: 'center', marginTop: '10px' }}>
          <button type="submit">Send</button>
        </div>
      </form>
    </div>
  );
}