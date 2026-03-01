import React from 'react'

export default function IndustriesChart({ industries }) {
  const colors = [
    'bg-emerald-600',
    'bg-emerald-500',
    'bg-amber-500',
    'bg-amber-400',
    'bg-emerald-400',
    'bg-amber-600',
    'bg-emerald-700',
    'bg-gold-700',
  ]

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-white mb-6">أفضل الصناعات هذا الشهر</h3>
      
      <div className="space-y-4">
        {industries.map((industry, idx) => (
          <div key={idx}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-300 font-medium">{industry.name}</span>
              <span className="text-sm font-bold text-emerald-400">{industry.percentage}%</span>
            </div>
            <div className="w-full bg-slate-900 rounded-full h-3 overflow-hidden">
              <div
                className={`h-full ${colors[idx]} transition-all duration-500 rounded-full shadow-lg`}
                style={{ width: `${industry.percentage}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 mt-1">{industry.count} عميل</p>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 p-4 bg-slate-900 rounded-lg border border-slate-700">
        <p className="text-sm text-slate-300">
          <span className="text-emerald-400 font-semibold">الخدمات المالية والحكومة والتكنولوجيا</span> هي أفضل 3 صناعات للتركيز عليها هذا الشهر
        </p>
      </div>
    </div>
  )
}
