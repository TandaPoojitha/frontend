import React, { useState } from 'react'

function Signup() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('customer')
  const [message, setMessage] = useState('')

  const BACKEND_API = import.meta.env.VITE_BACKEND_API

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')
    try {
      const res = await fetch(`${BACKEND_API}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password, role }),
      })
      const data = await res.json()
      setMessage(data.msg || 'Registration completed')
      if (res.ok) {
        setUsername('')
        setEmail('')
        setPassword('')
      }
    } catch (err) {
      setMessage('Registration failed')
      console.error(err)
    }
  }

  return (
    <section style={{maxWidth:480,margin:'1.25rem auto',padding:'1rem'}}>
      <form onSubmit={handleSubmit} style={{textAlign:'left',display:'grid',gap:'0.5rem'}}>
        <h2>Register</h2>

        <label>Username</label>
        <input value={username} onChange={(e)=>setUsername(e.target.value)} type="text" placeholder='username' required />

        <label>Email</label>
        <input value={email} onChange={(e)=>setEmail(e.target.value)} type="email" placeholder='email' required />

        <label>Password</label>
        <input value={password} onChange={(e)=>setPassword(e.target.value)} type="password" placeholder='password' required />

        <label>Role</label>
        <select value={role} onChange={(e)=>setRole(e.target.value)}>
          <option value="customer">Customer</option>
          <option value="seller">Seller</option>
        </select>

        <div style={{display:'flex',gap:'0.5rem',alignItems:'center'}}>
          <button className="btn-primary" type="submit">Register</button>
          {message && <div style={{marginLeft:8}}>{message}</div>}
        </div>
      </form>
    </section>
  )
}

export default Signup