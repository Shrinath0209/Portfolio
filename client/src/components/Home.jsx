import { FaArrowRight, FaDownload } from 'react-icons/fa'
import profileImg from '../assets/profile.png'
import './Home.css'

const Home = () => {
  const scrollToProjects = () => {
    const el = document.getElementById('projects')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="home reveal">
      <div className="container home-content">
        <div className="home-avatar reveal-delay-1">
          <div className="avatar-ring">
            <img src={profileImg} alt="Shrinath – CS Student & Developer" />
          </div>
        </div>

        <div className="home-text reveal-delay-2">
          <p className="home-greeting">Hello, I'm</p>
          <h1 className="home-name">Shrinath</h1>
          <p className="home-title">
            B.Tech Computer Science Student <span className="divider">|</span> Full Stack Developer
          </p>
          <p className="home-intro">
            Passionate computer science student with a strong foundation in algorithms,
            data structures, and modern web technologies. I love building innovative
            solutions that make a difference.
          </p>

          <div className="home-buttons">
            <button className="btn btn-primary" onClick={scrollToProjects}>
              View Projects <FaArrowRight className="btn-icon" />
            </button>
            <a 
  className="btn btn-outline" 
  href="/resume.pdf" 
  download="Shrinath_Resume.pdf"
>
  <FaDownload className="btn-icon-left" /> Download Resume
</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
