import React from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import RouteSEO from './components/RouteSEO'
import LuxuryBackground from './components/LuxuryBackground'
import CustomCursor from './components/CustomCursor' // Imported the custom trailing cursor

import Home from './pages/Home'
import About from './pages/About'
import Portfolio from './pages/Portfolio'
import Contact from './pages/Contact'
import BookConsultation from './pages/BookConsultation'

import InteriorDesignersMumbai from './pages/seo/InteriorDesignersMumbai'
import InteriorDesignersNaviMumbai from './pages/seo/InteriorDesignersNaviMumbai'
import ModularKitchenMumbai from './pages/seo/ModularKitchenMumbai'
import ModularKitchenNaviMumbai from './pages/seo/ModularKitchenNaviMumbai'
import TurnkeyInteriorsMumbai from './pages/seo/TurnkeyInteriorsMumbai'
import TurnkeyInteriorsNaviMumbai from './pages/seo/TurnkeyInteriorsNaviMumbai'

import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import ProtectedRoute from './components/ProtectedRoute'

const AppInner = () => {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')

  return (
    <>
      <RouteSEO />

      {/* Global enhancements - Disabled on admin panel for usability */}
      {!isAdmin && <CustomCursor />}
      {!isAdmin && <LuxuryBackground />}
      {!isAdmin && <Navbar />}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-consultation" element={<BookConsultation />} />

          {/* SEO Pages */}
          <Route
            path="/interior-designers-mumbai"
            element={<InteriorDesignersMumbai />}
          />

          <Route
            path="/interior-designers-navi-mumbai"
            element={<InteriorDesignersNaviMumbai />}
          />

          <Route
            path="/modular-kitchen-designers-mumbai"
            element={<ModularKitchenMumbai />}
          />

          <Route
            path="/modular-kitchen-designers-navi-mumbai"
            element={<ModularKitchenNaviMumbai />}
          />

          <Route
            path="/turnkey-home-interiors-mumbai"
            element={<TurnkeyInteriorsMumbai />}
          />

          <Route
            path="/turnkey-home-interiors-navi-mumbai"
            element={<TurnkeyInteriorsNaviMumbai />}
          />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AnimatePresence>

      {!isAdmin && <Footer />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}