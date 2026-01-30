import React, { useState } from 'react'

function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [message,setMessage]=useState('')

  const BACKEND_API = import.meta.env.VITE_BACKEND_API

  async function handleSubmit(e){
    e.preventDefault()
    setMessage('')
    try{
      const res = await fetch(`${BACKEND_API}/login`,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({email,password})
      })
      const data = await res.json()
      if(res.ok && data.token){
        localStorage.setItem('token', data.token)
        setMessage('Login successful')
      } else {
        setMessage(data.msg || 'Login failed')
      }
    }catch(err){
      console.error(err)
      setMessage('Login error')
    }
  }

  return (
    <section style={{maxWidth:420,margin:'1rem auto',padding:'1rem'}}>
      <form onSubmit={handleSubmit} style={{display:'grid',gap:8}}>
        <h2>Login</h2>
        <label>Email</label>
        <input value={email} onChange={(e)=>setEmail(e.target.value)} type="email" required />
        <label>Password</label>
        <input value={password} onChange={(e)=>setPassword(e.target.value)} type="password" required />
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <button className="btn-primary" type="submit">Login</button>
          {message && <div>{message}</div>}
        </div>
      </form>
    </section>
  )
}

export default Login
