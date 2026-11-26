import './App.css'
import Clock from './components/clock'
import PageTimer from './components/PageTimer'
import WelcomeMessage from './components/WelcomeMessage'
import DayQuote from './components/DayQuote'

function App() {
  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <p className="eyebrow">JOUW PERSOONLIJKE MOMENT</p>
        <WelcomeMessage />
        <p className="subtitle">Fijn dat je er bent. Neem even een moment voor jezelf.</p>
      </header>

      <section className="time-card" aria-label="Huidige tijd">
        <span className="card-label">HUIDIGE TIJD</span>
        <Clock />
      </section>

      <section className="timer-card" aria-label="Tijd op deze pagina">
        <span className="timer-indicator" aria-hidden="true" />
        <div>
          <span className="card-label">JOUW BEZOEK</span>
          <PageTimer />
        </div>
      </section>

      <section className="quote-card" aria-label="Quote van de dag">
        <span className="card-label">QUOTE VAN DE DAG</span>
        <DayQuote />
      </section>
    </main>
  )
}

export default App
