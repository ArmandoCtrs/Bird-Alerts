import Header from './components/Header'
import Body from './components/Body'
import Footer from './components/Footer'
import './App.css'

function App() {

  return (
    <div className="app-shell">
      <Header />
      <main className="app-content">
        <Body />
      </main>
      <Footer />
    </div>
  )
}

export default App
