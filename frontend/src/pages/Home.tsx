import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()
  const [jobs, setJobs] = useState([])
  const [form, setForm] = useState({ company: '', title: '', status: 'applied', notes: '' })
  const [error, setError] = useState('')

  const token = localStorage.getItem('access')

  const headers = { Authorization: `Bearer ${token}` }

  // Fetch all jobs when page loads
  useEffect(() => {
    if (!token) { navigate('/login'); return }
    fetchJobs()
  }, [])

  const fetchJobs = () => {
    axios.get('http://127.0.0.1:8000/api/jobs/', { headers })
      .then(res => setJobs(res.data))
      .catch(() => { navigate('/login') })
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Add a new job
  const handleAdd = (e) => {
    e.preventDefault()
    setError('')
    axios.post('http://127.0.0.1:8000/api/jobs/', form, { headers })
      .then(res => {
        setJobs([...jobs, res.data])
        setForm({ company: '', title: '', status: 'applied', notes: '' })
      })
      .catch(() => setError('Something went wrong'))
  }

  // Update job status
  const handleStatus = (id, newStatus) => {
    axios.put(`http://127.0.0.1:8000/api/jobs/${id}/`, { status: newStatus }, { headers })
      .then(res => {
        setJobs(jobs.map(job => job.id === id ? res.data : job))
      })
  }

  // Delete a job
  const handleDelete = (id) => {
    axios.delete(`http://127.0.0.1:8000/api/jobs/${id}/`, { headers })
      .then(() => {
        setJobs(jobs.filter(job => job.id !== id))
      })
  }

  const handleLogout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    navigate('/login')
  }

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Job Tracker</h2>
        <button onClick={handleLogout} style={{ width: 'auto', padding: '0.5rem 1rem' }}>Logout</button>
      </div>

      {/* Add Job Form */}
      <form onSubmit={handleAdd} style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>Add New Application</h3>
        <input name='company' placeholder='Company' value={form.company} onChange={handleChange} required />
        <input name='title' placeholder='Job Title' value={form.title} onChange={handleChange} required />
        <select name='status' value={form.status} onChange={handleChange}
          style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1rem' }}>
          <option value='applied'>Applied</option>
          <option value='interviewing'>Interviewing</option>
          <option value='offer'>Offer</option>
          <option value='rejected'>Rejected</option>
        </select>
        <input name='notes' placeholder='Notes (optional)' value={form.notes} onChange={handleChange} />
        {error && <p>{error}</p>}
        <button type='submit'>Add Job</button>
      </form>

      {/* Jobs List */}
      <h3 style={{ marginBottom: '1rem' }}>My Applications ({jobs.length})</h3>
      {jobs.length === 0 && <p style={{ color: '#666' }}>No applications yet. Add one above!</p>}
      {jobs.map(job => (
        <div key={job.id} style={{ background: 'white', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', boxShadow: '0 2px 6px rgba(0,0,0,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <strong>{job.company}</strong> — {job.title}
            <div style={{ fontSize: '0.85rem', color: '#666', marginTop: '0.25rem' }}>{job.date_applied}</div>
            {job.notes && <div style={{ fontSize: '0.85rem', color: '#888', marginTop: '0.25rem' }}>{job.notes}</div>}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <select value={job.status} onChange={(e) => handleStatus(job.id, e.target.value)}
              style={{ padding: '0.4rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '0.85rem' }}>
              <option value='applied'>Applied</option>
              <option value='interviewing'>Interviewing</option>
              <option value='offer'>Offer</option>
              <option value='rejected'>Rejected</option>
            </select>
            <button onClick={() => handleDelete(job.id)}
              style={{ background: '#ef4444', padding: '0.4rem 0.75rem', width: 'auto', fontSize: '0.85rem' }}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Home