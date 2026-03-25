import { BrowserRouter, Routes, Route } from 'react-router-dom'
import VideoBackground from './components/VideoBackground'
import Header from './components/Header'
import Home from './pages/Home'
import Booking from './pages/Booking'

function App() {
  return (
    <BrowserRouter>
      <main className="relative min-h-screen w-full font-rubik text-white bg-brand-black">
        {/* Fixed Fullscreen Background */}
        <div className="fixed inset-0 z-0">
          <VideoBackground />
        </div>

        <Header />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/booking" element={<Booking />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
