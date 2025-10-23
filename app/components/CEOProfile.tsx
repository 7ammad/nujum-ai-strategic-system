'use client'

import { motion } from 'framer-motion'
import { 
  Brain, 
  Target, 
  Users, 
  MessageSquare,
  Clock,
  CheckCircle,
  AlertTriangle,
  Lightbulb
} from 'lucide-react'

const ceoProfile = {
  name: 'Abdullah Al-Odhaib',
  title: 'CEO, Nujum Assalam Holding',
  appointmentDate: 'May 2017 (Unverified)',
  status: 'Needs Verification',
  riskLevel: 'High'
}

const operatingSystem = {
  leadershipStyle: 'To be determined from interview',
  communicationPreferences: 'To be determined from interview',
  decisionMakingPattern: 'To be determined from interview',
  riskProfile: 'To be determined from interview',
  workingHours: 'To be determined from interview',
  informationStyle: 'To be determined from interview'
}

const painPoints = [
  {
    category: 'Daily Friction',
    description: 'To be captured during interview',
    priority: 'High',
    impact: 'To be determined',
    solutions: []
  },
  {
    category: 'Black Box Problems',
    description: 'To be captured during interview',
    priority: 'High',
    impact: 'To be determined',
    solutions: []
  },
  {
    category: 'Communication Bottlenecks',
    description: 'To be captured during interview',
    priority: 'Medium',
    impact: 'To be determined',
    solutions: []
  }
]

const top5Numbers = [
  { metric: 'To be determined', value: '', description: 'From CEO interview' },
  { metric: 'To be determined', value: '', description: 'From CEO interview' },
  { metric: 'To be determined', value: '', description: 'From CEO interview' },
  { metric: 'To be determined', value: '', description: 'From CEO interview' },
  { metric: 'To be determined', value: '', description: 'From CEO interview' }
]

const interviewThemes = [
  {
    theme: 'Big Picture & Vision',
    icon: Target,
    color: 'blue',
    questions: [
      'What\'s the one chapter you want to be remembered for?',
      'What does "scale" really mean to you?',
      'One year from today, if I\'ve been 100% successful, what does that look like?'
    ],
    objectives: [
      'Understand legacy vision and values',
      'Define endgame and success metrics',
      'Create "another me" blueprint'
    ]
  },
  {
    theme: 'Pain Points & Friction',
    icon: AlertTriangle,
    color: 'orange',
    questions: [
      'Walk me through yesterday - what was the first thing that made you frustrated?',
      'What part of your business feels like a "black box" to you?',
      'What are the top 5 numbers you\'d want to see every morning?'
    ],
    objectives: [
      'Identify daily friction points',
      'Map black box problems',
      'Define dashboard requirements'
    ]
  },
  {
    theme: 'Technology & AI',
    icon: Brain,
    color: 'purple',
    questions: [
      'Walk me through one of those failed experiences - what was the original promise?',
      'What\'s the dream scenario for AI? What\'s the nightmare scenario?',
      'What\'s the main bottleneck in the company\'s technology?'
    ],
    objectives: [
      'Learn from past failures',
      'Define AI scope and vision',
      'Assess current systems'
    ]
  },
  {
    theme: 'Operating System & People',
    icon: Users,
    color: 'green',
    questions: [
      'What does your perfect communication rhythm look like?',
      'Who are the "pillars" in this company?',
      'How do you prefer to make decisions?'
    ],
    objectives: [
      'Map communication preferences',
      'Identify inner circle and allies',
      'Understand decision-making patterns'
    ]
  }
]

const researchBasedQuestions = [
  {
    category: 'Verification Priorities',
    questions: [
      'Can you help me understand the current leadership team and subsidiary operations?',
      'Can you walk me through the verified project portfolio and delivery track record?'
    ]
  },
  {
    category: 'Competitive Positioning',
    questions: [
      'Given the competitive landscape with ROSHN and Dar Al Arkan, how do you see Nujum Assalam differentiating itself?',
      'What\'s your strategy for competing with PIF-backed entities that have unlimited capital?'
    ]
  },
  {
    category: 'NHC Partnership Strategy',
    questions: [
      'I see NHC has massive opportunities with 600,000 units by 2030. What\'s your current relationship with NHC?',
      'The Al-Fursan District seems like a major opportunity. Are you positioned to participate in Phase 2 and beyond?'
    ]
  },
  {
    category: 'IPO Readiness',
    questions: [
      'The research shows you\'re preparing for a Nomu IPO. What\'s the timeline, and what are the main challenges?',
      'What would you say are the biggest risks to the IPO success?'
    ]
  },
  {
    category: 'Al Zulfi FC Integration',
    questions: [
      'The Al Zulfi FC acquisition is fascinating. How do you see this fitting into the broader real estate strategy?',
      'What\'s your vision for integrating the sports club with your development projects?'
    ]
  }
]

export default function CEOProfile() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          CEO Intelligence System
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Comprehensive framework for understanding the CEO's operating system, 
          pain points, and strategic vision during the Al Zulfi trip.
        </p>
      </motion.div>

      {/* CEO Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {ceoProfile.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              {ceoProfile.title}
            </p>
            <div className="flex items-center space-x-4 mt-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Appointment: {ceoProfile.appointmentDate}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                ceoProfile.riskLevel === 'High' 
                  ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                  : 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
              }`}>
                {ceoProfile.status}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Interview Themes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-6"
      >
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center">
          Interview Framework - 4 Core Themes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {interviewThemes.map((theme, index) => {
            const Icon = theme.icon
            return (
              <div
                key={index}
                className={`card p-6 border-l-4 border-${theme.color}-500`}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <Icon className={`w-6 h-6 text-${theme.color}-600 dark:text-${theme.color}-400`} />
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {theme.theme}
                  </h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Key Questions:
                    </h4>
                    <ul className="space-y-1">
                      {theme.questions.map((question, idx) => (
                        <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                          <MessageSquare className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <span>"{question}"</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Objectives:
                    </h4>
                    <ul className="space-y-1">
                      {theme.objectives.map((objective, idx) => (
                        <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                          <Target className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <span>{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </motion.div>

      {/* Research-Based Questions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <Lightbulb className="w-6 h-6 text-blue-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Research-Based Follow-Up Questions
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {researchBasedQuestions.map((category, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/10"
            >
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                {category.category}
              </h3>
              <ul className="space-y-2">
                {category.questions.map((question, idx) => (
                  <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                    <MessageSquare className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>"{question}"</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Pain Points Matrix */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <AlertTriangle className="w-6 h-6 text-orange-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Pain Points Matrix (To be filled during interview)
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {painPoints.map((painPoint, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/10"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  {painPoint.category}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  painPoint.priority === 'High' 
                    ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                }`}>
                  {painPoint.priority} Priority
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {painPoint.description}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Top 5 Dashboard Numbers */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <Clock className="w-6 h-6 text-green-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            CEO Dashboard - Top 5 Numbers (To be captured during interview)
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {top5Numbers.map((metric, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10 text-center"
            >
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <span className="text-lg font-bold text-green-600 dark:text-green-400">
                  {index + 1}
                </span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                {metric.metric}
              </h3>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1">
                {metric.value}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Operating System Profile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <Users className="w-6 h-6 text-purple-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            CEO Operating System Profile (To be completed during interview)
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Leadership Style
            </h3>
            <div className="space-y-2">
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Communication Style:
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {operatingSystem.communicationPreferences}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Decision Making:
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {operatingSystem.decisionMakingPattern}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Risk Profile:
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {operatingSystem.riskProfile}
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Working Preferences
            </h3>
            <div className="space-y-2">
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Working Hours:
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {operatingSystem.workingHours}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Information Style:
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {operatingSystem.informationStyle}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Leadership Approach:
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {operatingSystem.leadershipStyle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
