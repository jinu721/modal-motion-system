import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { Modal, useModal } from '../contexts/ModalContext'

interface ModalItemProps {
  modal: Modal
  zIndex: number
}

const ModalItem = ({ modal, zIndex }: ModalItemProps) => {
  const { closeModal } = useModal()
  const [isVisible, setIsVisible] = useState(false)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 10)
    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    if (!modal.closable) return
    
    setIsExiting(true)
    setTimeout(() => {
      closeModal(modal.id)
      modal.onClose?.()
    }, 300)
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && modal.closable && !modal.persistent) {
      handleClose()
    }
  }

  const getBackdropClasses = () => {
    const baseClasses = 'fixed inset-0 transition-all duration-300'
    
    if (isExiting) {
      return `${baseClasses} animate-backdrop-fade-out`
    }
    
    if (!isVisible) {
      return `${baseClasses} opacity-0`
    }

    switch (modal.backdrop) {
      case 'blur':
        return `${baseClasses} bg-black/20 backdrop-blur-sm animate-overlay-blur-in`
      case 'dark':
        return `${baseClasses} bg-black/50 animate-backdrop-fade-in`
      case 'light':
        return `${baseClasses} bg-white/30 animate-backdrop-fade-in`
      case 'none':
        return `${baseClasses} bg-transparent`
      default:
        return `${baseClasses} bg-black/20 backdrop-blur-sm animate-overlay-blur-in`
    }
  }

  const getModalClasses = () => {
    let sizeClasses = ''
    let positionClasses = ''
    let animationClasses = ''

    // Size classes
    switch (modal.size) {
      case 'sm':
        sizeClasses = 'max-w-sm w-full'
        break
      case 'md':
        sizeClasses = 'max-w-md w-full'
        break
      case 'lg':
        sizeClasses = 'max-w-2xl w-full'
        break
      case 'xl':
        sizeClasses = 'max-w-4xl w-full'
        break
      case 'full':
        sizeClasses = 'w-full h-full'
        break
      default:
        sizeClasses = 'max-w-md w-full'
    }

    // Position classes based on modal type
    switch (modal.type) {
      case 'dialog':
      case 'popup':
        positionClasses = 'flex items-center justify-center p-4'
        break
      case 'drawer':
        positionClasses = 'flex items-stretch'
        sizeClasses = 'w-96 h-full'
        break
      case 'sheet':
        positionClasses = 'flex items-end'
        sizeClasses = 'w-full'
        break
      case 'fullscreen':
        positionClasses = 'flex items-center justify-center'
        sizeClasses = 'w-full h-full'
        break
      case 'overlay':
        positionClasses = 'flex items-center justify-center p-8'
        break
      default:
        positionClasses = 'flex items-center justify-center p-4'
    }

    // Animation classes
    if (isExiting) {
      switch (modal.animation) {
        case 'fade':
          animationClasses = 'animate-modal-fade-out'
          break
        case 'scale':
          animationClasses = 'animate-modal-scale-out'
          break
        case 'slide-up':
          animationClasses = 'animate-modal-slide-down'
          break
        case 'slide-down':
          animationClasses = 'animate-modal-slide-up'
          break
        case 'slide-left':
          animationClasses = 'animate-modal-slide-right'
          break
        case 'slide-right':
          animationClasses = 'animate-modal-slide-left'
          break
        default:
          animationClasses = 'animate-modal-fade-out'
      }
    } else if (!isVisible) {
      animationClasses = 'opacity-0'
    } else {
      switch (modal.animation) {
        case 'fade':
          animationClasses = 'animate-modal-fade-in'
          break
        case 'scale':
          animationClasses = 'animate-modal-scale-in'
          break
        case 'slide-up':
          animationClasses = 'animate-modal-slide-up'
          break
        case 'slide-down':
          animationClasses = 'animate-modal-slide-down'
          break
        case 'slide-left':
          animationClasses = 'animate-modal-slide-left'
          break
        case 'slide-right':
          animationClasses = 'animate-modal-slide-right'
          break
        default:
          animationClasses = 'animate-modal-scale-in'
      }
    }

    return `${positionClasses} ${sizeClasses} ${animationClasses}`
  }

  const getContentClasses = () => {
    const baseClasses = 'bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden'
    
    switch (modal.type) {
      case 'drawer':
        return `${baseClasses} h-full rounded-l-lg rounded-r-none`
      case 'sheet':
        return `${baseClasses} rounded-t-lg rounded-b-none`
      case 'fullscreen':
        return `${baseClasses} rounded-none w-full h-full`
      default:
        return baseClasses
    }
  }

  return (
    <div
      className={getBackdropClasses()}
      style={{ zIndex }}
      onClick={handleBackdropClick}
    >
      <div className={getModalClasses()}>
        <div className={`${getContentClasses()} ${modal.className || ''}`}>
          {/* Header */}
          {(modal.title || modal.closable) && (
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              {modal.title && (
                <h2 className="text-xl font-semibold text-gray-800">
                  {modal.title}
                </h2>
              )}
              {modal.closable && (
                <button
                  onClick={handleClose}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              )}
            </div>
          )}

          {/* Content */}
          <div className="p-6">
            {modal.content}
          </div>

          {/* Footer */}
          {modal.footer && (
            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
              {modal.footer}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ModalItem