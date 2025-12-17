import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../style/App.css'

const sampleInternships = [
  {
    id: 1,
    role: 'AI Research Intern',
    company: 'Google Research',
    location: 'Bangalore, India',
    type: 'Industry R&D',
    stipend: '₹85,000/month',
    duration: '6 months',
    deadline: 'Oct 15, 2025',
    tags: ['Machine Learning', 'NLP', 'Python', 'TensorFlow'],
    logo: 'GR',
    description: 'Join the Google Research India team to work on cutting-edge complications in Natural Language Understanding. You will work alongside research scientists to develop and deploy models that solve real-world problems.',
    requirements: [
      'Pursuing MS/PhD in Computer Science or related field',
      'Strong experience with Python and TensorFlow/PyTorch',
      'Publication record in top-tier conferences is a plus'
    ],
    perks: ['Mentorship from senior scientists', 'Hybrid work mode', 'Publication support']
  },
  {
    id: 2,
    role: 'Systems Engineering Intern',
    company: 'Microsoft Research',
    location: 'Remote',
    type: 'Research',
    stipend: '₹75,000/month',
    duration: '3 months',
    deadline: 'Nov 01, 2025',
    tags: ['Systems', 'Cloud Computing', 'C++', 'Distributed Systems'],
    logo: 'MR',
    description: 'Work on next-generation cloud infrastructure and distributed systems. This internship focuses on optimizing large-scale systems for performance and reliability.',
    requirements: [
      'Strong background in Operating Systems and Distributed Computing',
      'Proficiency in C++ and/or Rust',
      'Experience with Azure or AWS is helpful'
    ],
    perks: ['Flexible hours', 'Remote work stipend', 'Networking events']
  },
  {
    id: 3,
    role: 'Data Science Intern',
    company: 'Uber',
    location: 'Hyderabad, India',
    type: 'Analytics',
    stipend: '₹60,000/month',
    duration: '6 months',
    deadline: 'Rolling',
    tags: ['Data Science', 'SQL', 'Python', 'Analytics'],
    logo: 'UB',
    description: 'Analyze large datasets to improve urban mobility. You will build predictive models and dashboards to help operations teams make data-driven decisions.',
    requirements: [
      'Proficiency in SQL and Python (Pandas, Scikit-learn)',
      'Experience with data visualization tools (Tableau, Looker)',
      'Strong statistical foundation'
    ],
    perks: ['Free rides', 'Meals provided', 'Health insurance']
  },
  {
    id: 4,
    role: 'Robotics Software Intern',
    company: 'Tesla (Remote Team)',
    location: 'Remote',
    type: 'Engineering',
    stipend: '₹90,000/month',
    duration: '6 months',
    deadline: 'Dec 01, 2025',
    tags: ['Robotics', 'C++', 'ROS', 'Computer Vision'],
    logo: 'TS',
    description: 'Contribute to the perception stack for autonomous vehicles. You will implement and test algorithms for object detection and tracking.',
    requirements: [
      'Experience with ROS/ROS2',
      'Strong C++ programming skills',
      'Knowledge of Computer Vision algorithms'
    ],
    perks: ['Stock options', 'Latest hardware', 'Global team collaboration']
  },
  {
    id: 5,
    role: 'Quantitative Research Intern',
    company: 'Tower Research',
    location: 'Gurugram, India',
    type: 'Finance',
    stipend: '₹1,20,000/month',
    duration: '3 months',
    deadline: 'Jan 15, 2026',
    tags: ['Finance', 'Algorithms', 'C++', 'Statistics'],
    logo: 'TR',
    description: 'Develop and test high-frequency trading strategies. You will work with vast amounts of market data to identify patterns and signals.',
    requirements: [
      'Exceptional problem-solving skills (Competitive Programming)',
      'Strong background in Probability and Statistics',
      'Proficiency in C++ and Python'
    ],
    perks: ['Performance bonus', 'Relocation assistance', 'Gourmet meals']
  },
  {
    id: 6,
    role: 'Bioinformatics Intern',
    company: 'AstraZeneca',
    location: 'Chennai, India',
    type: 'Pharma',
    stipend: '₹50,000/month',
    duration: '6 months',
    deadline: 'Feb 28, 2026',
    tags: ['Bioinformatics', 'Genomics', 'R', 'Python'],
    logo: 'AZ',
    description: 'Analyze genomic data to support drug discovery. You will apply statistical methods and machine learning to identify biomarkers.',
    requirements: [
      'Background in Bioinformatics or Computational Biology',
      'Experience with R and Bioconductor',
      'Understanding of genomics datasets'
    ],
    perks: ['Conference travel support', 'Publication opportunities', 'Health benefits']
  }
]

function Internships() {
  /* Removed menuOpen state */
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({
    company: '',
    role: '',
    location: '',
  })
  const [selectedInternship, setSelectedInternship] = useState(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('dark')
  }, [])

  /* Removed toggleMenu/closeMenu */
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const handleInternshipClick = (internship) => {
    setSelectedInternship(internship)
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setSelectedInternship(null)
  }

  // Get unique values for filters
  const companies = [...new Set(sampleInternships.map((i) => i.company))]
  const roles = [...new Set(sampleInternships.map((i) => i.role))]
  const locations = [...new Set(sampleInternships.map((i) => i.location))]

  // Filter internships
  const filteredInternships = sampleInternships.filter((internship) => {
    const matchesSearch =
      internship.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      internship.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      internship.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesCompany = !filters.company || internship.company === filters.company
    const matchesRole = !filters.role || internship.role === filters.role
    const matchesLocation = !filters.location || internship.location === filters.location

    return matchesSearch && matchesCompany && matchesRole && matchesLocation
  })

  return (
    <div className="page dark">
      <div className="bg-gradients">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>


      <main>
        <section className="projects-hero">
          <div className="projects-header">
            <p className="pill subtle">Industry Opportunities</p>
            <h1>Top Research Internships</h1>
            <p className="subhead">
              Apply to verified R&D internships at leading tech companies and research labs.
            </p>
          </div>

          <div className="projects-controls">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search roles, companies, or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="filters-row">
              <select
                className="filter-select"
                value={filters.company}
                onChange={(e) => handleFilterChange('company', e.target.value)}
              >
                <option value="">All Companies</option>
                {companies.map((company) => (
                  <option key={company} value={company}>
                    {company}
                  </option>
                ))}
              </select>

              <select
                className="filter-select"
                value={filters.role}
                onChange={(e) => handleFilterChange('role', e.target.value)}
              >
                <option value="">All Roles</option>
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>

              <select
                className="filter-select"
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
              >
                <option value="">All Locations</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="projects-stats">
            <span className="stat-badge">{filteredInternships.length} opportunities found</span>
          </div>

          <div className="projects-grid">
            {filteredInternships.map((internship) => (
              <div
                key={internship.id}
                className="project-card"
                onClick={() => handleInternshipClick(internship)}
              >
                <div className="project-header">
                  <div className="tag-row">
                    {internship.tags.slice(0, 3).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <span className="status-badge">{internship.type}</span>
                </div>
                <h3>{internship.role}</h3>
                <p className="subtitle">{internship.company}</p>
                <p className="project-description">{internship.description}</p>
                <div className="project-meta">
                  <div className="meta-item">
                    <span className="meta-label">Location</span>
                    <span className="meta-value">{internship.location}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Duration</span>
                    <span className="meta-value">{internship.duration}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Stipend</span>
                    <span className="meta-value">{internship.stipend}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Deadline</span>
                    <span className="meta-value">{internship.deadline}</span>
                  </div>
                </div>
                <button className="primary-btn small full">View Details</button>
              </div>
            ))}
          </div>

          {filteredInternships.length === 0 && (
            <div className="no-results">
              <p>No internships found matching your criteria.</p>
              <button
                className="ghost-btn"
                onClick={() => {
                  setSearchQuery('')
                  setFilters({ company: '', role: '', location: '' })
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
      </main>

      {showModal && selectedInternship && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>

            <div className="modal-header">
              <div className="modal-title-row" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ width: '48px', height: '48px', background: '#333', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem' }}>
                  {selectedInternship.logo}
                </div>
                <div>
                  <h2>{selectedInternship.role}</h2>
                  <p className="subtitle">{selectedInternship.company}</p>
                </div>
              </div>
              <p className="subhead">{selectedInternship.description}</p>
            </div>

            <div className="modal-sections">
              <div className="modal-section">
                <h3>Details</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Stipend</span>
                    <span className="detail-value">{selectedInternship.stipend}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Duration</span>
                    <span className="detail-value">{selectedInternship.duration}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Location</span>
                    <span className="detail-value">{selectedInternship.location}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Deadline</span>
                    <span className="detail-value">{selectedInternship.deadline}</span>
                  </div>
                </div>
              </div>

              <div className="modal-section">
                <h3>Requirements</h3>
                <ul className="requirements-list">
                  {selectedInternship.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h3>Perks & Benefits</h3>
                <div className="tag-row">
                  {selectedInternship.perks.map((perk, idx) => (
                    <span key={idx} style={{ background: 'rgba(255,255,255,0.05)', padding: '4px 12px', borderRadius: '4px', fontSize: '0.9rem' }}>{perk}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button className="primary-btn large">Apply Now</button>
              <button className="ghost-btn large" onClick={closeModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="brand">
          <div className="brand-mark">IG</div>
          <span>InstiGPT</span>
        </div>
        <div className="footer-links">
          <Link to="/professors">Professors</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/internships">Internships</Link>
          <Link to="/#how">How it works</Link>
        </div>
        <p className="muted">Built for ambitious students worldwide.</p>
      </footer>
    </div>
  )
}

export default Internships
