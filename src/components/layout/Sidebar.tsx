import { NavLink } from 'react-router-dom'
import clsx from 'clsx'

const navItems = [
  { to: '/', label: 'Dashboard', icon: '📊' },
  { to: '/stages', label: 'Stages', icon: '🗺️' },
  { to: '/review', label: 'Review', icon: '🔄' },
  { to: '/dictionary', label: 'Dictionary', icon: '📖' },
  { to: '/settings', label: 'Settings', icon: '⚙️' },
]

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 border-r border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="flex items-center h-16 px-6 border-b border-[var(--color-border)]">
        <span className="text-2xl font-bold text-[var(--color-primary)]">汉语</span>
        <span className="ml-2 text-lg font-semibold">MandarinApp</span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-red-50 text-[var(--color-primary)] dark:bg-red-950'
                  : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text)]'
              )
            }
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
