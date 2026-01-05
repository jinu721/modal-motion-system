import { useState } from 'react'
import { 
  Play, 
  Pause, 
  Sparkles, 
  MessageSquare, 
  PanelLeft, 
  Maximize, 
  MousePointer,
  Layers,
  FileText,
  Image,
  ShoppingCart,
  User,
  Settings
} from 'lucide-react'
import { useModal } from '../contexts/ModalContext'

const ModalShowcase = () => {
  const { openModal } = useModal()
  const [isAutoDemo, setIsAutoDemo] = useState(false)
  const [demoInterval, setDemoInterval] = useState<NodeJS.Timeout | null>(null)

  const showcasePatterns = [
    {
      id: 'user-interactions',
      title: 'User Interactions',
      description: 'Common user interface patterns',
      icon: User,
      color: 'bg-blue-500',
      examples: [
        {
          type: 'dialog',
          title: 'User Profile',
          content: (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">John Doe</h3>
                  <p className="text-gray-600">john.doe@example.com</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Role:</span>
                  <div className="text-gray-600">Administrator</div>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Status:</span>
                  <div className="text-green-600">Active</div>
                </div>
              </div>
            </div>
          )
        },
        {
          type: 'popup',
          title: 'Quick Actions',
          size: 'sm',
          content: (
            <div className="space-y-3">
              <button className="w-full p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                Edit Profile
              </button>
              <button className="w-full p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                Change Password
              </button>
              <button className="w-full p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                Logout
              </button>
            </div>
          )
        }
      ]
    },
    {
      id: 'content-display',
      title: 'Content Display',
      description: 'Media and content presentation',
      icon: Image,
      color: 'bg-green-500',
      examples: [
        {
          type: 'fullscreen',
          title: 'Image Gallery',
          content: (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                    <Image className="w-8 h-8 text-gray-400" />
                  </div>
                ))}
              </div>
              <div className="text-center">
                <p className="text-gray-600">Click any image to view in full size</p>
              </div>
            </div>
          )
        },
        {
          type: 'overlay',
          title: 'Video Player',
          content: (
            <div className="space-y-4">
              <div className="aspect-video bg-black rounded-lg flex items-center justify-center">
                <Play className="w-16 h-16 text-white" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Sample Video</h3>
                  <p className="text-sm text-gray-600">Duration: 5:32</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 bg-gray-100 rounded-lg">
                    <Play className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-gray-100 rounded-lg">
                    <Pause className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )
        }
      ]
    },
    {
      id: 'forms-inputs',
      title: 'Forms & Inputs',
      description: 'Data collection and forms',
      icon: FileText,
      color: 'bg-purple-500',
      examples: [
        {
          type: 'drawer',
          title: 'Contact Form',
          size: 'lg',
          content: (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name
                  </label>
                  <input 
                    type="text" 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Enter first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                  </label>
                  <input 
                    type="text" 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Enter last name"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input 
                  type="email" 
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Enter email address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea 
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Enter your message"
                />
              </div>
            </div>
          ),
          footer: (
            <div className="flex justify-end gap-3">
              <button className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors">
                Cancel
              </button>
              <button className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors">
                Send Message
              </button>
            </div>
          )
        },
        {
          type: 'sheet',
          title: 'Filter Options',
          content: (
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Category</h4>
                <div className="space-y-2">
                  {['Electronics', 'Clothing', 'Books', 'Home & Garden'].map((category) => (
                    <label key={category} className="flex items-center gap-3">
                      <input type="checkbox" className="rounded" />
                      <span className="text-gray-700">{category}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Price Range</h4>
                <div className="space-y-3">
                  <input type="range" className="w-full" min="0" max="1000" />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>$0</span>
                    <span>$1000</span>
                  </div>
                </div>
              </div>
            </div>
          )
        }
      ]
    },
    {
      id: 'ecommerce',
      title: 'E-commerce',
      description: 'Shopping and commerce flows',
      icon: ShoppingCart,
      color: 'bg-orange-500',
      examples: [
        {
          type: 'dialog',
          title: 'Add to Cart',
          content: (
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="w-8 h-8 text-gray-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">Wireless Headphones</h3>
                  <p className="text-gray-600">Premium quality audio</p>
                  <p className="text-lg font-bold text-orange-600">$99.99</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-gray-700">Quantity:</span>
                <div className="flex items-center gap-2">
                  <button className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">-</button>
                  <span className="w-8 text-center">1</span>
                  <button className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">+</button>
                </div>
              </div>
            </div>
          ),
          footer: (
            <div className="flex justify-end gap-3">
              <button className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors">
                Continue Shopping
              </button>
              <button className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
                Add to Cart
              </button>
            </div>
          )
        }
      ]
    }
  ]

  const startAutoDemo = () => {
    if (isAutoDemo) return

    setIsAutoDemo(true)
    let patternIndex = 0
    let exampleIndex = 0

    const interval = setInterval(() => {
      const currentPattern = showcasePatterns[patternIndex]
      const currentExample = currentPattern.examples[exampleIndex]

      openModal(currentExample)

      exampleIndex++
      if (exampleIndex >= currentPattern.examples.length) {
        exampleIndex = 0
        patternIndex++
        if (patternIndex >= showcasePatterns.length) {
          patternIndex = 0
        }
      }
    }, 3000)

    setDemoInterval(interval)
  }

  const stopAutoDemo = () => {
    if (demoInterval) {
      clearInterval(demoInterval)
      setDemoInterval(null)
    }
    setIsAutoDemo(false)
  }

  const runPatternDemo = (pattern: typeof showcasePatterns[0]) => {
    pattern.examples.forEach((example, index) => {
      setTimeout(() => {
        openModal(example)
      }, index * 1000)
    })
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-pink-600" />
          <h2 className="text-2xl font-bold text-gray-800">
            Modal Showcase
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={isAutoDemo ? stopAutoDemo : startAutoDemo}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              isAutoDemo
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {isAutoDemo ? <Pause size={18} /> : <Play size={18} />}
            {isAutoDemo ? 'Stop Demo' : 'Auto Demo'}
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {showcasePatterns.map((pattern) => {
          const IconComponent = pattern.icon
          return (
            <div
              key={pattern.id}
              className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-5 border border-gray-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-lg ${pattern.color}`}>
                  <IconComponent className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {pattern.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {pattern.description}
                  </p>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                {pattern.examples.map((example, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg p-3 border border-gray-200 hover:border-gray-300 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-800 text-sm">
                          {example.title}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                            example.type === 'dialog' ? 'bg-blue-100 text-blue-700' :
                            example.type === 'drawer' ? 'bg-green-100 text-green-700' :
                            example.type === 'fullscreen' ? 'bg-purple-100 text-purple-700' :
                            example.type === 'popup' ? 'bg-orange-100 text-orange-700' :
                            example.type === 'overlay' ? 'bg-teal-100 text-teal-700' :
                            'bg-indigo-100 text-indigo-700'
                          }`}>
                            {example.type}
                          </span>
                          {example.size && (
                            <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700 font-medium">
                              {example.size}
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => openModal(example)}
                        className="text-xs bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1 rounded-md font-medium transition-colors"
                      >
                        Show
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => runPatternDemo(pattern)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-800 text-white rounded-lg font-medium transition-colors"
              >
                <Play size={16} />
                Demo Pattern
              </button>
            </div>
          )
        })}
      </div>

      <div className="mt-8 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-6 border border-pink-200">
        <div className="flex items-center gap-3 mb-4">
          <Settings className="w-5 h-5 text-pink-600" />
          <h3 className="text-lg font-semibold text-pink-900">
            Modal System Features
          </h3>
        </div>
        
        <div className="grid md:grid-cols-4 gap-4 text-sm">
          <div className="bg-white/50 rounded-lg p-3">
            <h4 className="font-medium text-pink-800 mb-2">6 Modal Types</h4>
            <p className="text-pink-700">
              Dialog, Drawer, Fullscreen, Popup, Overlay, and Sheet modals.
            </p>
          </div>
          <div className="bg-white/50 rounded-lg p-3">
            <h4 className="font-medium text-pink-800 mb-2">6 Animations</h4>
            <p className="text-pink-700">
              Fade, Scale, and 4 directional slide animations.
            </p>
          </div>
          <div className="bg-white/50 rounded-lg p-3">
            <h4 className="font-medium text-pink-800 mb-2">4 Backdrops</h4>
            <p className="text-pink-700">
              Blur, Dark, Light, and None backdrop options.
            </p>
          </div>
          <div className="bg-white/50 rounded-lg p-3">
            <h4 className="font-medium text-pink-800 mb-2">Stacking</h4>
            <p className="text-pink-700">
              Multiple modals can be stacked with proper z-index management.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ModalShowcase