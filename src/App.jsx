import { BrowserRouter } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import TrustStrip from './components/TrustStrip'
import Highlights from './components/Highlights'
import ProjectGrid from './components/ProjectGrid'
import ProcessSection from './components/ProcessSection'
import CompleteSection from './components/CompleteSection'
import CTABanner from './components/CTABanner'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-slate-900">
        <Header />
        <main id="home">
          <Hero />
          <TrustStrip />
          <Highlights />
          <ProjectGrid />
          <ProcessSection />
          <CompleteSection />
          <CTABanner />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
