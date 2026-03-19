import './Certifications.css'
import dsaImage from '../assets/certifications/dsa_bootcamp.png'
import nosqlImage from '../assets/certifications/nosql_databases.png'
import tcpIpImage from '../assets/certifications/tcp_ip.png'
import interpersonalImage from '../assets/certifications/interpersonal_communication.png'

const certifications = [
  {
    title: 'Data Structure & Algorithms Bootcamp',
    image: dsaImage,
    provider: 'LPU'
  },
  {
    title: 'TCP/IP and Advanced Topics',
    image: tcpIpImage,
    provider: 'Coursera'
  },
  {
    title: 'Introduction to NoSQL Databases',
    image: nosqlImage,
    provider: 'Coursera'
  },
  {
    title: 'Interpersonal Communication for Engineering Leaders',
    image: interpersonalImage,
    provider: 'Coursera'
  }
]

const Certifications = () => {
  // We duplicate the list to create a seamless loop for the animation
  const doubledCertifications = [...certifications, ...certifications]

  return (
    <section id="certifications" className="section section-alt reveal">
      <div className="container">
        <div className="section-header">
          <h2>Certifications</h2>
          <p>My verified credentials and professional achievements</p>
        </div>

        <div className="cert-slider">
          <div className="cert-track">
            {doubledCertifications.map((cert, index) => (
              <div key={index} className="cert-card-img">
                <img src={cert.image} alt={cert.title} />
                <div className="cert-overlay">
                  <span>{cert.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certifications
