import React from 'react'
import { Target, Clock, AlertTriangle } from 'lucide-react'

export default function Visualizer({ stats }) {
  const formatMinutes = (seconds) => (seconds / 60).toFixed(1)

  return (
    <div className="glass" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <h3 style={{ fontSize: '1.1rem', fontWeight: '700', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
        FOCUS METRICS
      </h3>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        <MetricCard 
          icon={<Clock color="var(--accent-primary)" />} 
          label="Deep Focus" 
          value={`${formatMinutes(stats.deepFocusTime)}m`}
          color="var(--accent-primary)"
        />
        <MetricCard 
          icon={<AlertTriangle color="var(--danger)" />} 
          label="Distraction Loss" 
          value={`${formatMinutes(stats.distractionTime)}m`}
          color="var(--danger)"
        />
        <MetricCard 
          icon={<Target color="var(--success)" />} 
          label="Sessions Done" 
          value={stats.sessions}
          color="var(--success)"
        />
      </div>

      <div style={{ marginTop: 'auto', background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '16px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
        <p style={{ fontStyle: 'italic' }}>"Complexity is the enemy of execution."</p>
      </div>
    </div>
  )
}

function MetricCard({ icon, label, value, color }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      <div className="glass" style={{ width: '48px', height: '48px', display: 'grid', placeItems: 'center', borderRadius: '12px' }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{label}</div>
        <div style={{ fontSize: '1.2rem', fontWeight: '700', color: color }}>{value}</div>
      </div>
    </div>
  )
}
