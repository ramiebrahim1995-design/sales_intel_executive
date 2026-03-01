import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, BarChart3, Users, Mail, BookOpen, Settings, ChevronRight } from 'lucide-react'

const menuItems = [
  { path: '/', label: 'لوحة التحكم', icon: BarChart3 },
  { path: '/leads', label: 'قاعدة العملاء', icon: Users },
  { path: '/sequences', label: 'تسلسلات البريد', icon: Mail },
  { path: '/training', label: 'دليل التدريب', icon: BookOpen },
  { path: '/settings', label: 'الإعدادات', icon: Settings },
]

export default function Sidebar({ isOpen, setIsOpen }) {
  const location = useLocation()

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-4 z-50 p-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-all"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed right-0 top-0 h-screen bg-gradient-to-b from-dark-800 to-dark-900 border-l border-slate-700 transition-all duration-300 z-40 ${
          isOpen ? 'w-64' : 'w-20'
        }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center justify-center">
            <div className="w-12 h-12 rounded-lg bg-gradient-emerald flex items-center justify-center">
              <span className="text-white font-bold text-xl">📊</span>
            </div>
            {isOpen && (
              <div className="mr-3">
                <h1 className="text-xl font-bold text-gradient">ذكاء المبيعات</h1>
                <p className="text-xs text-slate-400">B2B Platform</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 rounded-lg transition-all duration-300 group ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/50'
                    : 'text-slate-300 hover:bg-slate-700 hover:text-emerald-400'
                }`}
              >
                <Icon size={20} />
                {isOpen && (
                  <>
                    <span className="mr-3 font-medium">{item.label}</span>
                    {isActive && <ChevronRight size={16} className="mr-auto" />}
                  </>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        {isOpen && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700">
            <div className="text-center text-xs text-slate-400">
              <p className="font-semibold text-slate-300 mb-1">منصة ذكاء المبيعات</p>
              <p>الدرجة التنفيذية</p>
              <p className="mt-2 text-slate-500">v1.0</p>
            </div>
          </div>
        )}
      </aside>
    </>
  )
}
