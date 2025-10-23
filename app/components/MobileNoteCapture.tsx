'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Mic, 
  MicOff, 
  Save, 
  Download, 
  Upload,
  Wifi,
  WifiOff,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

interface NoteData {
  theme: string
  question: string
  response: string
  timestamp: string
  isOffline: boolean
}

export default function MobileNoteCapture() {
  const [isRecording, setIsRecording] = useState(false)
  const [isOnline, setIsOnline] = useState(true)
  const [notes, setNotes] = useState<NoteData[]>([])
  const [currentNote, setCurrentNote] = useState('')
  const [selectedTheme, setSelectedTheme] = useState('')
  const [selectedQuestion, setSelectedQuestion] = useState('')

  const themes = [
    {
      id: 'theme1',
      name: 'Big Picture & Vision',
      questions: [
        'What\'s the one chapter you want to be remembered for?',
        'What does "scale" really mean to you?',
        'One year from today, if I\'ve been 100% successful, what does that look like?'
      ]
    },
    {
      id: 'theme2',
      name: 'Pain Points',
      questions: [
        'Walk me through yesterday - what was the first thing that made you frustrated?',
        'What part of your business feels like a "black box" to you?',
        'What are the top 5 numbers you\'d want to see every morning?'
      ]
    },
    {
      id: 'theme3',
      name: 'Technology & AI',
      questions: [
        'Walk me through one of those failed experiences - what was the original promise?',
        'What\'s the dream scenario for AI? What\'s the nightmare scenario?',
        'What\'s the main bottleneck in the company\'s technology?'
      ]
    },
    {
      id: 'theme4',
      name: 'Operating System',
      questions: [
        'What does your perfect communication rhythm look like?',
        'Who are the "pillars" in this company?',
        'How do you prefer to make decisions?'
      ]
    }
  ]

  useEffect(() => {
    const handleOnlineStatus = () => {
      setIsOnline(navigator.onLine)
    }

    window.addEventListener('online', handleOnlineStatus)
    window.addEventListener('offline', handleOnlineStatus)

    // Load saved notes from localStorage
    const savedNotes = localStorage.getItem('trip-notes')
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes))
    }

    return () => {
      window.removeEventListener('online', handleOnlineStatus)
      window.removeEventListener('offline', handleOnlineStatus)
    }
  }, [])

  useEffect(() => {
    // Save notes to localStorage whenever notes change
    localStorage.setItem('trip-notes', JSON.stringify(notes))
  }, [notes])

  const startRecording = () => {
    setIsRecording(true)
    // In a real implementation, this would start voice recording
    // For now, we'll simulate with a text input
  }

  const stopRecording = () => {
    setIsRecording(false)
  }

  const saveNote = () => {
    if (!currentNote.trim() || !selectedTheme || !selectedQuestion) return

    const newNote: NoteData = {
      theme: selectedTheme,
      question: selectedQuestion,
      response: currentNote,
      timestamp: new Date().toISOString(),
      isOffline: !isOnline
    }

    setNotes(prev => [...prev, newNote])
    setCurrentNote('')
    setSelectedTheme('')
    setSelectedQuestion('')
  }

  const exportNotes = () => {
    const dataStr = JSON.stringify(notes, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `trip-notes-${new Date().toISOString().split('T')[0]}.json`
    link.click()
  }

  const syncNotes = async () => {
    if (!isOnline) return

    try {
      // In a real implementation, this would sync with the server
      console.log('Syncing notes...', notes)
      // Simulate sync delay
      await new Promise(resolve => setTimeout(resolve, 1000))
    } catch (error) {
      console.error('Sync failed:', error)
    }
  }

  const getThemeName = (themeId: string) => {
    return themes.find(t => t.id === themeId)?.name || themeId
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="sticky top-0 z-50 glass border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">
              Trip Notes
            </h1>
            <div className="flex items-center space-x-2">
              {isOnline ? (
                <Wifi className="w-5 h-5 text-green-500" />
              ) : (
                <WifiOff className="w-5 h-5 text-orange-500" />
              )}
              <span className="text-sm text-gray-600 dark:text-gray-300">
                {notes.length} notes
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Note Capture Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6"
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Capture CEO Response
          </h2>

          <div className="space-y-4">
            {/* Theme Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Theme
              </label>
              <select
                value={selectedTheme}
                onChange={(e) => setSelectedTheme(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="">Select a theme</option>
                {themes.map(theme => (
                  <option key={theme.id} value={theme.id}>
                    {theme.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Question Selection */}
            {selectedTheme && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Question
                </label>
                <select
                  value={selectedQuestion}
                  onChange={(e) => setSelectedQuestion(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option value="">Select a question</option>
                  {themes.find(t => t.id === selectedTheme)?.questions.map((question, index) => (
                    <option key={index} value={question}>
                      {question}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Response Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                CEO Response
              </label>
              <div className="relative">
                <textarea
                  value={currentNote}
                  onChange={(e) => setCurrentNote(e.target.value)}
                  placeholder="Capture the CEO's response here..."
                  className="w-full px-4 py-3 rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white min-h-[120px] resize-none"
                />
                <button
                  onClick={isRecording ? stopRecording : startRecording}
                  className={`absolute bottom-3 right-3 p-2 rounded-full ${
                    isRecording 
                      ? 'bg-red-500 text-white' 
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Save Button */}
            <button
              onClick={saveNote}
              disabled={!currentNote.trim() || !selectedTheme || !selectedQuestion}
              className="w-full btn disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Response
            </button>
          </div>
        </motion.div>

        {/* Notes List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Captured Notes
            </h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={exportNotes}
                className="p-2 rounded-xl glass hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <Download className="w-4 h-4" />
              </button>
              {isOnline && (
                <button
                  onClick={syncNotes}
                  className="p-2 rounded-xl glass hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <Upload className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <AnimatePresence>
            {notes.map((note, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="card p-4"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      {getThemeName(note.theme)}
                    </span>
                    {note.isOffline && (
                      <WifiOff className="w-4 h-4 text-orange-500" />
                    )}
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(note.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {note.question}
                </h3>
                
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {note.response}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>

          {notes.length === 0 && (
            <div className="text-center py-8">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">
                No notes captured yet. Start by selecting a theme and question above.
              </p>
            </div>
          )}
        </motion.div>

        {/* Status Bar */}
        <div className="fixed bottom-4 left-4 right-4">
          <div className="glass rounded-2xl p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {isOnline ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-green-600 dark:text-green-400">
                      Online - Auto-sync enabled
                    </span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-orange-500" />
                    <span className="text-sm text-orange-600 dark:text-orange-400">
                      Offline - Notes saved locally
                    </span>
                  </>
                )}
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {notes.length} notes saved
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
