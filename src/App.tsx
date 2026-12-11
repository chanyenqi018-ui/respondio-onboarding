import { useEffect, useState } from 'react'
import { ImprovedStepScreen } from '../screens/improved-step'
import { SecondScreen } from '../screens/second-screen'
import './App.css'

type ScreenKey = 'improved-step' | 'second-screen'

function readScreenFromHash(): ScreenKey {
  return window.location.hash === '#second-screen'
    ? 'second-screen'
    : 'improved-step'
}

const STORYBOOK_URL = import.meta.env.DEV
  ? 'http://localhost:6006'
  : `${import.meta.env.BASE_URL}storybook/`

export default function App() {
  const [screen, setScreen] = useState<ScreenKey>(readScreenFromHash)

  useEffect(() => {
    const onHashChange = () => setScreen(readScreenFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = (next: ScreenKey) => {
    window.location.hash = next
    setScreen(next)
  }

  return (
    <div className="app-shell">
      <header className="app-nav">
        <span className="app-nav__brand">respond.io onboarding</span>
        <nav className="app-nav__tabs" aria-label="Prototype screens">
          <button
            type="button"
            className="app-nav__tab"
            aria-current={screen === 'improved-step' ? 'page' : undefined}
            onClick={() => navigate('improved-step')}
          >
            Improved step (Task 2)
          </button>
          <button
            type="button"
            className="app-nav__tab"
            aria-current={screen === 'second-screen' ? 'page' : undefined}
            onClick={() => navigate('second-screen')}
          >
            Second screen (Task 3)
          </button>
        </nav>
        <a
          className="app-nav__external"
          href={STORYBOOK_URL}
          target="_blank"
          rel="noreferrer"
        >
          Storybook ↗
        </a>
      </header>
      <main className="app-main">
        {screen === 'improved-step' ? <ImprovedStepScreen /> : <SecondScreen />}
      </main>
    </div>
  )
}
