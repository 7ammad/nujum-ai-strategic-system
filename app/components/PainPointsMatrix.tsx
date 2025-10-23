'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  AlertTriangle, 
  Clock, 
  Target, 
  CheckCircle,
  TrendingUp,
  Users,
  MessageSquare,
  Zap,
  Brain,
  Lightbulb
} from 'lucide-react'
import LiveAnalysisTool from './LiveAnalysisTool'

const painPoints = [
  {
    id: 1,
    category: 'Daily Friction',
    title: 'To be captured during interview',
    description: 'Specific repetitive tasks and daily bottlenecks',
    impact: 'High',
    frequency: 'Daily',
    priority: 'Critical',
    solutions: [],
    status: 'Pending Interview'
  },
  {
    id: 2,
    category: 'Black Box Problems',
    title: 'To be captured during interview',
    description: 'Areas lacking visibility and clear information',
    impact: 'High',
    frequency: 'Ongoing',
    priority: 'Critical',
    solutions: [],
    status: 'Pending Interview'
  },
  {
    id: 3,
    category: 'Communication Bottlenecks',
    title: 'To be captured during interview',
    description: 'Information flow issues and reporting delays',
    impact: 'Medium',
    frequency: 'Weekly',
    priority: 'High',
    solutions: [],
    status: 'Pending Interview'
  },
  {
    id: 4,
    category: 'Technology Gaps',
    title: 'To be captured during interview',
    description: 'System limitations and integration issues',
    impact: 'Medium',
    frequency: 'Ongoing',
    priority: 'High',
    solutions: [],
    status: 'Pending Interview'
  },
  {
    id: 5,
    category: 'Strategic Planning',
    title: 'To be captured during interview',
    description: 'Long-term planning and decision-making challenges',
    impact: 'High',
    frequency: 'Monthly',
    priority: 'High',
    solutions: [],
    status: 'Pending Interview'
  }
]

const impactLevels = [
  { level: 'Critical', color: 'red', description: 'Blocks core operations' },
  { level: 'High', color: 'orange', description: 'Significantly impacts efficiency' },
  { level: 'Medium', color: 'yellow', description: 'Moderate impact on operations' },
  { level: 'Low', color: 'green', description: 'Minor operational impact' }
]

const solutionCategories = [
  {
    category: 'AI Automation',
    icon: Zap,
    color: 'blue',
    description: 'Automate repetitive tasks and processes',
    examples: [
      'Email management and prioritization',
      'Report generation and analysis',
      'Meeting scheduling and preparation',
      'Document processing and summarization'
    ]
  },
  {
    category: 'Dashboard & Analytics',
    icon: TrendingUp,
    color: 'green',
    description: 'Provide real-time visibility and insights',
    examples: [
      'CEO dashboard with top 5 KPIs',
      'Real-time performance monitoring',
      'Predictive analytics and forecasting',
      'Custom reporting and visualization'
    ]
  },
  {
    category: 'Communication Tools',
    icon: MessageSquare,
    color: 'purple',
    description: 'Streamline information flow and collaboration',
    examples: [
      'Unified communication platform',
      'Automated status updates',
      'Meeting transcription and summaries',
      'Team collaboration tools'
    ]
  },
  {
    category: 'Process Optimization',
    icon: Target,
    color: 'orange',
    description: 'Improve existing workflows and procedures',
    examples: [
      'Workflow automation',
      'Approval process streamlining',
      'Resource allocation optimization',
      'Quality control automation'
    ]
  }
]

const quickWins = [
  {
    title: 'CEO Dashboard',
    description: 'Create real-time dashboard with top 5 KPIs',
    timeline: '2 weeks',
    impact: 'High',
    effort: 'Medium',
    category: 'Dashboard & Analytics'
  },
  {
    title: 'Email Automation',
    description: 'Automate email prioritization and responses',
    timeline: '1 week',
    impact: 'Medium',
    effort: 'Low',
    category: 'AI Automation'
  },
  {
    title: 'Meeting Summaries',
    description: 'Generate automatic meeting summaries and action items',
    timeline: '1 week',
    impact: 'Medium',
    effort: 'Low',
    category: 'AI Automation'
  },
  {
    title: 'Report Automation',
    description: 'Automate weekly/monthly report generation',
    timeline: '2 weeks',
    impact: 'High',
    effort: 'Medium',
    category: 'Process Optimization'
  }
]

interface LiveInsight {
  id: string
  text: string
  timestamp: Date
}

export default function PainPointsMatrix() {
  const [liveInsights, setLiveInsights] = useState<LiveInsight[]>([])

  const handleNewInsight = (insight: string) => {
    const newInsight: LiveInsight = {
      id: Date.now().toString(),
      text: insight,
      timestamp: new Date()
    }
    setLiveInsights(prev => [newInsight, ...prev])
  }

  // Static context for AI analysis
  const staticContext = `
Nujum Assalam Holding - Strategic Context:
- Saudi real estate company facing $110B market by 2030
- Competitive threats: ROSHN ($93B investment), Dar Al Arkan ($5.9B market cap)
- Opportunities: NHC partnerships (600k units by 2030), Al Zulfi FC integration
- Key challenges: Verification gaps, technology adoption, competitive positioning
- CEO pain points: Daily friction, black box problems, communication bottlenecks
- Strategic priorities: Quick wins, NHC partnerships, technology leadership, sports integration
`

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Pain Points Matrix
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Systematic analysis of CEO pain points, impact assessment, 
          and AI-powered solution mapping for maximum value creation.
        </p>
      </motion.div>

      {/* Live Analysis Tool */}
      <LiveAnalysisTool 
        staticContext={staticContext}
        onNewInsight={handleNewInsight}
      />

      {/* Live Insights */}
      {liveInsights.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6"
        >
          <div className="flex items-center space-x-3 mb-6">
            <Lightbulb className="w-6 h-6 text-yellow-500" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Live AI Insights
            </h2>
            <div className="ml-auto">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {liveInsights.length} insights generated
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {liveInsights.map((insight, index) => (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-2xl border border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/10"
              >
                <div className="flex items-start space-x-3">
                  <Brain className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-gray-900 dark:text-white font-medium">
                      {insight.text}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {insight.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Pain Points Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-6"
      >
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Identified Pain Points (To be filled during interview)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {painPoints.map((painPoint, index) => (
            <div
              key={index}
              className={`card p-6 border-l-4 border-${painPoint.impact === 'High' ? 'red' : painPoint.impact === 'Medium' ? 'orange' : 'yellow'}-500`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {painPoint.category}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  painPoint.priority === 'Critical' 
                    ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                    : painPoint.priority === 'High'
                    ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                }`}>
                  {painPoint.priority}
                </span>
              </div>
              
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                {painPoint.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                {painPoint.description}
              </p>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Impact:</span>
                  <span className={`font-medium ${
                    painPoint.impact === 'High' ? 'text-red-600 dark:text-red-400' :
                    painPoint.impact === 'Medium' ? 'text-orange-600 dark:text-orange-400' :
                    'text-yellow-600 dark:text-yellow-400'
                  }`}>
                    {painPoint.impact}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Frequency:</span>
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    {painPoint.frequency}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Status:</span>
                  <span className="font-medium text-blue-600 dark:text-blue-400">
                    {painPoint.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Impact Assessment */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <AlertTriangle className="w-6 h-6 text-orange-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Impact Assessment Framework
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {impactLevels.map((level, index) => (
            <div
              key={index}
              className={`p-4 rounded-2xl border border-${level.color}-200 dark:border-${level.color}-800 bg-${level.color}-50 dark:bg-${level.color}-900/10`}
            >
              <div className="flex items-center space-x-2 mb-2">
                <div className={`w-3 h-3 rounded-full bg-${level.color}-500`}></div>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {level.level}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {level.description}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Solution Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <Target className="w-6 h-6 text-blue-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            AI-Powered Solution Categories
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {solutionCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={index}
                className="p-4 rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/10"
              >
                <div className="flex items-center space-x-3 mb-3">
                  <Icon className={`w-6 h-6 text-${category.color}-600 dark:text-${category.color}-400`} />
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {category.category}
                  </h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                  {category.description}
                </p>
                <div>
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Examples:
                  </h4>
                  <ul className="space-y-1">
                    {category.examples.map((example, idx) => (
                      <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                        <CheckCircle className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </motion.div>

      {/* Quick Wins */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <Zap className="w-6 h-6 text-green-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Quick Win Opportunities
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickWins.map((win, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {win.title}
                </h3>
                <span className="text-xs font-medium text-green-600 dark:text-green-400">
                  {win.category}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                {win.description}
              </p>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>
                  <span className="text-gray-500 dark:text-gray-400">Timeline:</span>
                  <p className="font-medium text-gray-700 dark:text-gray-300">{win.timeline}</p>
                </div>
                <div>
                  <span className="text-gray-500 dark:text-gray-400">Impact:</span>
                  <p className={`font-medium ${
                    win.impact === 'High' ? 'text-red-600 dark:text-red-400' :
                    win.impact === 'Medium' ? 'text-orange-600 dark:text-orange-400' :
                    'text-green-600 dark:text-green-400'
                  }`}>
                    {win.impact}
                  </p>
                </div>
                <div>
                  <span className="text-gray-500 dark:text-gray-400">Effort:</span>
                  <p className={`font-medium ${
                    win.effort === 'Low' ? 'text-green-600 dark:text-green-400' :
                    win.effort === 'Medium' ? 'text-orange-600 dark:text-orange-400' :
                    'text-red-600 dark:text-red-400'
                  }`}>
                    {win.effort}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Priority Matrix */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <TrendingUp className="w-6 h-6 text-purple-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Priority Matrix (To be updated with interview data)
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              High Impact, Low Effort (Quick Wins)
            </h3>
            <div className="space-y-2">
              <div className="p-3 rounded-2xl bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  CEO Dashboard Implementation
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  Real-time KPI visibility
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Email Automation
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  Priority sorting and responses
                </p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              High Impact, High Effort (Strategic Projects)
            </h3>
            <div className="space-y-2">
              <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  AI-Powered Decision Support
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  Strategic analysis and recommendations
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Process Automation Suite
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  End-to-end workflow optimization
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
