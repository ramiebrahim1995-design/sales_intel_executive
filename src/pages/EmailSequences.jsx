import React from 'react'
import { Mail, Copy, Check } from 'lucide-react'

export default function EmailSequences() {
  const [copiedId, setCopiedId] = React.useState(null)

  const sequences = [
    {
      id: 1,
      industry: 'الاتصالات',
      subject: 'تطوير شبكات 5G - هل تحتاج إلى تدريب متخصص؟',
      emails: [
        {
          day: 1,
          subject: 'تطوير شبكات 5G - هل تحتاج إلى تدريب متخصص؟',
          body: 'السلام عليكم،\n\nلاحظنا أن شركتكم تقوم بتطوير بنية تحتية 5G متقدمة. هذا يتطلب فريقاً متخصصاً...'
        },
        {
          day: 4,
          subject: 'دراسة حالة: كيف دربنا فريق CCNP في 12 أسبوع',
          body: 'السلام عليكم،\n\nأتابع معك بشأن البريد السابق. لدينا دراسة حالة رائعة...'
        },
        {
          day: 8,
          subject: 'سؤال سريع: كيف تتعاملون مع فجوة مهارات 5G؟',
          body: 'السلام عليكم،\n\nأتفهم أن لديكم الكثير من الأولويات. لكن سؤال سريع...'
        }
      ]
    },
    {
      id: 2,
      industry: 'الخدمات المالية',
      subject: 'تأمين البنية التحتية الرقمية - شهادات CISSP',
      emails: [
        {
          day: 1,
          subject: 'تأمين البنية التحتية الرقمية - شهادات CISSP',
          body: 'السلام عليكم،\n\nمع توسع خدماتكم الرقمية، الأمن السيبراني أصبح أولوية قصوى...'
        },
        {
          day: 4,
          subject: 'دراسة حالة: بنك سعودي حقق 40% تحسن في الأمان',
          body: 'السلام عليكم،\n\nأتابع معك بشأن البريد السابق...'
        },
        {
          day: 8,
          subject: 'هل تبحثون عن متخصصي أمن سيبراني معتمدين؟',
          body: 'السلام عليكم،\n\nسؤال سريع حول احتياجات فريقكم الأمني...'
        }
      ]
    }
  ]

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text)
    setCopiedId(text)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="p-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">تسلسلات البريد الإلكتروني</h1>
        <p className="text-slate-300">إنشائك وإدارة حملات البريد المخصصة</p>
      </div>

      <div className="space-y-6">
        {sequences.map((seq) => (
          <div key={seq.id} className="card">
            <h3 className="text-xl font-bold text-emerald-400 mb-4">{seq.industry}</h3>
            <p className="text-slate-300 mb-6">{seq.subject}</p>

            <div className="space-y-4">
              {seq.emails.map((email, idx) => (
                <div key={idx} className="bg-slate-900 rounded-lg p-4 border border-slate-700">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-sm text-amber-400 font-semibold">اليوم {email.day}</p>
                      <p className="text-white font-semibold mt-1">{email.subject}</p>
                    </div>
                    <button
                      onClick={() => handleCopy(email.body)}
                      className="p-2 hover:bg-slate-800 rounded-lg transition-all text-slate-300 hover:text-amber-400"
                    >
                      {copiedId === email.body ? <Check size={18} /> : <Copy size={18} />}
                    </button>
                  </div>
                  <p className="text-slate-400 text-sm whitespace-pre-wrap">{email.body}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
