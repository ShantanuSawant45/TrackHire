// import { useState, useEffect } from 'react'
// import axios from 'axios'
// import { useNavigate } from 'react-router-dom'

// function Home() {
//   const navigate = useNavigate()
//   const [userData, setUserData] = useState<any>(null)
//   const [error, setError] = useState('')

//   useEffect(() => {
//     const token = localStorage.getItem('access')

//     if (!token) {
//       navigate('/login')
//       return
//     }

//     axios.get('http://127.0.0.1:8000/api/accounts/home/', {
//       headers: {
//         Authorization: `Bearer ${token}`
//       }
//     })
//     .then(response => {
//       setUserData(response.data)
//     })
//     .catch(() => {
//       localStorage.removeItem('access')
//       localStorage.removeItem('refresh')
//       navigate('/login')
//     })
//   }, [])

//   const handleLogout = () => {
//     localStorage.removeItem('access')
//     localStorage.removeItem('refresh')
//     navigate('/login')
//   }

//   if (!userData) return <p style={{ color: 'black' }}>Loading...</p>

//   return (
//     <div style={{ background: 'white', padding: '2rem', borderRadius: '8px', textAlign: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
//       <h2>{userData.message}</h2>
//       <p style={{ color: '#666', marginTop: '0.5rem' }}>{userData.email}</p>
//       <button onClick={handleLogout} style={{ marginTop: '1.5rem', width: '200px' }}>
//         Logout
//       </button>
//     </div>
//   )
// }

// export default Home

import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()
  const [userData, setUserData] = useState<any>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('access')

    if (!token) {
      navigate('/login')
      return
    }

    axios.get('http://127.0.0.1:8000/api/accounts/home/', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(response => {
      setUserData(response.data)
    })
    .catch(() => {
      localStorage.removeItem('access')
      localStorage.removeItem('refresh')
      navigate('/login')
    })
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    navigate('/login')
  }

  if (!userData) return (
    <div style={{
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#000',
      color: '#fff',
      fontSize: '1.5rem'
    }}>
      Loading...
    </div>
  )

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
    }}>
      {/* Full screen background image */}
      <img
        src="src\assets\image.png"
        alt="background"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />

      {/* Dark overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.45)',
      }} />

      {/* Centered text */}
      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1rem',
      }}>
        <h1 style={{
          color: '#ffffff',
          fontSize: 'clamp(3rem, 10vw, 8rem)',
          fontWeight: '900',
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          textShadow: '0 4px 30px rgba(0,0,0,0.6)',
          margin: 0,
          lineHeight: 1.1,
        }}>
          chakka erande
        </h1>

        <p style={{
          color: 'rgba(255,255,255,0.75)',
          fontSize: '1.1rem',
          margin: 0,
          letterSpacing: '0.1em',
        }}>
          {userData.email}
        </p>
      </div>

      {/* Logout button — top right */}
      <button
        onClick={handleLogout}
        style={{
          position: 'absolute',
          top: '1.5rem',
          right: '1.5rem',
          padding: '0.5rem 1.25rem',
          background: 'rgba(255,255,255,0.15)',
          color: '#fff',
          border: '1px solid rgba(255,255,255,0.4)',
          borderRadius: '6px',
          cursor: 'pointer',
          backdropFilter: 'blur(8px)',
          fontSize: '0.9rem',
          fontWeight: '600',
          letterSpacing: '0.05em',
        }}
      >
        Logout
      </button>
    </div>
  )
}

export default Home