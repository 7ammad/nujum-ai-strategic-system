'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Send, 
  Loader2, 
  AlertCircle, 
  CheckCircle,
  Brain,
  Zap
} from 'lucide-react'

interface LiveAnalysisToolProps {
  staticContext: string
  onNewInsight: (insight: string) => void
}

interface AnalysisState {
  isLoading: boolean
  error: string | null
  lastAnalysis: string | null
}

export default function LiveAnalysisTool({ staticContext, onNewInsight }: LiveAnalysisToolProps) {
  const [notes, setNotes] = useState('')
  const [analysisState, setAnalysisState] = useState<AnalysisState>({
    isLoading: false,
    error: null,
    lastAnalysis: null
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!notes.trim()) return

    setAnalysisState({ isLoading: true, error: null, lastAnalysis: null })

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          notes: notes.trim(),
          context: staticContext
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze')
      }

      // Success - add insight and clear notes
      onNewInsight(data.insight)
      setNotes('')
      setAnalysisState({ 
        isLoading: false, 
        error: null, 
        lastAnalysis: data.insight 
      })

    } catch (error) {
      console.error('Analysis error:', error)
      setAnalysisState({ 
        isLoading: false, 
        error: error instanceof Error ? error.message : 'Unknown error',
        lastAnalysis: null
      })
    }
  }

  const quickNotes = [
    "The Al Zulfi club is losing SAR 50k per week",
    "We need better visibility into daily operations",
    "ROSHN is our biggest competitive threat",
    "NHC partnerships could be our growth engine",
    "Technology adoption is our biggest challenge"
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6"
    >
      <div className="flex items-center space-x-3 mb-6">
        <Brain className="w-6 h-6 text-purple-500" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Live Analysis Tool
        </h2>
        <div className="ml-auto">
          <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
            <Zap className="w-4 h-4" />
            <span>AI-Powered Strategic Analysis</span>
          </div>
        </div>
      </div>

      {/* Quick Notes */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Quick Notes (Click to use):
        </h3>
        <div className="flex flex-wrap gap-2">
          {quickNotes.map((note, index) => (
            <button
              key={index}
              onClick={() => setNotes(note)}
              className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              {note}
            </button>
          ))}
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            CEO Comment / Key Insight
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Type the CEO's key comment or insight here..."
            className="w-full px-4 py-3 rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white min-h-[120px] resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={analysisState.isLoading}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {notes.length} characters
          </div>
          
          <motion.button
            type="submit"
            disabled={!notes.trim() || analysisState.isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`px-6 py-3 rounded-2xl font-medium transition-all duration-200 flex items-center space-x-2 ${
              !notes.trim() || analysisState.isLoading
                ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                : 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg shadow-blue-500/30'
            }`}
          >
            {analysisState.isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Generate Insight</span>
              </>
            )}
          </motion.button>
        </div>
      </form>

      {/* Status Messages */}
      <AnimatePresence>
        {analysisState.error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 p-4 rounded-2xl bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800"
          >
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <span className="text-sm text-red-700 dark:text-red-400">
                {analysisState.error}
              </span>
            </div>
          </motion.div>
        )}

        {analysisState.lastAnalysis && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 p-4 rounded-2xl bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800"
          >
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-sm font-medium text-green-700 dark:text-green-400">
                Analysis Complete
              </span>
            </div>
            <p className="text-sm text-green-600 dark:text-green-300">
              {analysisState.lastAnalysis}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instructions */}
      <div className="mt-6 p-4 rounded-2xl bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800">
        <h4 className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-2">
          💡 How to Use:
        </h4>
        <ul className="text-xs text-blue-600 dark:text-blue-300 space-y-1">
          <li>• Type or speak the CEO's key comments into the textarea</li>
          <li>• Click "Generate Insight" to get AI-powered strategic analysis</li>
          <li>• Use insights to guide the live strategic discussion</li>
          <li>• Build the 90-day plan together with AI-augmented insights</li>
        </ul>
      </div>
    </motion.div>
  )
}
