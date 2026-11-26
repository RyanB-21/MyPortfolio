import { useEffect, useState } from 'react';
import { apiRequest } from '../api';
import { useAuth } from '../AuthContext';

// ContactList is an admin-only page. It shows every message sent
// through the Contact form and lets the admin edit or delete them.
export default function ContactList() {
  const { token, isAdmin } = useAuth();

  const [contacts, setContacts] = useState([]);
  const [formData, setFormData] = useState(null); // null means "not editing"
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [refresh, setRefresh] = useState(0); // changing this reloads the list

  // Loads the contacts from the backend (the backend only allows
  // this when a signed-in token is sent)
  useEffect(() => {
    if (!isAdmin) return;
    async function loadContacts() {
      try {
        const data = await apiRequest('/api/contacts', 'GET', null, token);
        setContacts(data);
      } catch (err) {
        setError(err.message);
      }
    }
    loadContacts();
  }, [refresh, isAdmin, token]);

  // Visitors and regular users cannot use this page
  if (!isAdmin) {
    return (
      <div>
        <h1>Contact Messages</h1>
        <p>This page is for administrators only. Please sign in as an admin.</p>
      </div>
    );
  }

  // Updates one field in formData without touching the others
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Fills the form with an existing contact so it can be changed
  const handleEdit = (c) => {
    setError('');
    setMessage('');
    setEditingId(c._id);
    setFormData({
      firstname: c.firstname,
      lastname: c.lastname,
      email: c.email,
      phone: c.phone || '',
      message: c.message || ''
    });
  };

  // Stops editing and hides the form
  const handleCancel = () => {
    setEditingId(null);
    setFormData(null);
  };

  // Saves the changes to the contact being edited
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      await apiRequest(`/api/contacts/${editingId}`, 'PUT', formData, token);
      setMessage('Contact updated.');
      handleCancel();
      setRefresh((r) => r + 1);
    } catch (err) {
      setError(err.message);
    }
  };

  // Deletes one contact after the admin confirms
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this contact?')) return;
    setError('');
    setMessage('');

    try {
      await apiRequest(`/api/contacts/${id}`, 'DELETE', null, token);
      setMessage('Contact deleted.');
      setRefresh((r) => r + 1);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>Contact Messages</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {message && <p style={{ color: 'lightgreen' }}>{message}</p>}

      {/* Edit form, only shown while a contact is being edited */}
      {formData && (
        <form onSubmit={handleSubmit} style={{ display: 'inline-block', textAlign: 'left', marginBottom: '30px' }}>
          <h2>Edit Contact</h2>
          <div style={{ marginBottom: '15px' }}>
            <label>First Name: </label><br />
            <input type="text" name="firstname" value={formData.firstname} onChange={handleChange} required />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label>Last Name: </label><br />
            <input type="text" name="lastname" value={formData.lastname} onChange={handleChange} required />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label>Email: </label><br />
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label>Phone: </label><br />
            <input type="text" name="phone" value={formData.phone} onChange={handleChange} />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label>Message: </label><br />
            <textarea name="message" rows="4" value={formData.message} onChange={handleChange} />
          </div>
          <div style={{ textAlign: 'center' }}>
            <button type="submit">Save Changes</button>
            <button type="button" onClick={handleCancel} style={{ marginLeft: '10px' }}>Cancel</button>
          </div>
        </form>
      )}

      {/* The list of contacts */}
      {contacts.length === 0 && <p>No contact messages yet.</p>}

      {contacts.map((c) => (
        <div key={c._id} style={{ marginBottom: '25px' }}>
          <h2>{c.firstname} {c.lastname}</h2>
          <p>Email: {c.email}</p>
          {c.phone && <p>Phone: {c.phone}</p>}
          {c.message && <p>Message: {c.message}</p>}
          <div>
            <button onClick={() => handleEdit(c)}>Edit</button>
            <button onClick={() => handleDelete(c._id)} style={{ marginLeft: '10px' }}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}