import { Settings, Zap, Palette, Maximize2 } from 'lucide-react'
import { useModal, AnimationType, BackdropType, ModalSize } from '../contexts/ModalContext'

const AnimationSettings = () => {
  const { 
    defaultAnimation, 
    setDefaultAnimation, 
    defaultBackdrop, 
    setDefaultBackdrop,
    defaultSize,
    setDefaultSize
  } = useModal()

  const animations: { value: AnimationType; label: string; description: string }[] = [
    { value: 'fade', label: 'Fade', description: 'Smooth opacity transition' },
    { value: 'scale', label: 'Scale', description: 'Zoom in/out effect' },
    { value: 'slide-up', label: 'Slide Up', description: 'Slide from bottom' },
    { value: 'slide-down', label: 'Slide Down', description: 'Slide from top' },
    { value: 'slide-left', label: 'Slide Left', description: 'Slide from right' },
    { value: 'slide-right', label: 'Slide Right', description: 'Slide from left' }
  ]

  const backdrops: { value: BackdropType; label: string; description: string }[] = [
    { value: 'blur', label: 'Blur', description: 'Blurred background' },
    { value: 'dark', label: 'Dark', description: 'Dark overlay' },
    { value: 'light', label: 'Light', description: 'Light overlay' },
    { value: 'none', label: 'None', description: 'No backdrop' }
  ]

  const sizes: { value: ModalSize; label: string; description: string }[] = [
    { value: 'sm', label: 'Small', description: '320px max width' },
    { value: 'md', label: 'Medium', description: '512px max width' },
    { value: 'lg', label: 'Large', description: '768px max width' },
    { value: 'xl', label: 'Extra Large', description: '1024px max width' },
    { value: 'full', label: 'Full', description: 'Full viewport' }
  ]

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <Settings className="w-6 h-6 text-purple-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          Animation Settings
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-700">Animation Type</h3>
          </div>
          
          <div className="space-y-2">
            {animations.map((animation) => (
              <button
                key={animation.value}
                onClick={() => setDefaultAnimation(animation.value)}
                className={`w-full text-left p-3 rounded-lg border transition-all duration-200 ${
                  defaultAnimation === animation.value
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="font-medium">{animation.label}</div>
                <div className="text-sm text-gray-500">{animation.description}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-4">
            <Palette className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-700">Backdrop Style</h3>
          </div>
          
          <div className="space-y-2">
            {backdrops.map((backdrop) => (
              <button
                key={backdrop.value}
                onClick={() => setDefaultBackdrop(backdrop.value)}
                className={`w-full text-left p-3 rounded-lg border transition-all duration-200 ${
                  defaultBackdrop === backdrop.value
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="font-medium">{backdrop.label}</div>
                <div className="text-sm text-gray-500">{backdrop.description}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-4">
            <Maximize2 className="w-5 h-5 text-orange-600" />
            <h3 className="text-lg font-semibold text-gray-700">Default Size</h3>
          </div>
          
          <div className="space-y-2">
            {sizes.map((size) => (
              <button
                key={size.value}
                onClick={() => setDefaultSize(size.value)}
                className={`w-full text-left p-3 rounded-lg border transition-all duration-200 ${
                  defaultSize === size.value
                    ? 'border-orange-500 bg-orange-50 text-orange-700'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="font-medium">{size.label}</div>
                <div className="text-sm text-gray-500">{size.description}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 border border-indigo-200">
        <h4 className="font-medium text-indigo-900 mb-2">Current Configuration</h4>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-indigo-600 font-medium">Animation:</span>
            <div className="text-indigo-800 capitalize">{defaultAnimation.replace('-', ' ')}</div>
          </div>
          <div>
            <span className="text-indigo-600 font-medium">Backdrop:</span>
            <div className="text-indigo-800 capitalize">{defaultBackdrop}</div>
          </div>
          <div>
            <span className="text-indigo-600 font-medium">Size:</span>
            <div className="text-indigo-800 uppercase">{defaultSize}</div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-yellow-50 rounded-lg p-4 border border-yellow-200">
        <div className="flex items-start gap-3">
          <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
          <div>
            <h4 className="font-medium text-yellow-900 mb-1">Animation Tips</h4>
            <ul className="text-sm text-yellow-800 space-y-1">
              <li>• Scale animations work best for dialogs and popups</li>
              <li>• Slide animations are perfect for drawers and sheets</li>
              <li>• Fade animations provide subtle, professional transitions</li>
              <li>• Blur backdrops create modern glassmorphism effects</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnimationSettings