import { FaCode, FaLaptopCode, FaGraduationCap } from 'react-icons/fa'
import './About.css'

const highlights = [
  {
    icon: <FaLaptopCode />,
    title: 'Full Stack',
    desc: 'Building end-to-end web applications',
  },
  {
    icon: <FaCode />,
    title: 'AI & ML',
    desc: 'Exploring intelligent systems',
  },
  {
    icon: <FaGraduationCap />,
    title: 'CS Student',
    desc: 'B.Tech at LPU (2023–2027)',
  },
]

const About = () => {
  return (
    <section id="about" className="section section-alt reveal">
      <div className="container">
        <div className="section-header">
          <h2>About Me</h2>
          <p>Get to know me better</p>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <p>
              I am a passionate <strong>Computer Science</strong> student at{' '}
              <strong>Lovely Professional University</strong>, currently pursuing my B.Tech
              degree. My interests span across <strong>Artificial Intelligence</strong>,{' '}
              <strong>Machine Learning</strong>, and <strong>Full Stack Development</strong>.
            </p>
            <p>
              With a strong foundation in <strong>Data Structures and Algorithms</strong>, I
              enjoy solving complex problems and building innovative software solutions. I am
              always eager to learn new technologies and apply them to real-world projects
              that create meaningful impact.
            </p>
            <p>
              When I'm not coding, you can find me exploring the latest tech trends,
              contributing to open-source projects, or working on personal side projects
              that challenge my skills and creativity.
            </p>
          </div>

          <div className="about-highlights">
            {highlights.map((item, i) => (
              <div className="highlight-card" key={i}>
                <div className="highlight-icon">{item.icon}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
