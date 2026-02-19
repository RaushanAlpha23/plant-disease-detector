import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Shield, TrendingUp } from 'lucide-react'

function HomePage() {
  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '4rem 2rem'
  }
  
  const heroStyle = {
    textAlign: 'center',
    marginBottom: '4rem'
  }
  
  const titleStyle = {
    fontSize: '3.5rem',
    fontWeight: '800',
    marginBottom: '1.5rem',
    color: 'white',
    textShadow: '0 2px 10px rgba(0,0,0,0.2)'
  }
  
  const subtitleStyle = {
    fontSize: '1.3rem',
    color: 'rgba(255,255,255,0.9)',
    marginBottom: '2rem'
  }
  
  const btnStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '1rem 2rem',
    background: 'white',
    color: '#667eea',
    textDecoration: 'none',
    borderRadius: '0.75rem',
    fontWeight: '600',
    fontSize: '1.1rem',
    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
    transition: 'transform 0.3s'
  }
  
  const featuresStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
    marginTop: '4rem'
  }
  
  const featureCardStyle = {
    background: 'white',
    padding: '2rem',
    borderRadius: '1rem',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    textAlign: 'center'
  }
  
  const iconStyle = {
    width: '64px',
    height: '64px',
    background: 'linear-gradient(135deg, #10b981, #3b82f6)',
    borderRadius: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1rem',
    color: 'white'
  }
  
  const features = [
    { icon: Zap, title: 'Two AI Models', desc: 'Compare baseline vs your fine-tuned model' },
    { icon: Shield, title: 'High Accuracy', desc: 'Up to 95% accuracy with your trained model' },
    { icon: TrendingUp, title: 'Analytics Dashboard', desc: 'Track performance and user satisfaction' }
  ]
  
  return (
    <div style={containerStyle}>
      <motion.div
        style={heroStyle}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 style={titleStyle}>
          Protect Your Plants with AI Technology
        </h1>
        <p style={subtitleStyle}>
          Upload a leaf image and get instant disease detection with treatment recommendations
        </p>
        <Link
          to="/detector"
          style={btnStyle}
          onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
        >
          Start Detection <ArrowRight size={20} />
        </Link>
      </motion.div>
      
      <div style={featuresStyle}>
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <motion.div
              key={index}
              style={featureCardStyle}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              whileHover={{ y: -8 }}
            >
              <div style={iconStyle}>
                <Icon size={32} />
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-light)' }}>{feature.desc}</p>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default HomePage
