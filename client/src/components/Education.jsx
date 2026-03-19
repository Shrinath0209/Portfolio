import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'
import './Education.css'

const Education = () => {
  return (
    <section id="education" className="section reveal">
      <div className="container">
        <div className="section-header">
          <h2>Education</h2>
          <p>My academic background</p>
        </div>

        <div className="education-card reveal reveal-delay-1">
          <div className="edu-icon-wrapper">
            <FaGraduationCap />
          </div>

          <div className="edu-content">
            <h3>B.Tech in Computer Science and Engineering</h3>
            <h4>Lovely Professional University</h4>

            <div className="edu-meta">
              <span className="edu-meta-item">
                <FaMapMarkerAlt /> Punjab, India
              </span>
              <span className="edu-meta-item">
                <FaCalendarAlt /> 2023 – 2027
              </span>
            </div>

            <div className="edu-cgpa">
              <span className="cgpa-label">CGPA</span>
              <span className="cgpa-value">6.97</span>
              <span className="cgpa-scale">/ 10</span>
            </div>

            <p className="edu-desc">
              Studying core computer science subjects including Data Structures, Algorithms,
              Operating Systems, DBMS, and Computer Networks. Actively participating in
              coding competitions and building real-world projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
