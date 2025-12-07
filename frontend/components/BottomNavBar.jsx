'use client'

import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiHome, 
  FiList, 
  FiPlus, 
  FiBell, 
  FiSettings,
  FiDroplet
} from 'react-icons/fi'

const BottomNavBar = ({ onAddWater }) => {
  const pathname = usePathname()
  const router = useRouter()
  const [showAddModal, setShowAddModal] = useState(false)

  const navItems = [
    { id: 'dashboard', label: 'Home', icon: FiHome, path: '/dashboard' },
    { id: 'logs', label: 'Logs', icon: FiList, path: '/logs' },
    { id: 'add', label: 'Add', icon: FiPlus, path: null, isAction: true },
    { id: 'reminders', label: 'Reminders', icon: FiBell, path: '/reminders' },
    { id: 'settings', label: 'Settings', icon: FiSettings, path: '/settings' },
  ]

  const handleItemPress = (item) => {
    if (item.isAction) {
      setShowAddModal(true)
    } else if (item.path) {
      router.push(item.path)
    }
  }

  const handleAddWater = (amount) => {
    onAddWater?.(amount)
    setShowAddModal(false)
  }

  const QuickAddModal = () => (
    <AnimatePresence>
      {showAddModal && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAddModal(false)}
          />
          <motion.div
            className="fixed bottom-20 left-4 right-4 bg-white dark:bg-dark-card rounded-3xl p-6 z-50 card-shadow"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-aqua/10 dark:bg-aqua/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <FiDroplet className="text-aqua text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-navy dark:text-dark-text">Log Water</h3>
              <p className="text-navy/60 dark:text-dark-muted text-sm">How much did you drink?</p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              {[250, 350, 500, 750].map((amount) => (
                <motion.button
                  key={amount}
                  onClick={() => handleAddWater(amount)}
                  className="bg-aqua/5 dark:bg-aqua/10 hover:bg-aqua/10 dark:hover:bg-aqua/20 text-navy dark:text-dark-text py-4 rounded-2xl font-medium transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {amount}ml
                </motion.button>
              ))}
            </div>

            <button
              onClick={() => setShowAddModal(false)}
              className="w-full py-3 text-navy/60 dark:text-dark-muted font-medium"
            >
              Cancel
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-dark-card border-t border-gray-100 dark:border-dark-surface z-30">
        <div className="flex items-center justify-around py-2 px-4 max-w-md mx-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.path
            const Icon = item.icon
            
            return (
              <motion.button
                key={item.id}
                onClick={() => handleItemPress(item)}
                className={`flex flex-col items-center justify-center p-2 rounded-2xl min-w-0 flex-1 relative ${
                  item.isAction 
                    ? 'mx-2' 
                    : ''
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.isAction ? (
                  <motion.div
                    className="w-14 h-14 bg-aqua rounded-full flex items-center justify-center button-shadow"
                    animate={{ 
                      rotate: showAddModal ? 45 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <Icon className="text-white text-xl" />
                  </motion.div>
                ) : (
                  <>
                    <motion.div
                      className={`p-2 rounded-xl transition-colors ${
                        isActive ? 'bg-aqua/10' : ''
                      }`}
                      animate={{
                        backgroundColor: isActive ? 'rgba(0, 194, 209, 0.1)' : 'transparent',
                      }}
                    >
                      <Icon 
                        className={`text-xl ${
                          isActive ? 'text-aqua' : 'text-navy/50 dark:text-dark-muted'
                        }`} 
                      />
                    </motion.div>
                    
                    <span 
                      className={`text-xs font-medium mt-1 ${
                        isActive ? 'text-aqua' : 'text-navy/50 dark:text-dark-muted'
                      }`}
                    >
                      {item.label}
                    </span>
                    
                    {isActive && (
                      <motion.div
                        className="absolute -top-1 w-1 h-1 bg-aqua rounded-full"
                        layoutId="activeIndicator"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </motion.button>
            )
          })}
        </div>
      </div>
      
      <QuickAddModal />
      
      {/* Bottom padding for content */}
      <div className="h-20" />
    </>
  )
}

export default BottomNavBar