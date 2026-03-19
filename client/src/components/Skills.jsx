import { useEffect, useRef, useState } from 'react'
import { FaCode, FaTools, FaBrain } from 'react-icons/fa'
import './Skills.css'

const skillCategories = [
  {
    title: 'Languages',
    icon: <FaCode />,
    skills: [
      { name: 'C++', level: 85 },
      { name: 'C', level: 80 },
      { name: 'Java', level: 75 },
      { name: 'Python', level: 80 },
      { name: 'JavaScript', level: 78 },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: <FaTools />,
    skills: [
      { name: 'Linux (Ubuntu)', level: 75 },
      { name: 'Git', level: 82 },
      { name: 'GitHub', level: 85 },
      { name: 'SQL', level: 72 },
      { name: 'Bash / Shell', level: 70 },
      { name: 'VS Code', level: 90 },
    ],
  },
  {
    title: 'Core CS Skills',
    icon: <FaBrain />,
    skills: [
      { name: 'Data Structures & Algorithms', level: 85 },
      { name: 'Object Oriented Programming', level: 82 },
      { name: 'Operating Systems', level: 75 },
      { name: 'DBMS', level: 72 },
      { name: 'Computer Networks', level: 70 },
    ],
  },
]

const SkillBar = ({ name, level, animate }) => (
  <div className="skill-item">
    <div className="skill-info">
      <span className="skill-name">{name}</span>
      <span className="skill-percent">{level}%</span>
    </div>
    <div className="skill-bar-track">
      <div
        className="skill-bar-fill"
        style={{ width: animate ? `${level}%` : '0%' }}
      />
    </div>
  </div>
)

const Skills = () => {
  const [animate, setAnimate] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="section reveal" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2>Skills</h2>
          <p>Technologies and tools I work with</p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat, i) => (
            <div className="skill-card" key={i}>
              <div className="skill-card-header">
                <div className="skill-card-icon">{cat.icon}</div>
                <h3>{cat.title}</h3>
              </div>
              <div className="skill-list">
                {cat.skills.map((skill, j) => (
                  <SkillBar
                    key={j}
                    name={skill.name}
                    level={skill.level}
                    animate={animate}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
