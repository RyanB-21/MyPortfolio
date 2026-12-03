import { useEffect, useState } from 'react';
import { apiRequest } from '../api';
import { useAuth } from '../AuthContext';

// Default values for the form. The name and email are filled in
// already because they are the same for every project.
const emptyForm = {
  title: '',
  firstname: 'Ryan',
  lastname: 'Baboolal',
  email: 'ryanbaboolal21@gmail.com',
  completion: '',
  description: '',
  image: '',
  role: '',
  outcome: ''
};

// Project loads every project from the database and shows it.
// Everyone can read the list. Only an admin sees the form and the
// Edit / Delete buttons.
export default function Project() {
  const { token, isAdmin } = useAuth();

  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null); // null means "adding new"
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [refresh, setRefresh] = useState(0); // changing this reloads the list

  // Loads the list from the backend on page load and after every change
  useEffect(() => {
    async function loadProjects() {
      try {
        const data = await apiRequest('/api/projects');
        data.sort((a, b) => new Date(b.completion) - new Date(a.completion));
        setProjects(data);
      } catch (err) {
        setError(err.message);
      }
    }
    loadProjects();
  }, [refresh]);

  // Updates one field in formData without touching the others
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Adds a new project, or saves changes to the one being edited
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      if (editingId) {
        await apiRequest(`/api/projects/${editingId}`, 'PUT', formData, token);
        setMessage('Project updated.');
      } else {
        await apiRequest('/api/projects', 'POST', formData, token);
        setMessage('Project added.');
      }
      setFormData(emptyForm);
      setEditingId(null);
      setRefresh((r) => r + 1);
    } catch (err) {
      setError(err.message);
    }
  };

  // Fills the form with an existing project so it can be changed
  const handleEdit = (p) => {
    setError('');
    setMessage('');
    setEditingId(p._id);
    setFormData({
      title: p.title,
      firstname: p.firstname,
      lastname: p.lastname,
      email: p.email,
      completion: p.completion ? p.completion.slice(0, 10) : '',
      description: p.description,
      image: p.image || '',
      role: p.role || '',
      outcome: p.outcome || ''
    });
  };

  // Stops editing and clears the form
  const handleCancel = () => {
    setEditingId(null);
    setFormData(emptyForm);
  };

  // Deletes one project after the admin confirms
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    setError('');
    setMessage('');

    try {
      await apiRequest(`/api/projects/${id}`, 'DELETE', null, token);
      setMessage('Project deleted.');
      setRefresh((r) => r + 1);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>My Projects</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {message && <p style={{ color: 'lightgreen' }}>{message}</p>}

      {/* Admin-only form for adding and editing */}
      {isAdmin && (
        <form onSubmit={handleSubmit} style={{ display: 'inline-block', textAlign: 'left', marginBottom: '30px' }}>
          <h2>{editingId ? 'Edit Project' : 'Add Project'}</h2>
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
            <label>Image (file in the public folder, e.g. /ecommerce-erd.jpg): </label><br />
            <input type="text" name="image" value={formData.image} onChange={handleChange} />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label>Description: </label><br />
            <textarea name="description" rows="4" value={formData.description} onChange={handleChange} required />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label>My Role: </label><br />
            <input type="text" name="role" value={formData.role} onChange={handleChange} />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label>Outcome: </label><br />
            <textarea name="outcome" rows="3" value={formData.outcome} onChange={handleChange} />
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
      {projects.length === 0 && <p>No projects yet.</p>}

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '30px' }}>
        {projects.map((p) => (
          <div key={p._id} style={{ width: '380px', marginBottom: '30px' }}>
            <h2>{p.title}</h2>
            {p.image && <img src={p.image} alt={p.title} width="380" height="260" loading="lazy" style={{ width: '100%', height: 'auto' }} />}
            <p>{p.description}</p>
            {p.role && <p><strong>My Role:</strong> {p.role}</p>}
            {p.outcome && <p><strong>Outcome:</strong> {p.outcome}</p>}
            {isAdmin && (
              <div>
                <button onClick={() => handleEdit(p)}>Edit</button>
                <button onClick={() => handleDelete(p._id)} style={{ marginLeft: '10px' }}>Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}