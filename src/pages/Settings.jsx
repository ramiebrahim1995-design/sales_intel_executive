import React, { useState } from 'react'
import { Save, Moon, Sun } from 'lucide-react'

export default function Settings() {
  const [settings, setSettings] = useState({
    companyName: 'منصة ذكاء المبيعات',
    email: 'sales@example.com',
    phone: '+966 50 123 4567',
    theme: 'dark',
    language: 'ar',
    notifications: true,
  })

  const [saved, setSaved] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="p-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">الإعدادات</h1>
        <p className="text-slate-300">إدارة إعدادات المنصة والتفضيلات الشخصية</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* General Settings */}
        <div className="card">
          <h3 className="text-xl font-bold text-white mb-6">الإعدادات العامة</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">اسم الشركة</label>
              <input
                type="text"
                name="companyName"
                value={settings.companyName}
                onChange={handleChange}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">البريد الإلكتروني</label>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">رقم الهاتف</label>
              <input
                type="tel"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">اللغة</label>
              <select
                name="language"
                value={settings.language}
                onChange={handleChange}
                className="w-full"
              >
                <option value="ar">العربية</option>
                <option value="en">English</option>
              </select>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="card">
          <h3 className="text-xl font-bold text-white mb-6">التفضيلات</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">المظهر</label>
              <div className="flex gap-4">
                <button
                  onClick={() => setSettings(prev => ({ ...prev, theme: 'dark' }))}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    settings.theme === 'dark'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <Moon size={18} />
                  داكن
                </button>
                <button
                  onClick={() => setSettings(prev => ({ ...prev, theme: 'light' }))}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    settings.theme === 'light'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <Sun size={18} />
                  فاتح
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-700">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="notifications"
                  checked={settings.notifications}
                  onChange={handleChange}
                  className="w-5 h-5 rounded accent-emerald-600"
                />
                <span className="text-slate-300">تفعيل الإشعارات</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="mt-8 flex gap-4">
        <button
          onClick={handleSave}
          className="btn btn-primary flex items-center gap-2"
        >
          <Save size={20} />
          حفظ الإعدادات
        </button>
        {saved && (
          <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
            ✓ تم حفظ الإعدادات بنجاح
          </div>
        )}
      </div>

      {/* About */}
      <div className="card mt-8 bg-slate-900">
        <h3 className="text-xl font-bold text-white mb-4">عن المنصة</h3>
        <div className="space-y-2 text-slate-300">
          <p><span className="text-emerald-400 font-semibold">الإصدار:</span> 1.0</p>
          <p><span className="text-emerald-400 font-semibold">النوع:</span> منصة B2B من الدرجة التنفيذية</p>
          <p><span className="text-emerald-400 font-semibold">اللغة:</span> العربية</p>
          <p><span className="text-emerald-400 font-semibold">آخر تحديث:</span> مارس 2026</p>
        </div>
      </div>
    </div>
  )
}
