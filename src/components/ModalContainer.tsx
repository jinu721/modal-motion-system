import { useModal } from '../contexts/ModalContext'
import ModalItem from './ModalItem'

const ModalContainer = () => {
  const { modals } = useModal()

  if (modals.length === 0) return null

  return (
    <>
      {modals.map((modal, index) => (
        <ModalItem 
          key={modal.id} 
          modal={modal} 
          zIndex={1000 + index * 10}
        />
      ))}
    </>
  )
}

export default ModalContainer