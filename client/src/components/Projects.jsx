import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import SnakePreview from './SnakePreview'
import AIPreview from './AIPreview'
import './Projects.css'

const projects = [
  {
    title: 'Snake Game Using Linked List',
    description:
      'Implemented a classic snake game using Linked List for dynamic snake body movement and collision detection. Features include score tracking, increasing difficulty, and smooth DOM-based rendering.',
    tech: ['JavaScript', 'HTML', 'CSS', 'DOM Manipulation', 'Data Structures'],
    github: 'https://github.com/Shrinath0209/Snake_Game.git',
    color: '#10B981',
    preview: <SnakePreview />
  },
  {
    title: 'AI Driven Plant Disease Prediction',
    description:
      'Built an AI system that detects plant leaf diseases using CNN and image processing. The model analyzes uploaded leaf images and predicts disease type with high accuracy, helping farmers take timely action.',
    tech: ['Python', 'CNN', 'OpenCV', 'Flask'],
    github:
      'https://github.com/Shrinath0209/AI-Driven-Crop-Disease-Prediction-with-Leaf-Image-Analysis.git',
    color: '#F59E0B',
    preview: <AIPreview />
  },
]

const Projects = () => {
  return (
    <section id="projects" className="section section-alt reveal">
      <div className="container">
        <div className="section-header">
          <h2>Projects</h2>
          <p>Some things I&apos;ve built</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div className="project-card" key={i}>
              <div
                className="project-accent"
                style={{ background: project.color }}
              />
              
              <div className="project-preview-container">
                {project.preview}
              </div>

              <div className="project-content">
                <div className="project-header">
                  <h3>{project.title}</h3>
                  <div className="project-links">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      title="View on GitHub"
                    >
                      <FaGithub />
                    </a>
                  </div>
                </div>

                <p className="project-desc">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((t, j) => (
                    <span className="tech-tag" key={j}>
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-view-btn"
                >
                  View Project <FaExternalLinkAlt />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
