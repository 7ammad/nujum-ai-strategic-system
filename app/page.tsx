'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  BarChart3, 
  Brain, 
  Target, 
  Users, 
  TrendingUp, 
  Lightbulb,
  ChevronRight,
  Menu,
  X,
  Sun,
  Moon
} from 'lucide-react'

// Import components
import ResearchOverview from './components/ResearchOverview'
import CompetitiveLandscape from './components/CompetitiveLandscape'
import CEOProfile from './components/CEOProfile'
import PainPointsMatrix from './components/PainPointsMatrix'
import SolutionsRoadmap from './components/SolutionsRoadmap'
import NinetyDayPlan from './components/NinetyDayPlan'

const sections = [
  { id: 'research', title: 'Research Overview', icon: BarChart3, color: 'blue' },
  { id: 'competitive', title: 'Competitive Landscape', icon: Target, color: 'red' },
  { id: 'ceo', title: 'CEO Intelligence', icon: Brain, color: 'purple' },
  { id: 'pain-points', title: 'Pain Points Matrix', icon: Users, color: 'orange' },
  { id: 'solutions', title: 'Strategic Solutions', icon: Lightbulb, color: 'green' },
  { id: 'plan', title: '90-Day Action Plan', icon: TrendingUp, color: 'blue' },
]

export default function Home() {
  const [activeSection, setActiveSection] = useState('research')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'dark') {
      setIsDarkMode(true)
      document.documentElement.setAttribute('data-theme', 'dark')
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = !isDarkMode
    setIsDarkMode(newTheme)
    localStorage.setItem('theme', newTheme ? 'dark' : 'light')
    document.documentElement.setAttribute('data-theme', newTheme ? 'dark' : 'light')
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'research':
        return <ResearchOverview />
      case 'competitive':
        return <CompetitiveLandscape />
      case 'ceo':
        return <CEOProfile />
      case 'pain-points':
        return <PainPointsMatrix />
      case 'solutions':
        return <SolutionsRoadmap />
      case 'plan':
        return <NinetyDayPlan />
      default:
        return <ResearchOverview />
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  Nujum AI Strategic System
                </h1>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl glass hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                {isDarkMode ? (
                  <Sun className="w-5 h-5 text-yellow-500" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-600" />
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-xl glass hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                {isMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Sidebar Navigation */}
        <nav className={`${isMenuOpen ? 'block' : 'hidden'} md:block w-64 glass border-r border-gray-200 dark:border-gray-700`}>
          <div className="p-4">
            <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
              Strategic Intelligence
            </h2>
            <div className="space-y-2">
              {sections.map((section) => {
                const Icon = section.icon
                const isActive = activeSection === section.id
                return (
                  <button
                    key={section.id}
                    onClick={() => {
                      setActiveSection(section.id)
                      setIsMenuOpen(false)
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all duration-200 ${
                      isActive
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{section.title}</span>
                    {isActive && (
                      <ChevronRight className="w-4 h-4 ml-auto" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="animate-fade-in-up"
              >
                {renderSection()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  )
}
