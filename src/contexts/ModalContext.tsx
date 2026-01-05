import { createContext, useContext, useState, useCallback, ReactNode } from 'react'

export type ModalType = 'dialog' | 'drawer' | 'fullscreen' | 'popup' | 'overlay' | 'sheet'
export type AnimationType = 'fade' | 'scale' | 'slide-up' | 'slide-down' | 'slide-left' | 'slide-right'
export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'
export type BackdropType = 'blur' | 'dark' | 'light' | 'none'

export interface Modal {
  id: string
  type: ModalType
  title?: string
  content: ReactNode
  size?: ModalSize
  animation?: AnimationType
  backdrop?: BackdropType
  closable?: boolean
  persistent?: boolean
  onClose?: () => void
  onConfirm?: () => void
  footer?: ReactNode
  className?: string
}

interface ModalContextType {
  modals: Modal[]
  openModal: (modal: Omit<Modal, 'id'>) => string
  closeModal: (id: string) => void
  closeAllModals: () => void
  defaultAnimation: AnimationType
  setDefaultAnimation: (animation: AnimationType) => void
  defaultBackdrop: BackdropType
  setDefaultBackdrop: (backdrop: BackdropType) => void
  defaultSize: ModalSize
  setDefaultSize: (size: ModalSize) => void
}

const ModalContext = createContext<ModalContextType | undefined>(undefined)

export const useModal = () => {
  const context = useContext(ModalContext)
  if (context === undefined) {
    throw new Error('useModal must be used within a ModalProvider')
  }
  return context
}

interface ModalProviderProps {
  children: ReactNode
}

const ModalProvider = ({ children }: ModalProviderProps) => {
  const [modals, setModals] = useState<Modal[]>([])
  const [defaultAnimation, setDefaultAnimation] = useState<AnimationType>('scale')
  const [defaultBackdrop, setDefaultBackdrop] = useState<BackdropType>('blur')
  const [defaultSize, setDefaultSize] = useState<ModalSize>('md')

  const openModal = useCallback((modalData: Omit<Modal, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9)
    const modal: Modal = {
      id,
      animation: defaultAnimation,
      backdrop: defaultBackdrop,
      size: defaultSize,
      closable: true,
      ...modalData,
    }

    setModals(prev => [...prev, modal])
    return id
  }, [defaultAnimation, defaultBackdrop, defaultSize])

  const closeModal = useCallback((id: string) => {
    setModals(prev => prev.filter(modal => modal.id !== id))
  }, [])

  const closeAllModals = useCallback(() => {
    setModals([])
  }, [])

  return (
    <ModalContext.Provider value={{
      modals,
      openModal,
      closeModal,
      closeAllModals,
      defaultAnimation,
      setDefaultAnimation,
      defaultBackdrop,
      setDefaultBackdrop,
      defaultSize,
      setDefaultSize,
    }}>
      {children}
    </ModalContext.Provider>
  )
}

export default ModalProvider