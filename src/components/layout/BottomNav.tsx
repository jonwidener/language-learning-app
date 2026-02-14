import { NavLink } from 'react-router-dom'
import clsx from 'clsx'

const navItems = [
  { to: '/', label: 'Home', icon: '📊' },
  { to: '/stages', label: 'Stages', icon: '🗺️' },
  { to: '/review', label: 'Review', icon: '🔄' },
  { to: '/dictionary', label: 'Dict', icon: '📖' },
  { to: '/settings', label: 'Settings', icon: '⚙️' },
]

export default function BottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 bg-[var(--color-bg)] border-t border-[var(--color-border)] z-50" aria-label="Mobile navigation">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              clsx(
                'flex flex-col items-center gap-0.5 px-3 py-1 text-xs font-medium transition-colors min-w-[3.5rem]',
                isActive
                  ? 'text-[var(--color-primary)]'
                  : 'text-[var(--color-text-secondary)]'
              )
            }
          >
            <span className="text-xl">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
