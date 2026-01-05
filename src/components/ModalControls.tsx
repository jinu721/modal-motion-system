import { 
  MessageSquare, 
  PanelLeft, 
  Maximize, 
  MousePointer, 
  Layers, 
  FileText,
  AlertTriangle,
  CheckCircle,
  Info,
  X
} from 'lucide-react'
import { useModal } from '../contexts/ModalContext'

const ModalControls = () => {
  const { openModal, closeAllModals } = useModal()

  const modalTypes = [
    {
      type: 'dialog' as const,
      label: 'Dialog',
      icon: MessageSquare,
      color: 'bg-blue-500',
      description: 'Standard dialog modal'
    },
    {
      type: 'drawer' as const,
      label: 'Drawer',
      icon: PanelLeft,
      color: 'bg-green-500',
      description: 'Side panel drawer'
    },
    {
      type: 'fullscreen' as const,
      label: 'Fullscreen',
      icon: Maximize,
      color: 'bg-purple-500',
      description: 'Full viewport modal'
    },
    {
      type: 'popup' as const,
      label: 'Popup',
      icon: MousePointer,
      color: 'bg-orange-500',
      description: 'Small popup window'
    },
    {
      type: 'overlay' as const,
      label: 'Overlay',
      icon: Layers,
      color: 'bg-teal-500',
      description: 'Content overlay'
    },
    {
      type: 'sheet' as const,
      label: 'Sheet',
      icon: FileText,
      color: 'bg-indigo-500',
      description: 'Bottom sheet modal'
    }
  ]

  const handleOpenModal = (type: typeof modalTypes[0]) => {
    const IconComponent = type.icon
    
    openModal({
      type: type.type,
      title: `${type.label} Modal`,
      content: (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <IconComponent className="w-6 h-6 text-gray-600" />
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                {type.label} Example
              </h3>
              <p className="text-gray-600">{type.description}</p>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-gray-700 leading-relaxed">
              This is a sample {type.label.toLowerCase()} modal demonstrating the {type.description.toLowerCase()}. 
              You can customize the content, size, animation, and behavior of each modal type.
            </p>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Info className="w-4 h-4" />
            <span>Modal Type: {type.type}</span>
          </div>
        </div>
      ),
      footer: (
        <div className="flex justify-end gap-3">
          <button className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors">
            Cancel
          </button>
          <button className={`px-4 py-2 ${type.color} text-white rounded-lg hover:opacity-90 transition-opacity`}>
            Confirm
          </button>
        </div>
      )
    })
  }

  const handleOpenConfirmDialog = () => {
    openModal({
      type: 'dialog',
      title: 'Confirm Action',
      content: (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-yellow-500" />
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                Are you sure?
              </h3>
              <p className="text-gray-600">
                This action cannot be undone. Please confirm to proceed.
              </p>
            </div>
          </div>
        </div>
      ),
      size: 'sm',
      footer: (
        <div className="flex justify-end gap-3">
          <button className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors">
            Cancel
          </button>
          <button 
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            onClick={() => {
              openModal({
                type: 'popup',
                title: 'Success',
                content: (
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500" />
                    <span className="text-gray-700">Action completed successfully!</span>
                  </div>
                ),
                size: 'sm'
              })
            }}
          >
            Confirm
          </button>
        </div>
      )
    })
  }

  const handleOpenNestedModal = () => {
    openModal({
      type: 'dialog',
      title: 'Parent Modal',
      content: (
        <div className="space-y-4">
          <p className="text-gray-700">
            This is a parent modal. Click the button below to open a nested modal.
          </p>
          <button
            onClick={() => {
              openModal({
                type: 'popup',
                title: 'Nested Modal',
                content: (
                  <div className="space-y-3">
                    <p className="text-gray-700">This is a nested modal!</p>
                    <div className="bg-blue-50 rounded-lg p-3">
                      <p className="text-blue-800 text-sm">
                        Multiple modals can be stacked on top of each other.
                      </p>
                    </div>
                  </div>
                ),
                size: 'sm'
              })
            }}
            className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Open Nested Modal
          </button>
        </div>
      )
    })
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm mb-8">
      <div className="flex items-center gap-3 mb-6">
        <Layers className="w-6 h-6 text-indigo-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          Modal Controls
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Modal Types</h3>
          <div className="grid grid-cols-2 gap-3">
            {modalTypes.map((type) => {
              const IconComponent = type.icon
              return (
                <button
                  key={type.type}
                  onClick={() => handleOpenModal(type)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-opacity text-sm ${type.color}`}
                >
                  <IconComponent size={16} />
                  {type.label}
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Interactive Examples</h3>
          <div className="space-y-3">
            <button
              onClick={handleOpenConfirmDialog}
              className="w-full flex items-center gap-2 px-4 py-3 bg-yellow-500 text-white rounded-lg font-medium hover:bg-yellow-600 transition-colors"
            >
              <AlertTriangle size={18} />
              Confirm Dialog
            </button>
            
            <button
              onClick={handleOpenNestedModal}
              className="w-full flex items-center gap-2 px-4 py-3 bg-purple-500 text-white rounded-lg font-medium hover:bg-purple-600 transition-colors"
            >
              <Layers size={18} />
              Nested Modals
            </button>
            
            <button
              onClick={() => {
                openModal({
                  type: 'drawer',
                  title: 'Settings Panel',
                  content: (
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-3">Preferences</h4>
                        <div className="space-y-3">
                          <label className="flex items-center gap-3">
                            <input type="checkbox" className="rounded" />
                            <span className="text-gray-700">Enable notifications</span>
                          </label>
                          <label className="flex items-center gap-3">
                            <input type="checkbox" className="rounded" />
                            <span className="text-gray-700">Auto-save changes</span>
                          </label>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-3">Theme</h4>
                        <select className="w-full p-2 border border-gray-300 rounded-lg">
                          <option>Light</option>
                          <option>Dark</option>
                          <option>Auto</option>
                        </select>
                      </div>
                    </div>
                  ),
                  size: 'lg'
                })
              }}
              className="w-full flex items-center gap-2 px-4 py-3 bg-teal-500 text-white rounded-lg font-medium hover:bg-teal-600 transition-colors"
            >
              <PanelLeft size={18} />
              Settings Drawer
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Management</h3>
          <div className="space-y-3">
            <button
              onClick={closeAllModals}
              className="w-full flex items-center gap-2 px-4 py-3 bg-gray-500 text-white rounded-lg font-medium hover:bg-gray-600 transition-colors"
            >
              <X size={18} />
              Close All Modals
            </button>
            
            <button
              onClick={() => {
                for (let i = 0; i < 3; i++) {
                  setTimeout(() => {
                    openModal({
                      type: ['dialog', 'popup', 'sheet'][i] as any,
                      title: `Modal ${i + 1}`,
                      content: (
                        <p className="text-gray-700">
                          This is modal number {i + 1} in the sequence.
                        </p>
                      ),
                      size: 'sm'
                    })
                  }, i * 500)
                }
              }}
              className="w-full flex items-center gap-2 px-4 py-3 bg-pink-500 text-white rounded-lg font-medium hover:bg-pink-600 transition-colors"
            >
              <Layers size={18} />
              Multiple Modals
            </button>
            
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="text-sm text-gray-600 text-center">
                Customize animations and styles in the settings below
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ModalControls