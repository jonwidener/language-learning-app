import { useNavigate, useLocation } from 'react-router-dom'

export default function Header() {
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <header className="md:hidden sticky top-0 z-40 flex items-center h-14 px-4 border-b border-[var(--color-border)] bg-[var(--color-bg)]">
      {!isHome && (
        <button
          onClick={() => navigate(-1)}
          className="mr-3 p-1 text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
          aria-label="Go back"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
      )}
      <span className="text-xl font-bold text-[var(--color-primary)]">汉语</span>
      <span className="ml-1.5 font-semibold">MandarinApp</span>
    </header>
  )
}
