'use client'

import { motion } from 'framer-motion'
import { 
  Lightbulb, 
  Target, 
  Zap, 
  Brain,
  TrendingUp,
  Users,
  MessageSquare,
  BarChart3,
  Clock,
  CheckCircle
} from 'lucide-react'

const solutionCategories = [
  {
    category: 'AI-Powered Automation',
    icon: Brain,
    color: 'blue',
    description: 'Intelligent automation of repetitive tasks and processes',
    solutions: [
      {
        name: 'Executive Assistant AI',
        description: 'Automated email management, meeting scheduling, and document processing',
        timeline: '2-4 weeks',
        impact: 'High',
        effort: 'Medium',
        features: [
          'Email prioritization and auto-responses',
          'Meeting scheduling and preparation',
          'Document analysis and summarization',
          'Task management and reminders'
        ]
      },
      {
        name: 'Process Automation Suite',
        description: 'End-to-end workflow automation for key business processes',
        timeline: '4-8 weeks',
        impact: 'High',
        effort: 'High',
        features: [
          'Report generation automation',
          'Approval workflow optimization',
          'Data processing and validation',
          'Integration with existing systems'
        ]
      }
    ]
  },
  {
    category: 'Intelligence & Analytics',
    icon: BarChart3,
    color: 'green',
    description: 'Real-time insights and predictive analytics for decision support',
    solutions: [
      {
        name: 'CEO Dashboard',
        description: 'Real-time KPI monitoring and performance tracking',
        timeline: '1-2 weeks',
        impact: 'High',
        effort: 'Low',
        features: [
          'Top 5 KPIs visualization',
          'Real-time performance metrics',
          'Trend analysis and forecasting',
          'Customizable views and filters'
        ]
      },
      {
        name: 'Business Intelligence AI',
        description: 'Market analysis, competitive intelligence, and strategic insights',
        timeline: '3-6 weeks',
        impact: 'High',
        effort: 'Medium',
        features: [
          'Market trend analysis',
          'Competitive intelligence',
          'Performance monitoring',
          'Predictive analytics'
        ]
      }
    ]
  },
  {
    category: 'Communication & Collaboration',
    icon: MessageSquare,
    color: 'purple',
    description: 'Streamlined communication and team collaboration tools',
    solutions: [
      {
        name: 'Unified Communication Platform',
        description: 'Integrated communication and collaboration tools',
        timeline: '2-3 weeks',
        impact: 'Medium',
        effort: 'Medium',
        features: [
          'Centralized messaging',
          'Video conferencing integration',
          'File sharing and collaboration',
          'Team status updates'
        ]
      },
      {
        name: 'Meeting Intelligence',
        description: 'AI-powered meeting analysis and optimization',
        timeline: '2-4 weeks',
        impact: 'Medium',
        effort: 'Medium',
        features: [
          'Meeting transcription',
          'Action item extraction',
          'Follow-up automation',
          'Meeting effectiveness analysis'
        ]
      }
    ]
  },
  {
    category: 'Strategic Planning',
    icon: Target,
    color: 'orange',
    description: 'Long-term strategic planning and decision support systems',
    solutions: [
      {
        name: 'Strategic Planning AI',
        description: 'AI-powered strategic analysis and planning support',
        timeline: '4-8 weeks',
        impact: 'High',
        effort: 'High',
        features: [
          'Scenario planning',
          'Risk assessment',
          'Opportunity identification',
          'Strategic recommendation engine'
        ]
      },
      {
        name: 'Decision Support System',
        description: 'Data-driven decision making and recommendation engine',
        timeline: '3-6 weeks',
        impact: 'High',
        effort: 'Medium',
        features: [
          'Data analysis and insights',
          'Recommendation engine',
          'Risk evaluation',
          'Outcome prediction'
        ]
      }
    ]
  }
]

const implementationPhases = [
  {
    phase: 'Phase 1: Quick Wins (Days 1-30)',
    duration: '30 days',
    focus: 'Immediate value creation and trust building',
    solutions: [
      'CEO Dashboard with top 5 KPIs',
      'Email automation and prioritization',
      'Meeting summaries and action items',
      'Basic report automation'
    ],
    successMetrics: [
      '5 hours saved per week',
      'Real-time KPI visibility',
      'Reduced email management time',
      'Automated meeting documentation'
    ]
  },
  {
    phase: 'Phase 2: Strategic Impact (Days 31-60)',
    duration: '30 days',
    focus: 'Strategic initiatives and process optimization',
    solutions: [
      'Business Intelligence AI deployment',
      'Process automation suite',
      'Communication platform integration',
      'Decision support system'
    ],
    successMetrics: [
      'Strategic insights generated',
      'Process efficiency gains',
      'Improved decision quality',
      'Team collaboration enhancement'
    ]
  },
  {
    phase: 'Phase 3: Transformation (Days 61-90)',
    duration: '30 days',
    focus: 'Full AI integration and competitive advantage',
    solutions: [
      'Strategic Planning AI',
      'Advanced automation suite',
      'Predictive analytics platform',
      'Complete system integration'
    ],
    successMetrics: [
      'Full AI transformation',
      'Competitive advantage established',
      'Scalable AI infrastructure',
      'Strategic partnership model'
    ]
  }
]

const technologyStack = [
  {
    category: 'AI & Machine Learning',
    technologies: [
      'OpenRouter API (Claude/GPT-4)',
      'Natural Language Processing',
      'Predictive Analytics',
      'Computer Vision'
    ]
  },
  {
    category: 'Data & Analytics',
    technologies: [
      'Real-time Data Processing',
      'Business Intelligence Tools',
      'Data Visualization',
      'API Integration'
    ]
  },
  {
    category: 'Automation & Integration',
    technologies: [
      'Workflow Automation',
      'API Integration',
      'Process Orchestration',
      'System Monitoring'
    ]
  },
  {
    category: 'User Interface',
    technologies: [
      'React/Next.js Frontend',
      'Responsive Design',
      'Real-time Updates',
      'Mobile Optimization'
    ]
  }
]

const roiProjections = [
  {
    metric: 'Time Savings',
    current: '0 hours/week',
    target: '20+ hours/week',
    value: 'SAR 50,000+ monthly',
    description: 'CEO time freed for strategic activities'
  },
  {
    metric: 'Process Efficiency',
    current: 'Manual processes',
    target: '90% automation',
    value: 'SAR 30,000+ monthly',
    description: 'Reduced operational costs and errors'
  },
  {
    metric: 'Decision Quality',
    current: 'Reactive decisions',
    target: 'Data-driven insights',
    value: 'SAR 100,000+ monthly',
    description: 'Improved strategic outcomes'
  },
  {
    metric: 'Competitive Advantage',
    current: 'Traditional approach',
    target: 'AI-powered operations',
    value: 'SAR 200,000+ monthly',
    description: 'Market differentiation and growth'
  }
]

export default function SolutionsRoadmap() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Strategic Solutions Roadmap
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          AI-powered solutions roadmap designed to transform operations, 
          enhance decision-making, and create competitive advantage.
        </p>
      </motion.div>

      {/* Solution Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-6"
      >
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          AI-Powered Solution Categories
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {solutionCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={index}
                className="card p-6"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <Icon className={`w-6 h-6 text-${category.color}-600 dark:text-${category.color}-400`} />
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {category.category}
                  </h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  {category.description}
                </p>
                <div className="space-y-3">
                  {category.solutions.map((solution, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {solution.name}
                        </h4>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            solution.impact === 'High' 
                              ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                              : 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400'
                          }`}>
                            {solution.impact} Impact
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            solution.effort === 'Low' 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                              : solution.effort === 'Medium'
                              ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                              : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                          }`}>
                            {solution.effort} Effort
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                        {solution.description}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-2">
                        <span>Timeline: {solution.timeline}</span>
                      </div>
                      <div>
                        <h5 className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Key Features:
                        </h5>
                        <ul className="space-y-1">
                          {solution.features.map((feature, featureIdx) => (
                            <li key={featureIdx} className="text-xs text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                              <CheckCircle className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </motion.div>

      {/* Implementation Phases */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <Clock className="w-6 h-6 text-blue-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            90-Day Implementation Phases
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {implementationPhases.map((phase, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/10"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {phase.phase}
                </h3>
                <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                  {phase.duration}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                {phase.focus}
              </p>
              <div className="space-y-3">
                <div>
                  <h4 className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Solutions:
                  </h4>
                  <ul className="space-y-1">
                    {phase.solutions.map((solution, idx) => (
                      <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                        <Zap className="w-3 h-3 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span>{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Success Metrics:
                  </h4>
                  <ul className="space-y-1">
                    {phase.successMetrics.map((metric, idx) => (
                      <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                        <Target className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{metric}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Technology Stack */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <Brain className="w-6 h-6 text-purple-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Technology Stack
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {technologyStack.map((stack, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-900/10"
            >
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                {stack.category}
              </h3>
              <ul className="space-y-1">
                {stack.technologies.map((tech, idx) => (
                  <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ROI Projections */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <TrendingUp className="w-6 h-6 text-green-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            ROI Projections
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {roiProjections.map((projection, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10"
            >
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                {projection.metric}
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Current:</span>
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    {projection.current}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Target:</span>
                  <span className="font-medium text-green-600 dark:text-green-400">
                    {projection.target}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Value:</span>
                  <span className="font-bold text-green-600 dark:text-green-400">
                    {projection.value}
                  </span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {projection.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Next Steps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <Lightbulb className="w-6 h-6 text-yellow-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Next Steps
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Immediate Actions (Next 24 Hours)
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Complete CEO interview during Al Zulfi trip</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Process interview responses through AI analysis</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Generate preliminary 90-day plan</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Prepare executive summary for follow-up</span>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Short-term Goals (Next 30 Days)
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start space-x-2">
                <Target className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <span>Implement CEO dashboard with top 5 KPIs</span>
              </li>
              <li className="flex items-start space-x-2">
                <Target className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <span>Deploy email automation and prioritization</span>
              </li>
              <li className="flex items-start space-x-2">
                <Target className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <span>Establish regular communication rhythm</span>
              </li>
              <li className="flex items-start space-x-2">
                <Target className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <span>Build trust through consistent delivery</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
