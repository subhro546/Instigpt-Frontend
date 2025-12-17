import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../style/App.css'

const sampleProfessors = [
  {
    id: 1,
    name: 'Dr. Aditi Narayan',
    title: 'Professor',
    email: 'aditi.narayan@iitb.ac.in',
    department: 'Computer Science & Engineering',
    university: {
      name: 'IIT Bombay',
      location: 'Mumbai, Maharashtra',
      ranking: 'Top 3 in India',
      website: 'www.iitb.ac.in',
    },
    bio: 'Dr. Aditi Narayan is a leading researcher in medical AI with over 15 years of experience. Her work focuses on developing trustworthy AI systems for healthcare applications, with particular emphasis on explainable AI and bias mitigation.',
    researchAreas: ['Medical AI', 'Deep Learning', 'Healthcare Informatics', 'Explainable AI'],
    publications: 45,
    hIndex: 28,
    citations: 3200,
    activeProjects: 3,
    availablePositions: 2,
    tags: ['Deep Learning', 'Imaging', 'Clinical Data', 'Python', 'TensorFlow'],
    education: [
      { degree: 'Ph.D. in Computer Science', institution: 'Stanford University', year: '2008' },
      { degree: 'M.S. in Computer Science', institution: 'IIT Delhi', year: '2004' },
    ],
    awards: [
      'Best Paper Award, MICCAI 2020',
      'Young Researcher Award, ACM 2018',
      'Google Faculty Research Award 2019',
    ],
    projects: [
      { title: 'AI for Healthcare', status: 'Accepting for Spring 2026' },
      { title: 'Medical Image Analysis', status: 'Ongoing' },
      { title: 'Clinical Decision Support', status: 'Accepting applications' },
    ],
  },
  {
    id: 2,
    name: 'Prof. Arjun Mehta',
    title: 'Professor',
    email: 'arjun.mehta@iisc.ac.in',
    department: 'Materials Science',
    university: {
      name: 'IISc Bengaluru',
      location: 'Bangalore, Karnataka',
      ranking: 'Top 1 in India',
      website: 'www.iisc.ac.in',
    },
    bio: 'Prof. Mehta specializes in quantum materials and has published extensively in Nature and Science journals. His research bridges theoretical physics and experimental materials science, with applications in quantum computing and energy storage.',
    researchAreas: ['Quantum Materials', 'Computational Materials', 'Nanotechnology', 'Quantum Computing'],
    publications: 62,
    hIndex: 35,
    citations: 5800,
    activeProjects: 4,
    availablePositions: 3,
    tags: ['Material Science', 'Simulation', 'Nanotech', 'Quantum Computing', 'DFT'],
    education: [
      { degree: 'Ph.D. in Physics', institution: 'MIT', year: '2006' },
      { degree: 'M.Sc. in Physics', institution: 'IISc Bangalore', year: '2002' },
    ],
    awards: [
      'Shanti Swarup Bhatnagar Prize 2019',
      'Nature Research Award 2020',
      'Fellow, Indian Academy of Sciences',
    ],
    projects: [
      { title: 'Quantum Materials Research', status: 'Remote option available' },
      { title: '2D Materials Synthesis', status: 'Ongoing' },
      { title: 'Quantum Device Fabrication', status: 'Accepting applications' },
      { title: 'Computational Materials Design', status: 'Ongoing' },
    ],
  },
  {
    id: 3,
    name: 'Dr. Neel Roy',
    title: 'Associate Professor',
    email: 'neel.roy@iitm.ac.in',
    department: 'Environmental Engineering',
    university: {
      name: 'IIT Madras',
      location: 'Chennai, Tamil Nadu',
      ranking: 'Top 5 in India',
      website: 'www.iitm.ac.in',
    },
    bio: 'Dr. Roy leads interdisciplinary research on climate systems and has advised multiple government agencies. His work combines climate modeling, data science, and policy analysis to address environmental challenges.',
    researchAreas: ['Climate Modeling', 'Environmental Data Science', 'Policy Analysis', 'Sustainability'],
    publications: 38,
    hIndex: 22,
    citations: 2100,
    activeProjects: 2,
    availablePositions: 1,
    tags: ['Modeling', 'Data Viz', 'Policy', 'Climate Science', 'Python', 'R'],
    education: [
      { degree: 'Ph.D. in Environmental Engineering', institution: 'UC Berkeley', year: '2010' },
      { degree: 'M.Tech in Civil Engineering', institution: 'IIT Kanpur', year: '2006' },
    ],
    awards: [
      'Early Career Award, DST 2015',
      'Best Research Paper, ASCE 2018',
      'Climate Research Excellence Award 2021',
    ],
    projects: [
      { title: 'Climate Systems Lab', status: 'Stipend + publication track' },
      { title: 'Urban Climate Modeling', status: 'Ongoing' },
    ],
  },
  {
    id: 4,
    name: 'Dr. Priya Sharma',
    title: 'Assistant Professor',
    email: 'priya.sharma@iitd.ac.in',
    department: 'Information Technology',
    university: {
      name: 'IIT Delhi',
      location: 'New Delhi',
      ranking: 'Top 4 in India',
      website: 'www.iitd.ac.in',
    },
    bio: 'Dr. Sharma is an expert in distributed systems and blockchain technology with industry partnerships. Her research focuses on scalable blockchain architectures and their applications in supply chain and finance.',
    researchAreas: ['Blockchain Technology', 'Distributed Systems', 'Cryptocurrency', 'Smart Contracts'],
    publications: 29,
    hIndex: 18,
    citations: 1500,
    activeProjects: 2,
    availablePositions: 2,
    tags: ['Blockchain', 'Smart Contracts', 'Supply Chain', 'Solidity', 'Web3'],
    education: [
      { degree: 'Ph.D. in Computer Science', institution: 'IIT Delhi', year: '2015' },
      { degree: 'M.Tech in IT', institution: 'IIT Delhi', year: '2011' },
    ],
    awards: [
      'Young Faculty Award, IIT Delhi 2018',
      'Best Paper Award, IEEE Blockchain 2020',
    ],
    projects: [
      { title: 'Blockchain for Supply Chain', status: 'Accepting applications' },
      { title: 'DeFi Protocols Research', status: 'Ongoing' },
    ],
  },
  {
    id: 5,
    name: 'Prof. Vikram Singh',
    title: 'Professor',
    email: 'vikram.singh@iitk.ac.in',
    department: 'Mechanical Engineering',
    university: {
      name: 'IIT Kanpur',
      location: 'Kanpur, Uttar Pradesh',
      ranking: 'Top 6 in India',
      website: 'www.iitk.ac.in',
    },
    bio: 'Prof. Singh leads the Robotics Lab with expertise in autonomous systems and human-robot interaction. His research spans mobile robotics, manipulation, and AI for robotics applications.',
    researchAreas: ['Robotics', 'Autonomous Systems', 'Human-Robot Interaction', 'Mobile Robotics'],
    publications: 51,
    hIndex: 31,
    citations: 4200,
    activeProjects: 3,
    availablePositions: 2,
    tags: ['Robotics', 'Autonomous Systems', 'ROS', 'Computer Vision', 'C++', 'Python'],
    education: [
      { degree: 'Ph.D. in Mechanical Engineering', institution: 'ETH Zurich', year: '2007' },
      { degree: 'M.Tech in Mechanical Engineering', institution: 'IIT Kanpur', year: '2003' },
    ],
    awards: [
      'IEEE Robotics Award 2019',
      'Best Paper Award, ICRA 2020',
      'Fellow, Indian National Academy of Engineering',
    ],
    projects: [
      { title: 'Robotics & Autonomous Systems', status: 'Spring 2026 cohort' },
      { title: 'Human-Robot Collaboration', status: 'Ongoing' },
      { title: 'Autonomous Navigation', status: 'Accepting applications' },
    ],
  },
  {
    id: 6,
    name: 'Dr. Anjali Patel',
    title: 'Associate Professor',
    email: 'anjali.patel@iitg.ac.in',
    department: 'Computer Science',
    university: {
      name: 'IIT Guwahati',
      location: 'Guwahati, Assam',
      ranking: 'Top 7 in India',
      website: 'www.iitg.ac.in',
    },
    bio: 'Dr. Patel is a cybersecurity expert with extensive experience in network security and threat analysis. Her research focuses on intrusion detection, malware analysis, and secure communication protocols.',
    researchAreas: ['Cybersecurity', 'Network Security', 'Threat Analysis', 'Cryptography'],
    publications: 34,
    hIndex: 21,
    citations: 1800,
    activeProjects: 2,
    availablePositions: 1,
    tags: ['Cybersecurity', 'Network Security', 'Intrusion Detection', 'Python', 'Linux'],
    education: [
      { degree: 'Ph.D. in Computer Science', institution: 'IIT Bombay', year: '2012' },
      { degree: 'M.Tech in Computer Science', institution: 'IIT Guwahati', year: '2008' },
    ],
    awards: [
      'Young Scientist Award, DST 2016',
      'Best Paper Award, IEEE Security 2019',
      'Cybersecurity Excellence Award 2020',
    ],
    projects: [
      { title: 'Cybersecurity & Network Defense', status: 'Remote option available' },
      { title: 'Malware Analysis Framework', status: 'Ongoing' },
    ],
  },
]

function Professors() {
  /* Removed menuOpen state */
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [filters, setFilters] = useState({
    university: '',
    department: '',
    researchArea: '',
  })
  const [selectedProfessor, setSelectedProfessor] = useState(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('dark')
  }, [])

  /* Removed toggleMenu/closeMenu */
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const handleProfessorClick = (professor) => {
    setSelectedProfessor(professor)
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setSelectedProfessor(null)
  }

  // Get unique values for filters
  const universities = [...new Set(sampleProfessors.map((p) => p.university.name))]
  const departments = [...new Set(sampleProfessors.map((p) => p.department))]
  const allResearchAreas = [...new Set(sampleProfessors.flatMap((p) => p.researchAreas))]

  // Filter and sort professors
  const filteredProfessors = sampleProfessors
    .filter((professor) => {
      const matchesSearch =
        professor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        professor.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        professor.university.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        professor.researchAreas.some((area) => area.toLowerCase().includes(searchQuery.toLowerCase())) ||
        professor.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesUniversity = !filters.university || professor.university.name === filters.university
      const matchesDepartment = !filters.department || professor.department === filters.department
      const matchesResearchArea =
        !filters.researchArea || professor.researchAreas.includes(filters.researchArea)

      return matchesSearch && matchesUniversity && matchesDepartment && matchesResearchArea
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'university':
          return a.university.name.localeCompare(b.university.name)
        case 'publications':
          return b.publications - a.publications
        case 'hIndex':
          return b.hIndex - a.hIndex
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
            <p className="pill subtle">Faculty Network</p>
            <h1>Connect with Leading Professors</h1>
            <p className="subhead">
              Discover verified faculty profiles, research areas, and available positions across top universities.
            </p>
          </div>

          <div className="projects-controls">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search professors, departments, or research areas..."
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
                value={filters.department}
                onChange={(e) => handleFilterChange('department', e.target.value)}
              >
                <option value="">All Departments</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>

              <select
                className="filter-select"
                value={filters.researchArea}
                onChange={(e) => handleFilterChange('researchArea', e.target.value)}
              >
                <option value="">All Research Areas</option>
                {allResearchAreas.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>

              <select
                className="filter-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Sort by Name</option>
                <option value="university">Sort by University</option>
                <option value="publications">Sort by Publications</option>
                <option value="hIndex">Sort by h-index</option>
              </select>
            </div>
          </div>

          <div className="projects-stats">
            <span className="stat-badge">{filteredProfessors.length} professors found</span>
          </div>

          <div className="projects-grid">
            {filteredProfessors.map((professor) => (
              <div
                key={professor.id}
                className="project-card professor-card"
                onClick={() => handleProfessorClick(professor)}
              >
                <div className="professor-card-header">
                  <div className="professor-title-section">
                    <h3>{professor.name}</h3>
                    <p className="professor-title">{professor.title}</p>
                  </div>
                  <div className="professor-stats-mini">
                    <div className="stat-mini">
                      <span className="stat-mini-value">{professor.publications}</span>
                      <span className="stat-mini-label">Publications</span>
                    </div>
                    <div className="stat-mini">
                      <span className="stat-mini-value">{professor.hIndex}</span>
                      <span className="stat-mini-label">h-index</span>
                    </div>
                  </div>
                </div>
                <p className="muted">{professor.department}</p>
                <p className="muted">{professor.university.name}</p>
                <p className="project-description">{professor.bio}</p>
                <div className="tag-row">
                  {professor.researchAreas.slice(0, 4).map((area) => (
                    <span key={area}>{area}</span>
                  ))}
                </div>
                <div className="project-meta">
                  <div className="meta-item">
                    <span className="meta-label">Active Projects</span>
                    <span className="meta-value">{professor.activeProjects}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Available Positions</span>
                    <span className="meta-value">{professor.availablePositions}</span>
                  </div>
                </div>
                <button className="primary-btn small full">View Profile</button>
              </div>
            ))}
          </div>

          {filteredProfessors.length === 0 && (
            <div className="no-results">
              <p>No professors found matching your criteria.</p>
              <button
                className="ghost-btn"
                onClick={() => {
                  setSearchQuery('')
                  setFilters({ university: '', department: '', researchArea: '' })
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
      </main>

      {showModal && selectedProfessor && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>

            <div className="modal-header">
              <div className="professor-modal-header">
                <div>
                  <h2>{selectedProfessor.name}</h2>
                  <p className="professor-title">{selectedProfessor.title}</p>
                  <p className="muted">{selectedProfessor.department}</p>
                  <p className="muted">{selectedProfessor.university.name}</p>
                </div>
                <div className="professor-stats-large">
                  <div className="stat-large">
                    <span className="stat-large-value">{selectedProfessor.publications}</span>
                    <span className="stat-large-label">Publications</span>
                  </div>
                  <div className="stat-large">
                    <span className="stat-large-value">{selectedProfessor.hIndex}</span>
                    <span className="stat-large-label">h-index</span>
                  </div>
                  <div className="stat-large">
                    <span className="stat-large-value">{selectedProfessor.citations}</span>
                    <span className="stat-large-label">Citations</span>
                  </div>
                </div>
              </div>
              <p className="subhead">{selectedProfessor.bio}</p>
              <a href={`mailto:${selectedProfessor.email}`} className="contact-link">
                Contact: {selectedProfessor.email}
              </a>
            </div>

            <div className="modal-sections">
              <div className="modal-section">
                <h3>Research Areas</h3>
                <div className="tag-row">
                  {selectedProfessor.researchAreas.map((area) => (
                    <span key={area}>{area}</span>
                  ))}
                </div>
              </div>

              <div className="modal-section">
                <h3>University Information</h3>
                <div className="university-card">
                  <h4>{selectedProfessor.university.name}</h4>
                  <p className="muted">{selectedProfessor.university.location}</p>
                  <div className="university-details">
                    <div className="detail-item">
                      <span className="detail-label">Ranking</span>
                      <span className="detail-value">{selectedProfessor.university.ranking}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Website</span>
                      <a
                        href={`https://${selectedProfessor.university.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="detail-value link"
                      >
                        {selectedProfessor.university.website}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-section">
                <h3>Education</h3>
                <div className="education-list">
                  {selectedProfessor.education.map((edu, idx) => (
                    <div key={idx} className="education-item">
                      <div className="education-degree">{edu.degree}</div>
                      <div className="education-details">
                        <span>{edu.institution}</span>
                        <span className="education-year">{edu.year}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-section">
                <h3>Awards & Recognition</h3>
                <ul className="awards-list">
                  {selectedProfessor.awards.map((award, idx) => (
                    <li key={idx}>{award}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h3>Active Projects</h3>
                <div className="projects-list">
                  {selectedProfessor.projects.map((project, idx) => (
                    <div key={idx} className="project-item">
                      <div className="project-item-title">{project.title}</div>
                      <span className="status-badge">{project.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-section">
                <h3>Skills & Technologies</h3>
                <div className="tag-row">
                  {selectedProfessor.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button className="primary-btn large">Request Introduction</button>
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

export default Professors

