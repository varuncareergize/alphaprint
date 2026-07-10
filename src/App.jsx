import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import TrustStrip from './components/TrustStrip'
import Highlights from './components/Highlights'
import ProjectGrid from './components/ProjectGrid'
import ProcessSection from './components/ProcessSection'
import CompleteSection from './components/CompleteSection'
import CTABanner from './components/CTABanner'
import Footer from './components/Footer'
import CorporateGiftingPage from './pages/CorporateGiftingPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-slate-900">
        <Header />
        <Routes>
          <Route path="/" element={(
            <main id="home">
              <Hero />
              <TrustStrip />
              <Highlights />
              <ProjectGrid />
              <ProcessSection />
              <CompleteSection />
              <CTABanner />
            </main>
          )} />
          <Route path="/corporate-gifting" element={<CorporateGiftingPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
