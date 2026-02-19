import React, { useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import { Upload, Loader2, CheckCircle, AlertCircle, ThumbsUp, ThumbsDown } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

function DetectorPage() {
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [modelType, setModelType] = useState('finetuned')
  const [feedbackGiven, setFeedbackGiven] = useState(false)
  
  const containerStyle = {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '2rem'
  }
  
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '2rem',
    marginTop: '2rem'
  }
  
  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImage(file)
      setPreview(URL.createObjectURL(file))
      setResult(null)
      setFeedbackGiven(false)
    }
  }
  
  const handlePredict = async () => {
    if (!image) return
    
    setLoading(true)
    const formData = new FormData()
    formData.append('file', image)
    
    try {
      const res = await axios.post(`/api/predict?model_type=${modelType}`, formData)
      setResult(res.data)
    } catch (error) {
      alert('Error: ' + error.message)
    } finally {
      setLoading(false)
    }
  }
  
  const handleFeedback = async (satisfied) => {
    if (!result || feedbackGiven) return
    
    try {
      await axios.post(`/api/feedback?prediction_id=${result.prediction_id}&satisfied=${satisfied}`)
      setFeedbackGiven(true)
    } catch (error) {
      console.error(error)
    }
  }
  
  return (
    <div style={containerStyle}>
      <div style={{ textAlign: 'center', marginBottom: '2rem', color: 'white' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>
          Disease Detection
        </h1>
        <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>
          Upload a leaf image and choose your AI model
        </p>
      </div>
      
      <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', marginBottom: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
        <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>
          Choose AI Model:
        </label>
        <select
          value={modelType}
          onChange={(e) => setModelType(e.target.value)}
          style={{ width: '100%', padding: '1rem', border: '2px solid var(--border)', borderRadius: '0.5rem', fontSize: '1rem' }}
        >
          <option value="baseline">Baseline Model (ImageNet only) - Demo</option>
          <option value="finetuned">Fine-tuned Model (YOUR trained model!) ⭐</option>
        </select>
      </div>
      
      <div style={gridStyle}>
        <div>
          {!preview ? (
            <div
              style={{
                border: '3px dashed var(--primary)',
                borderRadius: '1rem',
                padding: '3rem',
                textAlign: 'center',
                cursor: 'pointer',
                background: 'white',
                transition: 'all 0.3s'
              }}
              onClick={() => document.getElementById('fileInput').click()}
              onMouseEnter={(e) => e.target.style.background = '#f0fdf4'}
              onMouseLeave={(e) => e.target.style.background = 'white'}
            >
              <Upload size={64} color="#10b981" />
              <h3 style={{ margin: '1rem 0 0.5rem' }}>Click to Upload</h3>
              <p style={{ color: 'var(--text-light)' }}>JPG, PNG, JPEG</p>
              <input
                id="fileInput"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                style={{ display: 'none' }}
              />
            </div>
          ) : (
            <div style={{ background: 'white', padding: '1rem', borderRadius: '1rem' }}>
              <img src={preview} alt="Preview" style={{ width: '100%', borderRadius: '0.5rem' }} />
              <button
                onClick={handlePredict}
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '1rem',
                  background: 'var(--primary)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.5rem',
                  marginTop: '1rem',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
              >
                {loading ? (
                  <>
                    <Loader2 className="spinner" size={20} />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Upload size={20} />
                    Analyze Image
                  </>
                )}
              </button>
            </div>
          )}
        </div>
        
        {result && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '2px solid var(--border)' }}>
              {result.is_healthy ? (
                <CheckCircle size={48} color="#10b981" />
              ) : (
                <AlertCircle size={48} color="#ef4444" />
              )}
              <div>
                <h2 style={{ fontSize: '1.8rem', margin: 0 }}>{result.plant}</h2>
                <p style={{ fontSize: '1.2rem', color: result.is_healthy ? '#10b981' : '#ef4444', margin: 0 }}>
                  {result.disease}
                </p>
              </div>
            </div>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <strong>Confidence:</strong>
                <span style={{ color: 'var(--primary)', fontWeight: '600' }}>{result.confidence}%</span>
              </div>
              <div style={{ width: '100%', height: '12px', background: 'var(--border)', borderRadius: '6px', overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${result.confidence}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  style={{ height: '100%', background: 'linear-gradient(90deg, #10b981, #3b82f6)', borderRadius: '6px' }}
                />
              </div>
            </div>
            
            {!result.is_healthy && (
              <div style={{ background: '#fef3c7', border: '2px solid #fbbf24', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1.5rem' }}>
                <strong style={{ color: '#92400e' }}>💊 Treatment:</strong>
                <p style={{ color: '#78350f', margin: '0.5rem 0 0' }}>{result.treatment}</p>
              </div>
            )}
            
            {result.top_predictions && result.top_predictions.length > 0 && (
              <div style={{ marginBottom: '1.5rem' }}>
                <strong style={{ display: 'block', marginBottom: '0.5rem' }}>Top 5 Predictions:</strong>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={result.top_predictions}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="disease" angle={-45} textAnchor="end" height={80} fontSize={10} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="confidence" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
            
            <div style={{ background: 'var(--bg)', padding: '1.5rem', borderRadius: '0.5rem' }}>
              <h3 style={{ marginBottom: '1rem' }}>Was this helpful?</h3>
              {!feedbackGiven ? (
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button
                    onClick={() => handleFeedback(true)}
                    style={{
                      flex: 1,
                      padding: '1rem',
                      border: '2px solid var(--border)',
                      background: 'white',
                      borderRadius: '0.5rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      fontWeight: '600'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.borderColor = '#10b981'
                      e.target.style.color = '#10b981'
                      e.target.style.background = 'rgba(16, 185, 129, 0.1)'
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.borderColor = 'var(--border)'
                      e.target.style.color = 'inherit'
                      e.target.style.background = 'white'
                    }}
                  >
                    <ThumbsUp size={20} /> Yes
                  </button>
                  <button
                    onClick={() => handleFeedback(false)}
                    style={{
                      flex: 1,
                      padding: '1rem',
                      border: '2px solid var(--border)',
                      background: 'white',
                      borderRadius: '0.5rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      fontWeight: '600'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.borderColor = '#ef4444'
                      e.target.style.color = '#ef4444'
                      e.target.style.background = 'rgba(239, 68, 68, 0.1)'
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.borderColor = 'var(--border)'
                      e.target.style.color = 'inherit'
                      e.target.style.background = 'white'
                    }}
                  >
                    <ThumbsDown size={20} /> No
                  </button>
                </div>
              ) : (
                <p style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle size={20} /> Thank you for your feedback!
                </p>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default DetectorPage
