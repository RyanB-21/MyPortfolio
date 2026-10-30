import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Contact displays contact info and a form that captures visitor
// input, then redirects back to the Home page after submission.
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

  // Runs every time any input field changes; updates that field's
  // value in formData while leaving the others untouched
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Runs when the form is submitted
  const handleSubmit = (e) => {
    e.preventDefault(); // stops the default full-page reload/submit
    console.log('Form submitted:', formData); // logs captured data for verification
    navigate('/'); // redirects the user back to the Home page
  };

  return (
    <div>
      <h1>Contact Me</h1>
      <p>Email: ryanbaboolal21@gmail.com</p>
      <p>Location: Brampton, Ontario</p>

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