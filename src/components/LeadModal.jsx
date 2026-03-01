import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'

export default function LeadModal({ lead, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    industry: '',
    city: '',
    contact: '',
    score: 7,
    news: '',
  })

  useEffect(() => {
    if (lead) {
      setFormData(lead)
    }
  }, [lead])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'score' ? parseInt(value) : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 max-w-md w-full animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">
            {lead ? 'تعديل العميل' : 'إضافة عميل جديد'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">اسم الشركة</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full"
              placeholder="أدخل اسم الشركة"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">الصناعة</label>
            <select
              name="industry"
              value={formData.industry}
              onChange={handleChange}
              required
              className="w-full"
            >
              <option value="">اختر الصناعة</option>
              <option value="النفط والغاز">النفط والغاز</option>
              <option value="الخدمات المالية">الخدمات المالية</option>
              <option value="الاتصالات">الاتصالات</option>
              <option value="الحكومة">الحكومة</option>
              <option value="التكنولوجيا">التكنولوجيا</option>
              <option value="البناء والبنية التحتية">البناء والبنية التحتية</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">المدينة</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full"
                placeholder="المدينة"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">النقاط</label>
              <input
                type="number"
                name="score"
                value={formData.score}
                onChange={handleChange}
                min="1"
                max="10"
                className="w-full"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">جهة الاتصال</label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              className="w-full"
              placeholder="مثال: مدير التطوير"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">آخر الأخبار</label>
            <textarea
              name="news"
              value={formData.news}
              onChange={handleChange}
              className="w-full h-24"
              placeholder="أدخل آخر الأخبار عن الشركة"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 btn btn-primary"
            >
              {lead ? 'تحديث' : 'إضافة'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn btn-ghost"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
