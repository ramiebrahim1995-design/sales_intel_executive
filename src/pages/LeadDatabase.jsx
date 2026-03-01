import React, { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2, Search, Copy, Check } from 'lucide-react'
import LeadModal from '../components/LeadModal'

const initialLeads = [
  { id: 1, name: 'أرامكو السعودية', industry: 'النفط والغاز', city: 'الرياض', contact: 'مدير التطوير', score: 9, news: 'تحول رقمي لرؤية 2030' },
  { id: 2, name: 'البنك الأهلي السعودي', industry: 'الخدمات المالية', city: 'الرياض', contact: 'مدير التدريب', score: 9, news: 'تطوير خدمات البنك الرقمية' },
  { id: 3, name: 'الاتصالات السعودية', industry: 'الاتصالات', city: 'الرياض', contact: 'مدير التطوير', score: 9, news: 'نشر شبكات 5G' },
  { id: 4, name: 'وزارة الاتصالات', industry: 'الحكومة', city: 'الرياض', contact: 'مدير التدريب', score: 8, news: 'التحول الرقمي' },
  { id: 5, name: 'ARAMCO Digital', industry: 'التكنولوجيا', city: 'الرياض', contact: 'مدير التطوير', score: 9, news: 'مبادرات الذكاء الاصطناعي' },
]

export default function LeadDatabase() {
  const [leads, setLeads] = useState(initialLeads)
  const [filteredLeads, setFilteredLeads] = useState(leads)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedIndustry, setSelectedIndustry] = useState('الكل')
  const [showModal, setShowModal] = useState(false)
  const [editingLead, setEditingLead] = useState(null)
  const [copiedId, setCopiedId] = useState(null)

  const industries = ['الكل', 'النفط والغاز', 'الخدمات المالية', 'الاتصالات', 'الحكومة', 'التكنولوجيا']

  // Filter leads
  useEffect(() => {
    let filtered = leads
    
    if (searchTerm) {
      filtered = filtered.filter(lead =>
        lead.name.includes(searchTerm) || lead.contact.includes(searchTerm)
      )
    }
    
    if (selectedIndustry !== 'الكل') {
      filtered = filtered.filter(lead => lead.industry === selectedIndustry)
    }
    
    setFilteredLeads(filtered)
  }, [searchTerm, selectedIndustry, leads])

  const handleAddLead = (newLead) => {
    if (editingLead) {
      setLeads(leads.map(l => l.id === editingLead.id ? { ...newLead, id: editingLead.id } : l))
    } else {
      setLeads([...leads, { ...newLead, id: Date.now() }])
    }
    setShowModal(false)
    setEditingLead(null)
  }

  const handleDeleteLead = (id) => {
    setLeads(leads.filter(l => l.id !== id))
  }

  const handleEditLead = (lead) => {
    setEditingLead(lead)
    setShowModal(true)
  }

  const handleCopyEmail = (leadName) => {
    const email = `contact@${leadName.toLowerCase().replace(/\s+/g, '')}.com`
    navigator.clipboard.writeText(email)
    setCopiedId(leadName)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="p-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">قاعدة العملاء</h1>
          <p className="text-slate-300">إدارة وتتبع جميع العملاء المحتملين</p>
        </div>
        <button
          onClick={() => {
            setEditingLead(null)
            setShowModal(true)
          }}
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus size={20} />
          إضافة عميل جديد
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="relative">
          <Search className="absolute right-3 top-3 text-slate-500" size={20} />
          <input
            type="text"
            placeholder="ابحث عن عميل..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-10 pl-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
          />
        </div>
        <select
          value={selectedIndustry}
          onChange={(e) => setSelectedIndustry(e.target.value)}
          className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
        >
          {industries.map(ind => (
            <option key={ind} value={ind}>{ind}</option>
          ))}
        </select>
      </div>

      {/* Leads Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-900">
                <th className="px-6 py-4 text-right text-slate-300 font-semibold">اسم الشركة</th>
                <th className="px-6 py-4 text-right text-slate-300 font-semibold">الصناعة</th>
                <th className="px-6 py-4 text-right text-slate-300 font-semibold">المدينة</th>
                <th className="px-6 py-4 text-right text-slate-300 font-semibold">جهة الاتصال</th>
                <th className="px-6 py-4 text-right text-slate-300 font-semibold">النقاط</th>
                <th className="px-6 py-4 text-center text-slate-300 font-semibold">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="border-b border-slate-700 hover:bg-slate-800 transition-all">
                  <td className="px-6 py-4 font-semibold text-white">{lead.name}</td>
                  <td className="px-6 py-4 text-slate-300">{lead.industry}</td>
                  <td className="px-6 py-4 text-slate-300">{lead.city}</td>
                  <td className="px-6 py-4 text-slate-300">{lead.contact}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-emerald-600/20 text-emerald-400 rounded-full text-sm font-semibold">
                      {lead.score}/10
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleEditLead(lead)}
                        className="p-2 hover:bg-slate-700 rounded-lg transition-all text-slate-300 hover:text-emerald-400"
                        title="تعديل"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => handleCopyEmail(lead.name)}
                        className="p-2 hover:bg-slate-700 rounded-lg transition-all text-slate-300 hover:text-amber-400"
                        title="نسخ البريد"
                      >
                        {copiedId === lead.name ? <Check size={18} /> : <Copy size={18} />}
                      </button>
                      <button
                        onClick={() => handleDeleteLead(lead.id)}
                        className="p-2 hover:bg-slate-700 rounded-lg transition-all text-slate-300 hover:text-red-400"
                        title="حذف"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="card">
          <p className="text-slate-300 text-sm mb-2">إجمالي العملاء</p>
          <p className="text-3xl font-bold text-emerald-400">{leads.length}</p>
        </div>
        <div className="card">
          <p className="text-slate-300 text-sm mb-2">العملاء المعروضون</p>
          <p className="text-3xl font-bold text-amber-400">{filteredLeads.length}</p>
        </div>
        <div className="card">
          <p className="text-slate-300 text-sm mb-2">متوسط النقاط</p>
          <p className="text-3xl font-bold text-emerald-400">
            {(leads.reduce((sum, l) => sum + l.score, 0) / leads.length).toFixed(1)}
          </p>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <LeadModal
          lead={editingLead}
          onClose={() => {
            setShowModal(false)
            setEditingLead(null)
          }}
          onSave={handleAddLead}
        />
      )}
    </div>
  )
}
