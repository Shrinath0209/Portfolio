import './Projects.css'
import mockupImage from '../assets/plant_disease_ai_mockup_v2.png' // This will be the generated image

const AIPreview = () => {
  return (
    <div className="ai-preview" style={{ width: '100%', height: '150px', background: '#0e1228', borderRadius: '8px', overflow: 'hidden', position: 'relative' }}>
        <img 
            src={mockupImage} 
            alt="AI Plant Disease Prediction" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
        <div className="ai-overlay" style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(16, 185, 129, 0.2)', padding: '5px 10px', borderRadius: '4px', border: '1px solid rgba(16, 185, 129, 0.4)', backdropFilter: 'blur(4px)' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#10B981' }}>● AI SCANNING...</span>
        </div>
    </div>
  )
}

export default AIPreview
