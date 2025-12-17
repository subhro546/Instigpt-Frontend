import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../style/App.css'

function Login() {
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('dark')
  }, [])

  return (
    <div className="page dark">
      <div className="bg-gradients">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>


      <main>
        <section className="hero login-hero">
          <div className="hero-left">
            <p className="pill subtle">Secure access</p>
            <h1>Log in to your research workspace</h1>
            <p className="subhead">
              Manage applications, message professors, and track internships in one secure hub.
            </p>
          </div>

          <div className="login-card wide">
            <div className="login-form">
              <label>
                Email
                <input type="email" placeholder="you@university.edu" />
              </label>
              <label>
                Password
                <input type="password" placeholder="••••••••" />
              </label>
              <div className="form-actions">
                <label className="remember">
                  <input type="checkbox" /> Remember me
                </label>
                <a href="#" className="muted small-link">Forgot password?</a>
              </div>
              <button className="primary-btn large full">Log in</button>
              <button className="ghost-btn full">Create account</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Login

