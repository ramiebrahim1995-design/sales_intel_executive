import React from 'react'

export default function MetricCard({ icon: Icon, label, value, subtext, color = 'emerald' }) {
  const colorClasses = {
    emerald: 'bg-emerald-600/20 text-emerald-400 border-emerald-600/30',
    gold: 'bg-amber-500/20 text-amber-400 border-gold-500/30',
  }

  return (
    <div className={`card border ${colorClasses[color]} hover:shadow-lg transition-all`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-slate-300 text-sm mb-1">{label}</p>
          <h3 className="text-3xl font-bold text-white">{value}</h3>
        </div>
        <Icon size={32} className="opacity-50" />
      </div>
      <p className="text-xs text-slate-400">{subtext}</p>
    </div>
  )
}
