import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../style/App.css'

const sampleProjects = [
  {
    id: 1,
    title: 'AI for Healthcare',
    description: 'Develop deep learning models for medical imaging analysis and clinical decision support systems.',
    professor: {
      name: 'Dr. Aditi Narayan',
      email: 'aditi.narayan@iitb.ac.in',
      department: 'Computer Science & Engineering',
      bio: 'Dr. Aditi Narayan is a leading researcher in medical AI with over 15 years of experience. Her work focuses on developing trustworthy AI systems for healthcare applications.',
      publications: 45,
      hIndex: 28,
    },
    university: {
      name: 'IIT Bombay',
      location: 'Mumbai, Maharashtra',
      ranking: 'Top 3 in India',
      website: 'www.iitb.ac.in',
    },
    tags: ['Deep Learning', 'Imaging', 'Clinical Data', 'Python', 'TensorFlow'],
    status: 'Accepting for Spring 2026',
    duration: '6 months',
    stipend: '₹25,000/month',
    requirements: ['Strong Python skills', 'Machine Learning basics', 'Interest in healthcare'],
    expectedOutcomes: ['Published paper', 'Open-source contribution', 'Conference presentation'],
  },
  {
    id: 2,
    title: 'Quantum Materials Research',
    description: 'Investigate novel quantum materials using computational simulations and experimental validation.',
    professor: {
      name: 'Prof. Arjun Mehta',
      email: 'arjun.mehta@iisc.ac.in',
      department: 'Materials Science',
      bio: 'Prof. Mehta specializes in quantum materials and has published extensively in Nature and Science journals.',
      publications: 62,
      hIndex: 35,
    },
    university: {
      name: 'IISc Bengaluru',
      location: 'Bangalore, Karnataka',
      ranking: 'Top 1 in India',
      website: 'www.iisc.ac.in',
    },
    tags: ['Material Science', 'Simulation', 'Nanotech', 'Quantum Computing', 'DFT'],
    status: 'Remote option available',
    duration: '12 months',
    stipend: '₹30,000/month',
    requirements: ['Physics/Chemistry background', 'Computational skills', 'Quantum mechanics knowledge'],
    expectedOutcomes: ['High-impact publication', 'Patent filing', 'Industry collaboration'],
  },
  {
    id: 3,
    title: 'Climate Systems Lab',
    description: 'Build climate models and data visualization tools for policy-making and environmental impact assessment.',
    professor: {
      name: 'Dr. Neel Roy',
      email: 'neel.roy@iitm.ac.in',
      department: 'Environmental Engineering',
      bio: 'Dr. Roy leads interdisciplinary research on climate systems and has advised multiple government agencies.',
      publications: 38,
      hIndex: 22,
    },
    university: {
      name: 'IIT Madras',
      location: 'Chennai, Tamil Nadu',
      ranking: 'Top 5 in India',
      website: 'www.iitm.ac.in',
    },
    tags: ['Modeling', 'Data Viz', 'Policy', 'Climate Science', 'Python', 'R'],
    status: 'Stipend + publication track',
    duration: '8 months',
    stipend: '₹22,000/month',
    requirements: ['Data analysis skills', 'Interest in climate science', 'Policy awareness'],
    expectedOutcomes: ['Policy brief publication', 'Conference presentation', 'Government report contribution'],
  },
  {
    id: 4,
    title: 'Blockchain for Supply Chain',
    description: 'Design and implement blockchain solutions for transparent and secure supply chain management.',
    professor: {
      name: 'Dr. Priya Sharma',
      email: 'priya.sharma@iitd.ac.in',
      department: 'Information Technology',
      bio: 'Dr. Sharma is an expert in distributed systems and blockchain technology with industry partnerships.',
      publications: 29,
      hIndex: 18,
    },
    university: {
      name: 'IIT Delhi',
      location: 'New Delhi',
      ranking: 'Top 4 in India',
      website: 'www.iitd.ac.in',
    },
    tags: ['Blockchain', 'Smart Contracts', 'Supply Chain', 'Solidity', 'Web3'],
    status: 'Accepting applications',
    duration: '6 months',
    stipend: '₹28,000/month',
    requirements: ['Blockchain basics', 'Programming skills', 'System design knowledge'],
    expectedOutcomes: ['Working prototype', 'Industry demo', 'Research paper'],
  },
  {
    id: 5,
    title: 'Robotics & Autonomous Systems',
    description: 'Develop autonomous navigation and manipulation systems for robotics applications.',
    professor: {
      name: 'Prof. Vikram Singh',
      email: 'vikram.singh@iitk.ac.in',
      department: 'Mechanical Engineering',
      bio: 'Prof. Singh leads the Robotics Lab with expertise in autonomous systems and human-robot interaction.',
      publications: 51,
      hIndex: 31,
    },
    university: {
      name: 'IIT Kanpur',
      location: 'Kanpur, Uttar Pradesh',
      ranking: 'Top 6 in India',
      website: 'www.iitk.ac.in',
    },
    tags: ['Robotics', 'Autonomous Systems', 'ROS', 'Computer Vision', 'C++', 'Python'],
    status: 'Spring 2026 cohort',
    duration: '10 months',
    stipend: '₹26,000/month',
    requirements: ['Robotics background', 'C++/Python proficiency', 'ROS experience preferred'],
    expectedOutcomes: ['Robot demonstration', 'Conference paper', 'Patent application'],
  },
  {
    id: 6,
    title: 'Cybersecurity & Network Defense',
    description: 'Research advanced cybersecurity techniques and develop intrusion detection systems.',
    professor: {
      name: 'Dr. Anjali Patel',
      email: 'anjali.patel@iitg.ac.in',
      department: 'Computer Science',
      bio: 'Dr. Patel is a cybersecurity expert with extensive experience in network security and threat analysis.',
      publications: 34,
      hIndex: 21,
    },
    university: {
      name: 'IIT Guwahati',
      location: 'Guwahati, Assam',
      ranking: 'Top 7 in India',
      website: 'www.iitg.ac.in',
    },
    tags: ['Cybersecurity', 'Network Security', 'Intrusion Detection', 'Python', 'Linux'],
    status: 'Remote option available',
    duration: '6 months',
    stipend: '₹24,000/month',
    requirements: ['Network security knowledge', 'Programming skills', 'Linux familiarity'],
    expectedOutcomes: ['Security tool development', 'Research publication', 'Industry collaboration'],
  },
]

function Projects() {
  /* Removed menuOpen state as it was only used for the navbar which is now in Layout */
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('title')
  const [filters, setFilters] = useState({
    university: '',
    skill: '',
    status: '',
  })
  const [selectedProject, setSelectedProject] = useState(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('dark')
  }, [])

  /* Removed toggleMenu/closeMenu for navbar */
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const handleProjectClick = (project) => {
    setSelectedProject(project)
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setSelectedProject(null)
  }

  // Get unique values for filters
  const universities = [...new Set(sampleProjects.map((p) => p.university.name))]
  const allSkills = [...new Set(sampleProjects.flatMap((p) => p.tags))]
  const statuses = [...new Set(sampleProjects.map((p) => p.status))]

  // Filter and sort projects
  const filteredProjects = sampleProjects
    .filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.professor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.university.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesUniversity = !filters.university || project.university.name === filters.university
      const matchesSkill = !filters.skill || project.tags.includes(filters.skill)
      const matchesStatus = !filters.status || project.status === filters.status

      return matchesSearch && matchesUniversity && matchesSkill && matchesStatus
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title)
        case 'university':
          return a.university.name.localeCompare(b.university.name)
        case 'professor':
          return a.professor.name.localeCompare(b.professor.name)
        case 'duration':
          return parseInt(a.duration) - parseInt(b.duration)
        default:
          return 0
      }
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
            <p className="pill subtle">Research Projects</p>
            <h1>Explore Available Research Projects</h1>
            <p className="subhead">
              Connect with professors and universities to find the perfect research opportunity.
            </p>
          </div>

          <div className="projects-controls">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search projects, professors, or universities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="filters-row">
              <select
                className="filter-select"
                value={filters.university}
                onChange={(e) => handleFilterChange('university', e.target.value)}
              >
                <option value="">All Universities</option>
                {universities.map((uni) => (
                  <option key={uni} value={uni}>
                    {uni}
                  </option>
                ))}
              </select>

              <select
                className="filter-select"
                value={filters.skill}
                onChange={(e) => handleFilterChange('skill', e.target.value)}
              >
                <option value="">All Skills</option>
                {allSkills.map((skill) => (
                  <option key={skill} value={skill}>
                    {skill}
                  </option>
                ))}
              </select>

              <select
                className="filter-select"
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
              >
                <option value="">All Status</option>
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              <select
                className="filter-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="title">Sort by Title</option>
                <option value="university">Sort by University</option>
                <option value="professor">Sort by Professor</option>
                <option value="duration">Sort by Duration</option>
              </select>
            </div>
          </div>

          <div className="projects-stats">
            <span className="stat-badge">{filteredProjects.length} projects found</span>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="project-card"
                onClick={() => handleProjectClick(project)}
              >
                <div className="project-header">
                  <div className="tag-row">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <span className="status-badge">{project.status}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-meta">
                  <div className="meta-item">
                    <span className="meta-label">Professor</span>
                    <span className="meta-value">{project.professor.name}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">University</span>
                    <span className="meta-value">{project.university.name}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Duration</span>
                    <span className="meta-value">{project.duration}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Stipend</span>
                    <span className="meta-value">{project.stipend}</span>
                  </div>
                </div>
                <button className="primary-btn small full">View Details</button>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="no-results">
              <p>No projects found matching your criteria.</p>
              <button className="ghost-btn" onClick={() => {
                setSearchQuery('')
                setFilters({ university: '', skill: '', status: '' })
              }}>
                Clear filters
              </button>
            </div>
          )}
        </section>
      </main>

      {showModal && selectedProject && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            
            <div className="modal-header">
              <div className="tag-row">
                {selectedProject.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <h2>{selectedProject.title}</h2>
              <p className="subhead">{selectedProject.description}</p>
            </div>

            <div className="modal-sections">
              <div className="modal-section">
                <h3>Project Details</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Status</span>
                    <span className="detail-value">{selectedProject.status}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Duration</span>
                    <span className="detail-value">{selectedProject.duration}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Stipend</span>
                    <span className="detail-value">{selectedProject.stipend}</span>
                  </div>
                </div>
              </div>

              <div className="modal-section">
                <h3>Professor Information</h3>
                <div className="professor-card">
                  <h4>{selectedProject.professor.name}</h4>
                  <p className="muted">{selectedProject.professor.department}</p>
                  <p>{selectedProject.professor.bio}</p>
                  <div className="professor-stats">
                    <div className="stat-item">
                      <span className="stat-label">Publications</span>
                      <span className="stat-value">{selectedProject.professor.publications}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">h-index</span>
                      <span className="stat-value">{selectedProject.professor.hIndex}</span>
                    </div>
                  </div>
                  <a href={`mailto:${selectedProject.professor.email}`} className="contact-link">
                    Contact: {selectedProject.professor.email}
                  </a>
                </div>
              </div>

              <div className="modal-section">
                <h3>University Information</h3>
                <div className="university-card">
                  <h4>{selectedProject.university.name}</h4>
                  <p className="muted">{selectedProject.university.location}</p>
                  <div className="university-details">
                    <div className="detail-item">
                      <span className="detail-label">Ranking</span>
                      <span className="detail-value">{selectedProject.university.ranking}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Website</span>
                      <a href={`https://${selectedProject.university.website}`} target="_blank" rel="noopener noreferrer" className="detail-value link">
                        {selectedProject.university.website}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-section">
                <h3>Requirements</h3>
                <ul className="requirements-list">
                  {selectedProject.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h3>Expected Outcomes</h3>
                <ul className="outcomes-list">
                  {selectedProject.expectedOutcomes.map((outcome, idx) => (
                    <li key={idx}>{outcome}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="modal-actions">
              <button className="primary-btn large">Apply Now</button>
              <button className="ghost-btn large" onClick={closeModal}>Close</button>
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

export default Projects

