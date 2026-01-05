import { useState } from 'react'
import ModalProvider from './contexts/ModalContext'
import ModalControls from './components/ModalControls'
import ModalShowcase from './components/ModalShowcase'
import AnimationSettings from './components/AnimationSettings'
import ModalContainer from './components/ModalContainer'

function App() {
  return (
    <ModalProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-8">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">
              Modal & Overlay Motion System
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Experience sophisticated modal dialogs, overlays, and drawer systems with smooth animations and advanced interaction patterns
            </p>
            
            <ModalControls />
          </header>
          
          <div className="grid gap-8">
            <AnimationSettings />
            <ModalShowcase />
          </div>
        </div>
        
        <ModalContainer />
      </div>
    </ModalProvider>
  )
}

export default App