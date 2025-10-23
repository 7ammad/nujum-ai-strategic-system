'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX,
  Languages,
  Brain,
  CheckCircle,
  AlertCircle,
  Loader2
} from 'lucide-react'

interface VoiceInterfaceProps {
  onTranscript: (text: string, language: 'ar' | 'en') => void
  onInsight: (insight: string) => void
  isListening: boolean
  onListeningChange: (listening: boolean) => void
}

interface VoiceState {
  isRecording: boolean
  isProcessing: boolean
  currentLanguage: 'ar' | 'en'
  confidence: number
  lastTranscript: string
  isSpeaking: boolean
}

export default function VoiceInterface({ 
  onTranscript, 
  onInsight, 
  isListening, 
  onListeningChange 
}: VoiceInterfaceProps) {
  const [voiceState, setVoiceState] = useState<VoiceState>({
    isRecording: false,
    isProcessing: false,
    currentLanguage: 'en',
    confidence: 0,
    lastTranscript: '',
    isSpeaking: false
  })

  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const synthesisRef = useRef<SpeechSynthesisUtterance | null>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      
      recognitionRef.current.continuous = true
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = 'en-US'

      recognitionRef.current.onstart = () => {
        setVoiceState(prev => ({ ...prev, isRecording: true, isProcessing: false }))
        onListeningChange(true)
      }

      recognitionRef.current.onresult = (event) => {
        let finalTranscript = ''
        let interimTranscript = ''
        let confidence = 0

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i]
          if (result.isFinal) {
            finalTranscript += result[0].transcript
            confidence = result[0].confidence || 0
          } else {
            interimTranscript += result[0].transcript
          }
        }

        if (finalTranscript) {
          const detectedLanguage = detectLanguage(finalTranscript)
          setVoiceState(prev => ({ 
            ...prev, 
            lastTranscript: finalTranscript,
            confidence,
            currentLanguage: detectedLanguage
          }))
          
          onTranscript(finalTranscript, detectedLanguage)
          processResponse(finalTranscript, detectedLanguage)
        }
      }

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error)
        setVoiceState(prev => ({ ...prev, isRecording: false, isProcessing: false }))
        onListeningChange(false)
      }

      recognitionRef.current.onend = () => {
        setVoiceState(prev => ({ ...prev, isRecording: false }))
        onListeningChange(false)
      }
    }
  }, [onTranscript, onListeningChange])

  // Detect language from text
  const detectLanguage = (text: string): 'ar' | 'en' => {
    // Simple Arabic detection - look for Arabic characters
    const arabicRegex = /[\u0600-\u06FF]/
    return arabicRegex.test(text) ? 'ar' : 'en'
  }

  // Process response and generate insights
  const processResponse = async (text: string, language: 'ar' | 'en') => {
    setVoiceState(prev => ({ ...prev, isProcessing: true }))
    
    try {
      // Simulate AI processing
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Generate insight based on response
      const insight = generateInsight(text, language)
      onInsight(insight)
      
    } catch (error) {
      console.error('Error processing response:', error)
    } finally {
      setVoiceState(prev => ({ ...prev, isProcessing: false }))
    }
  }

  // Generate insight from response
  const generateInsight = (text: string, language: 'ar' | 'en'): string => {
    // This would be replaced with actual AI processing
    const insights = [
      'This reveals a key pain point in daily operations',
      'Strong indication of strategic priorities',
      'Important insight about technology needs',
      'Valuable information about decision-making process'
    ]
    
    return insights[Math.floor(Math.random() * insights.length)]
  }

  // Start/stop listening
  const toggleListening = useCallback(() => {
    if (!recognitionRef.current) return

    if (voiceState.isRecording) {
      recognitionRef.current.stop()
    } else {
      recognitionRef.current.start()
    }
  }, [voiceState.isRecording])

  // Speak text
  const speak = useCallback((text: string, language: 'ar' | 'en' = 'en') => {
    if (synthesisRef.current) {
      speechSynthesis.cancel()
    }

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = language === 'ar' ? 'ar-SA' : 'en-US'
    utterance.rate = 0.9
    utterance.pitch = 1
    utterance.volume = 0.8

    utterance.onstart = () => {
      setVoiceState(prev => ({ ...prev, isSpeaking: true }))
    }

    utterance.onend = () => {
      setVoiceState(prev => ({ ...prev, isSpeaking: false }))
    }

    synthesisRef.current = utterance
    speechSynthesis.speak(utterance)
  }, [])

  // Stop speaking
  const stopSpeaking = useCallback(() => {
    speechSynthesis.cancel()
    setVoiceState(prev => ({ ...prev, isSpeaking: false }))
  }, [])

  return (
    <div className="space-y-6">
      {/* Voice Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Voice Interface
          </h2>
          <div className="flex items-center space-x-2">
            <Languages className="w-5 h-5 text-blue-500" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
              {voiceState.currentLanguage === 'ar' ? 'العربية' : 'English'}
            </span>
          </div>
        </div>

        {/* Voice Controls */}
        <div className="flex items-center justify-center space-x-4 mb-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleListening}
            disabled={voiceState.isProcessing}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 ${
              voiceState.isRecording
                ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                : 'bg-blue-500 text-white hover:bg-blue-600 shadow-lg shadow-blue-500/30'
            } ${voiceState.isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {voiceState.isProcessing ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : voiceState.isRecording ? (
              <MicOff className="w-6 h-6" />
            ) : (
              <Mic className="w-6 h-6" />
            )}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={voiceState.isSpeaking ? stopSpeaking : () => speak('Hello, how can I help you?')}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
              voiceState.isSpeaking
                ? 'bg-orange-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            {voiceState.isSpeaking ? (
              <VolumeX className="w-5 h-5" />
            ) : (
              <Volume2 className="w-5 h-5" />
            )}
          </motion.button>
        </div>

        {/* Status Indicators */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
              Status
            </div>
            <div className="flex items-center justify-center space-x-2">
              {voiceState.isRecording ? (
                <>
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-red-600 dark:text-red-400">
                    Listening
                  </span>
                </>
              ) : voiceState.isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                  <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    Processing
                  </span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Ready
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="text-center">
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
              Confidence
            </div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">
              {Math.round(voiceState.confidence * 100)}%
            </div>
          </div>
        </div>
      </motion.div>

      {/* Live Transcript */}
      <AnimatePresence>
        {voiceState.lastTranscript && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="card p-6"
          >
            <div className="flex items-center space-x-2 mb-3">
              <Brain className="w-5 h-5 text-purple-500" />
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Live Transcript
              </h3>
            </div>
            
            <div className={`p-4 rounded-2xl bg-gray-50 dark:bg-gray-800 ${
              voiceState.currentLanguage === 'ar' ? 'text-right' : 'text-left'
            }`}>
              <p className="text-gray-900 dark:text-white">
                {voiceState.lastTranscript}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 gap-4"
      >
        <button
          onClick={() => speak('What are your biggest challenges?', 'en')}
          className="p-4 rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/10 hover:bg-blue-100 dark:hover:bg-blue-900/20 transition-colors"
        >
          <div className="text-center">
            <CheckCircle className="w-6 h-6 text-blue-500 mx-auto mb-2" />
            <div className="text-sm font-medium text-gray-900 dark:text-white">
              Ask About Challenges
            </div>
          </div>
        </button>

        <button
          onClick={() => speak('ما هي أكبر التحديات التي تواجهها؟', 'ar')}
          className="p-4 rounded-2xl border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10 hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors"
        >
          <div className="text-center">
            <CheckCircle className="w-6 h-6 text-green-500 mx-auto mb-2" />
            <div className="text-sm font-medium text-gray-900 dark:text-white">
              اسأل عن التحديات
            </div>
          </div>
        </button>
      </motion.div>
    </div>
  )
}
