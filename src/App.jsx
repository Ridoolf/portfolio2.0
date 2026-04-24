import './App.css'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import TestContent from './components/TestContent/TestContent'

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <Hero />
        <TestContent />
      </main>
    </div>
  )
}

export default App