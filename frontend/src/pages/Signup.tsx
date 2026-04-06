import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

function Signup() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: ''
  })
  const [error, setError] = useState('')

  const handleChange = (e:any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e:any) => {
    e.preventDefault()
    setError('')
    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/api/accounts/signup/',
        formData
      )
      localStorage.setItem('access', response.data.tokens.access)
      localStorage.setItem('refresh', response.data.tokens.refresh)
      navigate('/home')
    } catch (err:any) {
      setError(err.response?.data?.email?.[0] || 'Something went wrong')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Account</h2>
      <input
        type='email'
        name='email'
        placeholder='Email'
        value={formData.email}
        onChange={handleChange}
      />
      <input
        type='text'
        name='username'
        placeholder='Username'
        value={formData.username}
        onChange={handleChange}
      />
      <input
        type='password'
        name='password'
        placeholder='Password'
        value={formData.password}
        onChange={handleChange}
      />
      {error && <p>{error}</p>}
      <button type='submit'>Sign Up</button>
      <Link to='/login'>Already have an account? Login</Link>
    </form>
  )
}

export default Signup