import React, { useState } from 'react'
import { Copy, Check, Mail } from 'lucide-react'

export default function TrainingDirectory() {
  const [copiedEmail, setCopiedEmail] = useState(null)

  const trainingContacts = [
    {
      company: 'أرامكو السعودية',
      contacts: [
        { role: 'مدير التطوير', email: 'l.manager@aramco.com', name: 'أحمد الدوسري' },
        { role: 'مدير الموارد البشرية', email: 'hr.director@aramco.com', name: 'فاطمة العتيبي' },
        { role: 'منسق التدريب', email: 'training@aramco.com', name: 'محمد السعيد' },
      ]
    },
    {
      company: 'البنك الأهلي السعودي',
      contacts: [
        { role: 'مدير التطوير', email: 'l.manager@alahli.com', name: 'سارة الشهري' },
        { role: 'مدير الموارد البشرية', email: 'hr.director@alahli.com', name: 'خالد الزهراني' },
        { role: 'منسق التدريب', email: 'training@alahli.com', name: 'نور القحطاني' },
      ]
    },
    {
      company: 'الاتصالات السعودية',
      contacts: [
        { role: 'مدير التطوير', email: 'l.manager@stc.com.sa', name: 'ليلى الحربي' },
        { role: 'مدير الموارد البشرية', email: 'hr.director@stc.com.sa', name: 'عبدالله الغامدي' },
        { role: 'منسق التدريب', email: 'training@stc.com.sa', name: 'رهف الأحمري' },
      ]
    },
    {
      company: 'وزارة الاتصالات',
      contacts: [
        { role: 'مدير التطوير', email: 'l.manager@mcit.gov.sa', name: 'محمود الدعيع' },
        { role: 'مدير الموارد البشرية', email: 'hr.director@mcit.gov.sa', name: 'هند الفهيد' },
        { role: 'منسق التدريب', email: 'training@mcit.gov.sa', name: 'عمر الخيال' },
      ]
    },
  ]

  const handleCopyEmail = (email) => {
    navigator.clipboard.writeText(email)
    setCopiedEmail(email)
    setTimeout(() => setCopiedEmail(null), 2000)
  }

  return (
    <div className="p-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">دليل التدريب</h1>
        <p className="text-slate-300">جهات اتصال التدريب والتطوير في الشركات الرئيسية</p>
      </div>

      <div className="space-y-6">
        {trainingContacts.map((company, idx) => (
          <div key={idx} className="card">
            <h3 className="text-2xl font-bold text-emerald-400 mb-6">{company.company}</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {company.contacts.map((contact, cidx) => (
                <div key={cidx} className="bg-slate-900 rounded-lg p-4 border border-slate-700 hover:border-emerald-600 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-sm text-amber-400 font-semibold">{contact.role}</p>
                      <p className="text-white font-semibold mt-1">{contact.name}</p>
                    </div>
                    <Mail size={18} className="text-slate-500" />
                  </div>

                  <div className="space-y-2">
                    <p className="text-slate-400 text-sm break-all">{contact.email}</p>
                    <button
                      onClick={() => handleCopyEmail(contact.email)}
                      className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 rounded-lg transition-all text-sm font-medium"
                    >
                      {copiedEmail === contact.email ? (
                        <>
                          <Check size={16} />
                          تم النسخ
                        </>
                      ) : (
                        <>
                          <Copy size={16} />
                          نسخ البريد
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="card mt-8 bg-gradient-to-r from-emerald-600/10 to-gold-500/10 border-emerald-600/30">
        <h3 className="text-xl font-bold text-emerald-400 mb-3">نصائح الاتصال</h3>
        <ul className="space-y-2 text-dark-200">
          <li className="flex gap-2">
            <span className="text-emerald-400">✓</span>
            <span>ابدأ بمدير التطوير - هو الشخص الذي يتخذ القرارات</span>
          </li>
          <li className="flex gap-2">
            <span className="text-emerald-400">✓</span>
            <span>استخدم الأخبار الأخيرة للشركة كنقطة دخول</span>
          </li>
          <li className="flex gap-2">
            <span className="text-emerald-400">✓</span>
            <span>اتبع بريد المتابعة بعد 4 أيام إذا لم تحصل على رد</span>
          </li>
          <li className="flex gap-2">
            <span className="text-emerald-400">✓</span>
            <span>استخدم دراسات الحالة والأرقام لإثبات القيمة</span>
          </li>
        </ul>
      </div>
    </div>
  )
}
