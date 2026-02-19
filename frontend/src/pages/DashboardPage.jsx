import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import { Activity, TrendingUp, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

function DashboardPage() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    fetchStats()
  }, [])
  
  const fetchStats = async () => {
    setLoading(true)
    try {
      const res = await axios.get('/api/stats')
      setStats(res.data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }
  
  const containerStyle = {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '2rem'
  }
  
  const headerStyle = {
    textAlign: 'center',
    marginBottom: '2rem',
    color: 'white'
  }
  
  const statsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem'
  }
  
  const statCardStyle = {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '1rem',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  }
  
  const iconBoxStyle = (color) => ({
    width: '60px',
    height: '60px',
    borderRadius: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: color
  })
  
  const chartCardStyle = {
    background: 'white',
    padding: '2rem',
    borderRadius: '1rem',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    marginBottom: '2rem'
  }
  
  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6']
  
  if (loading) {
    return (
      <div style={{ ...containerStyle, textAlign: 'center', color: 'white', padding: '4rem' }}>
        <RefreshCw className="spinner" size={48} />
        <p style={{ marginTop: '1rem', fontSize: '1.2rem' }}>Loading dashboard...</p>
      </div>
    )
  }
  
  if (!stats || stats.total_predictions === 0) {
    return (
      <div style={{ ...containerStyle, textAlign: 'center', color: 'white', padding: '4rem' }}>
        <AlertTriangle size={64} />
        <h2 style={{ marginTop: '1rem', fontSize: '2rem' }}>No Data Yet</h2>
        <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Upload images in the Detector tab to see statistics!</p>
      </div>
    )
  }
  
  const plantData = Object.entries(stats.by_plant || {}).map(([name, value]) => ({
    name, value
  }))
  
  const modelData = Object.entries(stats.by_model || {}).map(([name, value]) => ({
    name: name === 'baseline' ? 'Baseline' : 'Fine-tuned',
    value
  }))
  
  const satisfactionData = Object.entries(stats.satisfaction || {}).map(([model, data]) => ({
    model: model === 'baseline' ? 'Baseline' : 'Fine-tuned',
    satisfied: data.satisfied,
    unsatisfied: data.total - data.satisfied,
    rate: data.rate
  }))
  
  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>
          Analytics Dashboard
        </h1>
        <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>
          Track model performance and user satisfaction
        </p>
        <button
          onClick={fetchStats}
          style={{
            marginTop: '1rem',
            padding: '0.75rem 1.5rem',
            background: 'white',
            color: '#667eea',
            border: 'none',
            borderRadius: '0.5rem',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <RefreshCw size={20} /> Refresh
        </button>
      </div>
      
      <div style={statsGridStyle}>
        <motion.div
          style={statCardStyle}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div style={iconBoxStyle('#dbeafe')}>
            <Activity size={28} color="#3b82f6" />
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text)' }}>
              {stats.total_predictions}
            </div>
            <div style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Total Scans</div>
          </div>
        </motion.div>
        
        <motion.div
          style={statCardStyle}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div style={iconBoxStyle('#d1fae5')}>
            <CheckCircle size={28} color="#10b981" />
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text)' }}>
              {stats.healthy_count}
            </div>
            <div style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Healthy Plants</div>
          </div>
        </motion.div>
        
        <motion.div
          style={statCardStyle}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div style={iconBoxStyle('#fee2e2')}>
            <AlertTriangle size={28} color="#ef4444" />
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text)' }}>
              {stats.diseased_count}
            </div>
            <div style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Diseased Plants</div>
          </div>
        </motion.div>
        
        <motion.div
          style={statCardStyle}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div style={iconBoxStyle('#fef3c7')}>
            <TrendingUp size={28} color="#f59e0b" />
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text)' }}>
              {Object.values(stats.satisfaction || {}).reduce((sum, s) => sum + s.total, 0)}
            </div>
            <div style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>User Feedback</div>
          </div>
        </motion.div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
        {plantData.length > 0 && (
          <motion.div
            style={chartCardStyle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 style={{ marginBottom: '1rem' }}>Plant Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={plantData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {plantData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        )}
        
        {modelData.length > 0 && (
          <motion.div
            style={chartCardStyle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 style={{ marginBottom: '1rem' }}>Model Usage</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={modelData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        )}
      </div>
      
      {satisfactionData.length > 0 && (
        <motion.div
          style={chartCardStyle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 style={{ marginBottom: '1rem' }}>🏆 Model Satisfaction Ratings</h2>
          {satisfactionData.map((item, index) => (
            <div key={index} style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <strong>{item.model}</strong>
                <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)' }}>
                  {item.rate}%
                </span>
              </div>
              <div style={{ width: '100%', height: '12px', background: 'var(--border)', borderRadius: '6px', overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.rate}%` }}
                  transition={{ duration: 1 }}
                  style={{ height: '100%', background: 'linear-gradient(90deg, #10b981, #3b82f6)', borderRadius: '6px' }}
                />
              </div>
              <div style={{ display: 'flex', gap: '2rem', marginTop: '0.5rem', fontSize: '0.9rem', color: 'var(--text-light)' }}>
                <span>👍 {item.satisfied} helpful</span>
                <span>👎 {item.unsatisfied} not helpful</span>
              </div>
            </div>
          ))}
        </motion.div>
      )}
      
      {stats.recent && stats.recent.length > 0 && (
        <motion.div
          style={chartCardStyle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 style={{ marginBottom: '1rem' }}>Recent Predictions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {stats.recent.map((pred, index) => (
              <div
                key={index}
                style={{
                  padding: '1rem',
                  background: 'var(--bg)',
                  borderRadius: '0.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <strong>{pred.plant}</strong> - {pred.disease}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                    {pred.confidence}%
                  </span>
                  {pred.is_healthy ? (
                    <CheckCircle size={20} color="#10b981" />
                  ) : (
                    <AlertTriangle size={20} color="#ef4444" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default DashboardPage
