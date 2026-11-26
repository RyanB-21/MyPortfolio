import { useEffect, useState } from 'react';
import { apiRequest } from '../api';
import { useAuth } from '../AuthContext';

// Default values for the form. The name and email are filled in
// already because they are the same for every entry.
const emptyForm = {
  title: '',
  firstname: 'Ryan',
  lastname: 'Baboolal',
  email: 'ryanbaboolal21@gmail.com',
  completion: '',
  description: ''
};

// Turns a stored date into text like "April 2028"
const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', timeZone: 'UTC' })
    : '';

// Education loads every qualification from the database and shows it.
// Everyone can read the list. Only an admin sees the form and the
// Edit / Delete buttons.
export default function Education() {
  const { token, isAdmin } = useAuth();

  const [qualifications, setQualifications] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null); // null means "adding new"
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [refresh, setRefresh] = useState(0); // changing this reloads the list

  // Loads the list from the backend on page load and after every change
  useEffect(() => {
    async function loadQualifications() {
      try {
        const data = await apiRequest('/api/qualifications');
        data.sort((a, b) => new Date(b.completion) - new Date(a.completion));
        setQualifications(data);
      } catch (err) {
        setError(err.message);
      }
    }
    loadQualifications();
  }, [refresh]);

  // Updates one field in formData without touching the others
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Adds a new qualification, or saves changes to the one being edited
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      if (editingId) {
        await apiRequest(`/api/qualifications/${editingId}`, 'PUT', formData, token);
        setMessage('Qualification updated.');
      } else {
        await apiRequest('/api/qualifications', 'POST', formData, token);
        setMessage('Qualification added.');
      }
      setFormData(emptyForm);
      setEditingId(null);
      setRefresh((r) => r + 1);
    } catch (err) {
      setError(err.message);
    }
  };

  // Fills the form with an existing entry so it can be changed
  const handleEdit = (q) => {
    setError('');
    setMessage('');
    setEditingId(q._id);
    setFormData({
      title: q.title,
      firstname: q.firstname,
      lastname: q.lastname,
      email: q.email,
      completion: q.completion ? q.completion.slice(0, 10) : '',
      description: q.description
    });
  };

  // Stops editing and clears the form
  const handleCancel = () => {
    setEditingId(null);
    setFormData(emptyForm);
  };

  // Deletes one qualification after the admin confirms
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this qualification?')) return;
    setError('');
    setMessage('');

    try {
      await apiRequest(`/api/qualifications/${id}`, 'DELETE', null, token);
      setMessage('Qualification deleted.');
      setRefresh((r) => r + 1);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>Education</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {message && <p style={{ color: 'lightgreen' }}>{message}</p>}

      {/* Admin-only form for adding and editing */}
      {isAdmin && (
        <form onSubmit={handleSubmit} style={{ display: 'inline-block', textAlign: 'left', marginBottom: '30px' }}>
          <h2>{editingId ? 'Edit Qualification' : 'Add Qualification'}</h2>
          <div style={{ marginBottom: '15px' }}>
            <label>Title: </label><br />
            <input type="text" name="title" value={formData.title} onChange={handleChange} required />
          </div>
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
            <label>Completion Date: </label><br />
            <input type="date" name="completion" value={formData.completion} onChange={handleChange} required />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label>Description: </label><br />
            <textarea name="description" rows="4" value={formData.description} onChange={handleChange} required />
          </div>
          <div style={{ textAlign: 'center' }}>
            <button type="submit">{editingId ? 'Save Changes' : 'Add'}</button>
            {editingId && (
              <button type="button" onClick={handleCancel} style={{ marginLeft: '10px' }}>Cancel</button>
            )}
          </div>
        </form>
      )}

      {/* The list everyone can see */}
      {qualifications.length === 0 && <p>No education entries yet.</p>}

      {qualifications.map((q) => (
        <div key={q._id}>
          <h2>{q.title}</h2>
          <p><em>{formatDate(q.completion)}</em></p>
          <p>{q.description}</p>
          {isAdmin && (
            <div>
              <button onClick={() => handleEdit(q)}>Edit</button>
              <button onClick={() => handleDelete(q._id)} style={{ marginLeft: '10px' }}>Delete</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}