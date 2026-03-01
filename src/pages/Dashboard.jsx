import React, { useState, useEffect } from 'react'
import { BarChart3, Users, TrendingUp, Award } from 'lucide-react'
import MetricCard from '../components/MetricCard'
import IndustriesChart from '../components/IndustriesChart'

export default function Dashboard() {
  const [metrics, setMetrics] = useState({
    totalLeads: 185,
    highPriorityLeads: 21,
    competitors: 5,
    skills: 3,
  })

  const [industries, setIndustries] = useState([
    { name: 'الخدمات المالية', count: 30, percentage: 16.2 },
    { name: 'الاتصالات', count: 25, percentage: 13.5 },
    { name: 'النفط والغاز', count: 15, percentage: 8.1 },
    { name: 'الحكومة', count: 30, percentage: 16.2 },
    { name: 'التكنولوجيا', count: 30, percentage: 16.2 },
    { name: 'البناء والبنية التحتية', count: 20, percentage: 10.8 },
    { name: 'التجزئة والتجارة الإلكترونية', count: 20, percentage: 10.8 },
    { name: 'التصنيع', count: 20, percentage: 10.8 },
  ])

  return (
    <div className="p-8 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">لوحة التحكم</h1>
        <p className="text-slate-300">مرحباً بك في منصة ذكاء المبيعات من الدرجة التنفيذية</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          icon={Users}
          label="إجمالي العملاء"
          value={metrics.totalLeads}
          subtext="+110 هذا الشهر"
          color="emerald"
        />
        <MetricCard
          icon={TrendingUp}
          label="العملاء ذوو الأولوية العالية"
          value={metrics.highPriorityLeads}
          subtext="النقاط ≥ 9"
          color="gold"
        />
        <MetricCard
          icon={BarChart3}
          label="المنافسين المحللين"
          value={metrics.competitors}
          subtext="أفضل 5 منافسين"
          color="emerald"
        />
        <MetricCard
          icon={Award}
          label="مهارات المبيعات"
          value={metrics.skills}
          subtext="برنامج 12 أسبوع"
          color="gold"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Industries Chart */}
        <IndustriesChart industries={industries} />

        {/* Top Leads */}
        <div className="card">
          <h3 className="text-xl font-bold text-white mb-4">أفضل العملاء</h3>
          <div className="space-y-3">
            {[
              { name: 'أرامكو السعودية', score: 9, industry: 'النفط والغاز' },
              { name: 'البنك الأهلي السعودي', score: 9, industry: 'الخدمات المالية' },
              { name: 'الاتصالات السعودية', score: 9, industry: 'الاتصالات' },
              { name: 'وزارة الاتصالات', score: 8, industry: 'الحكومة' },
              { name: 'ARAMCO Digital', score: 9, industry: 'التكنولوجيا' },
            ].map((lead, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-slate-900 rounded-lg hover:bg-slate-800 transition-all">
                <div>
                  <p className="font-semibold text-white">{lead.name}</p>
                  <p className="text-xs text-slate-400">{lead.industry}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-emerald-600/20 text-emerald-400 rounded-full text-sm font-semibold">
                    {lead.score}/10
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="card">
          <h4 className="text-slate-300 text-sm mb-2">متوسط النقاط</h4>
          <p className="text-3xl font-bold text-gradient">7.7/10</p>
        </div>
        <div className="card">
          <h4 className="text-slate-300 text-sm mb-2">أفضل صناعة</h4>
          <p className="text-xl font-bold text-emerald-400">الخدمات المالية</p>
        </div>
        <div className="card">
          <h4 className="text-slate-300 text-sm mb-2">معدل التحويل المتوقع</h4>
          <p className="text-3xl font-bold text-amber-400">25%</p>
        </div>
      </div>
    </div>
  )
}
