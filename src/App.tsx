import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import HomePage from './pages/HomePage'
import DeckPage from './pages/DeckPage'
import ReadingPage from './pages/ReadingPage'
import { ReadingProvider } from './context/ReadingContext'
import './App.css'

function App() {
  return (
    <ReadingProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/deck" element={<DeckPage />} />
          <Route path="/deck/:id" element={<DeckPage />} />
          <Route path="/reading/:type" element={<ReadingPage />} />
        </Routes>
      </Layout>
    </ReadingProvider>
  )
}

export default App
