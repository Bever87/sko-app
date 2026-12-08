import { useState } from 'react'
import logo from './assets/logo.png'

type Tab = 'home' | 'schedule' | 'team'

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'schedule', label: 'Schedule', icon: '📅' },
  { id: 'team', label: 'Team', icon: '👥' },
]

function App() {
  const [tab, setTab] = useState<Tab>('home')

  return (
    <div className="app">
      <header className="app-header">
        <img src={logo} alt="" className="header-logo" />
        <h1>SK Oetingen</h1>
      </header>

      <main className="app-main">
        {tab === 'home' && (
          <section className="card welcome">
            <img src={logo} alt="SK Oetingen logo" className="welcome-logo" />
            <h2>Welcome 👋</h2>
            <p>The app skeleton is live. Features are coming soon.</p>
          </section>
        )}
        {tab === 'schedule' && (
          <section className="card">
            <h2>Schedule</h2>
            <p>Matches and training sessions will show up here.</p>
          </section>
        )}
        {tab === 'team' && (
          <section className="card">
            <h2>Team</h2>
            <p>The squad list will show up here.</p>
          </section>
        )}
      </main>

      <nav className="tab-bar">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={t.id === tab ? 'active' : ''}
            onClick={() => setTab(t.id)}
          >
            <span className="tab-icon">{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

export default App
