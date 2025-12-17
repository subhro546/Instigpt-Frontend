import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './style/App.css'
import './style/App.css'

const features = [
  {
    title: 'Professor network',
    description:
      'Verified faculty profiles across top universities with research interests, publications, and open positions.',
    badge: '1500+ professors',
  },
  {
    title: 'Research projects',
    description:
      'Curated projects with required skills, expected outcomes, and mentorship plans tailored to your goals.',
    badge: '320 live projects',
  },
  {
    title: 'Internships & co-ops',
    description:
      'Industry internships from partnered labs and companies that align with academic research tracks.',
    badge: '120 internships',
  },
]

const researchAreas = [
  {
    title: 'AI for Healthcare',
    mentor: 'Dr. Aditi Narayan',
    institution: 'IIT Bombay',
    tags: ['Deep Learning', 'Imaging', 'Clinical Data'],
    status: 'Accepting for Spring 2026',
  },
  {
    title: 'Quantum Materials',
    mentor: 'Prof. Arjun Mehta',
    institution: 'IISc Bengaluru',
    tags: ['Material Science', 'Simulation', 'Nanotech'],
    status: 'Remote option available',
  },
  {
    title: 'Climate Systems Lab',
    mentor: 'Dr. Neel Roy',
    institution: 'IIT Madras',
    tags: ['Modeling', 'Data Viz', 'Policy'],
    status: 'Stipend + publication track',
  },
]

const steps = [
  {
    title: 'Discover',
    body: 'Explore professors, labs, and internships filtered by discipline, skills, and timeline.',
  },
  {
    title: 'Match',
    body: 'AI-driven matching suggests the best mentors and roles based on your profile and goals.',
  },
  {
    title: 'Engage',
    body: 'Apply with tailored pitches, schedule intros, and track your applications in one place.',
  },
]

function App() {


  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('light', 'dark')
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
        <section className="hero">
          <div className="hero-left">
            <div className="pill">One destination for students, professors & internships</div>
            <h1>
              Connect with world-class professors & research internships in minutes.
            </h1>
            <p className="subhead">
              InstiGPT curates the best academic mentors, live research projects, and industry internships
              so you can learn, build, and publish faster.
            </p>
            <div className="hero-actions">
              <button className="primary-btn">Start exploring</button>
              <button className="ghost-btn">View open roles</button>
            </div>
            <div className="stats">
              <div className="stat">
                <span className="stat-value">2.4k</span>
                <span className="stat-label">active students</span>
              </div>
              <div className="divider" />
              <div className="stat">
                <span className="stat-value">180</span>
                <span className="stat-label">universities</span>
              </div>
              <div className="divider" />
              <div className="stat">
                <span className="stat-value">92%</span>
                <span className="stat-label">match success</span>
              </div>
            </div>
            <div className="trust">
              <span>Trusted by researchers from</span>
              <div className="trust-logos">
                <div className="logo-chip">IIT</div>
                <div className="logo-chip">IISc</div>
                <div className="logo-chip">MITACS</div>
                <div className="logo-chip">TCS Research</div>
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="glass-panel">
              <div className="panel-header">
                <span className="pulse-dot" />
                <div>
                  <p className="panel-kicker">Live opportunities</p>
                  <h3>Spring 2026 cohort</h3>
                </div>
              </div>
              <div className="panel-stats">
                <div>
                  <p className="label">Research roles</p>
                  <p className="value">84</p>
                </div>
                <div>
                  <p className="label">Internships</p>
                  <p className="value">47</p>
                </div>
                <div>
                  <p className="label">Professors</p>
                  <p className="value">1500+</p>
                </div>
              </div>
              <div className="panel-card">
                <div>
                  <p className="label">Match suggestion</p>
                  <h4>Climate Resilience Lab</h4>
                  <p className="muted">Dr. Neel Roy · IIT Madras</p>
                  <div className="tags">
                    <span>Data Modeling</span>
                    <span>Python</span>
                    <span>Policy</span>
                  </div>
                </div>
                <button className="primary-btn small">Request intro</button>
              </div>
              <div className="panel-footer">
                <span className="badge">AI-ranked matches</span>
                <span className="badge">Mentor-backed</span>
                <span className="badge">Placement ready</span>
              </div>
            </div>
          </div>
        </section>

        <section className="feature-section" id="professors">
          <div className="section-head">
            <div>
              <p className="pill subtle">Why InstiGPT</p>
              <h2>Your bridge to academia & industry</h2>
              <p className="subhead">
                Build a portfolio that matters. Get mentorship, projects, and internships that match your ambitions.
              </p>
            </div>
            <button className="ghost-btn">See all benefits</button>
          </div>
          <div className="feature-grid">
            {features.map((item) => (
              <div key={item.title} className="feature-card">
                <div className="feature-badge">{item.badge}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="chip-row">
                  <span>Guided onboarding</span>
                  <span>Verified mentors</span>
                  <span>Outcome-focused</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="research-section" id="projects">
          <div className="section-head">
            <div>
              <p className="pill subtle">Featured research</p>
              <h2>Projects accepting this month</h2>
              <p className="subhead">
                Join a lab, ship impactful work, and publish with top faculty.
              </p>
            </div>
            <Link to="/projects" className="primary-btn">View all projects</Link>
          </div>
          <div className="research-grid">
            {researchAreas.map((area) => (
              <div key={area.title} className="research-card">
                <div className="tag-row">
                  {area.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <h3>{area.title}</h3>
                <p className="muted">{area.mentor} · {area.institution}</p>
                <p className="status">{area.status}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="steps-section" id="how">
          <div className="section-head center">
            <p className="pill subtle">How it works</p>
            <h2>From discovery to published results</h2>
            <p className="subhead narrow">
              A guided journey that keeps you aligned with mentors and ready for internships.
            </p>
          </div>
          <div className="steps-grid">
            {steps.map((step, idx) => (
              <div key={step.title} className="step-card">
                <div className="step-number">{idx + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cta-section" id="internships">
          <div className="cta-card">
            <div>
              <p className="pill">Ready to start?</p>
              <h2>Join the Spring 2026 intake</h2>
              <p className="subhead">
                Get matched to professors, secure internships, and build research that stands out.
              </p>
            </div>
            <div className="cta-actions">
              <button className="primary-btn large">Get matched</button>
              <button className="ghost-btn large">Talk to an advisor</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="brand">
          <div className="brand-mark">IG</div>
          <span>InstiGPT</span>
        </div>
        <div className="footer-links">
          <Link to="/professors">Professors</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/internships">Internships</Link>
          <a href="#how">How it works</a>
        </div>
        <p className="muted">Built for ambitious students worldwide.</p>
      </footer>
    </div>
  )
}

export default App
