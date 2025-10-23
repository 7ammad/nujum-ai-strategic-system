'use client'

import { motion } from 'framer-motion'
import { 
  Calendar, 
  Target, 
  CheckCircle, 
  Clock,
  TrendingUp,
  Users,
  Zap,
  Brain,
  AlertTriangle,
  Lightbulb
} from 'lucide-react'

const phases = [
  {
    phase: 'Phase 1: Quick Wins',
    duration: 'Days 1-30',
    focus: 'Immediate value creation and trust building',
    color: 'green',
    objectives: [
      'Establish CEO dashboard with top 5 KPIs',
      'Implement email automation and prioritization',
      'Deploy meeting summaries and action items',
      'Create basic report automation'
    ],
    deliverables: [
      'Real-time CEO dashboard',
      'Automated email management system',
      'Meeting intelligence platform',
      'Basic process automation'
    ],
    successMetrics: [
      '5+ hours saved per week',
      'Real-time KPI visibility',
      'Reduced email management time',
      'Automated meeting documentation'
    ],
    risks: [
      'CEO resistance to new systems',
      'Integration challenges with existing tools',
      'Data quality issues',
      'User adoption barriers'
    ]
  },
  {
    phase: 'Phase 2: Strategic Impact',
    duration: 'Days 31-60',
    focus: 'Strategic initiatives and process optimization',
    color: 'blue',
    objectives: [
      'Deploy Business Intelligence AI',
      'Implement process automation suite',
      'Integrate communication platform',
      'Launch decision support system'
    ],
    deliverables: [
      'AI-powered business intelligence',
      'End-to-end process automation',
      'Unified communication platform',
      'Strategic decision support system'
    ],
    successMetrics: [
      'Strategic insights generated weekly',
      'Process efficiency gains of 30%+',
      'Improved decision quality metrics',
      'Enhanced team collaboration'
    ],
    risks: [
      'Complex system integrations',
      'Data security and compliance',
      'Performance optimization needs',
      'Change management challenges'
    ]
  },
  {
    phase: 'Phase 3: Transformation',
    duration: 'Days 61-90',
    focus: 'Full AI integration and competitive advantage',
    color: 'purple',
    objectives: [
      'Deploy Strategic Planning AI',
      'Implement advanced automation suite',
      'Launch predictive analytics platform',
      'Complete system integration'
    ],
    deliverables: [
      'AI-powered strategic planning',
      'Advanced automation suite',
      'Predictive analytics platform',
      'Fully integrated AI ecosystem'
    ],
    successMetrics: [
      'Full AI transformation achieved',
      'Competitive advantage established',
      'Scalable AI infrastructure',
      'Strategic partnership model'
    ],
    risks: [
      'Advanced AI implementation complexity',
      'Scalability challenges',
      'Long-term maintenance requirements',
      'Strategic alignment needs'
    ]
  }
]

const milestones = [
  {
    week: 'Week 1',
    focus: 'Foundation & Setup',
    tasks: [
      'Complete CEO interview analysis',
      'Set up development environment',
      'Configure OpenRouter API integration',
      'Create initial dashboard framework'
    ],
    deliverables: [
      'CEO operating system profile',
      'Development environment ready',
      'API integration configured',
      'Dashboard framework established'
    ]
  },
  {
    week: 'Week 2',
    focus: 'Quick Win Implementation',
    tasks: [
      'Implement CEO dashboard',
      'Deploy email automation',
      'Create meeting intelligence',
      'Test and optimize systems'
    ],
    deliverables: [
      'Functional CEO dashboard',
      'Email automation system',
      'Meeting intelligence platform',
      'System optimization report'
    ]
  },
  {
    week: 'Week 3',
    focus: 'Process Automation',
    tasks: [
      'Automate report generation',
      'Implement workflow optimization',
      'Create data processing pipelines',
      'Establish monitoring systems'
    ],
    deliverables: [
      'Automated reporting system',
      'Optimized workflows',
      'Data processing pipelines',
      'System monitoring dashboard'
    ]
  },
  {
    week: 'Week 4',
    focus: 'Integration & Testing',
    tasks: [
      'Integrate all systems',
      'Conduct comprehensive testing',
      'Train users on new systems',
      'Gather feedback and iterate'
    ],
    deliverables: [
      'Integrated system suite',
      'Comprehensive test results',
      'User training materials',
      'Feedback and iteration plan'
    ]
  }
]

const keyStakeholders = [
  {
    role: 'CEO Abdullah Al-Odhaib',
    responsibilities: [
      'Provide strategic direction and feedback',
      'Participate in system testing and validation',
      'Approve major decisions and changes',
      'Champion AI transformation across organization'
    ],
    engagement: 'Daily check-ins, weekly reviews, monthly strategic sessions'
  },
  {
    role: 'Strategic AI Assistant',
    responsibilities: [
      'Lead AI implementation and optimization',
      'Provide technical expertise and guidance',
      'Manage project timeline and deliverables',
      'Ensure quality and performance standards'
    ],
    engagement: 'Full-time project management, continuous optimization'
  },
  {
    role: 'IT Team',
    responsibilities: [
      'Provide technical infrastructure support',
      'Ensure security and compliance standards',
      'Manage system integrations and maintenance',
      'Support user training and adoption'
    ],
    engagement: 'Weekly technical reviews, ongoing support'
  },
  {
    role: 'Key Department Heads',
    responsibilities: [
      'Provide domain expertise and requirements',
      'Participate in system testing and validation',
      'Support change management and adoption',
      'Contribute to continuous improvement'
    ],
    engagement: 'Bi-weekly progress reviews, monthly feedback sessions'
  }
]

const riskMitigation = [
  {
    risk: 'CEO Resistance to New Systems',
    probability: 'Medium',
    impact: 'High',
    mitigation: [
      'Start with high-value, low-effort solutions',
      'Demonstrate clear ROI and benefits',
      'Provide comprehensive training and support',
      'Ensure user-friendly interfaces and workflows'
    ]
  },
  {
    risk: 'Technical Integration Challenges',
    probability: 'High',
    impact: 'Medium',
    mitigation: [
      'Conduct thorough technical assessment',
      'Use proven integration patterns and tools',
      'Implement gradual rollout approach',
      'Maintain fallback systems and processes'
    ]
  },
  {
    risk: 'Data Quality and Security Issues',
    probability: 'Medium',
    impact: 'High',
    mitigation: [
      'Implement robust data validation and cleaning',
      'Ensure compliance with security standards',
      'Conduct regular security audits and testing',
      'Maintain data backup and recovery systems'
    ]
  },
  {
    risk: 'User Adoption and Change Management',
    probability: 'Medium',
    impact: 'Medium',
    mitigation: [
      'Provide comprehensive training and support',
      'Implement gradual rollout and adoption',
      'Gather feedback and iterate continuously',
      'Celebrate successes and quick wins'
    ]
  }
]

const successCriteria = [
  {
    category: 'Operational Efficiency',
    metrics: [
      '20+ hours saved per week',
      '90% process automation',
      '50% reduction in manual tasks',
      'Real-time KPI visibility'
    ]
  },
  {
    category: 'Strategic Impact',
    metrics: [
      'Weekly strategic insights generated',
      'Improved decision quality',
      'Enhanced competitive positioning',
      'Scalable AI infrastructure'
    ]
  },
  {
    category: 'Financial Performance',
    metrics: [
      'SAR 50,000+ monthly time savings',
      'SAR 30,000+ process efficiency gains',
      'SAR 100,000+ decision quality improvement',
      'SAR 200,000+ competitive advantage value'
    ]
  },
  {
    category: 'User Satisfaction',
    metrics: [
      '90%+ user satisfaction score',
      'High system adoption rates',
      'Positive feedback and testimonials',
      'Successful change management'
    ]
  }
]

export default function NinetyDayPlan() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          90-Day Action Plan
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Comprehensive 90-day implementation plan for AI-powered transformation, 
          designed to deliver immediate value and establish long-term competitive advantage.
        </p>
      </motion.div>

      {/* Implementation Phases */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-6"
      >
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Implementation Phases
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {phases.map((phase, index) => (
            <div
              key={index}
              className={`card p-6 border-l-4 border-${phase.color}-500`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  {phase.phase}
                </h3>
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {phase.duration}
                </span>
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                {phase.focus}
              </p>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Key Objectives:
                  </h4>
                  <ul className="space-y-1">
                    {phase.objectives.map((objective, idx) => (
                      <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                        <Target className="w-3 h-3 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Deliverables:
                  </h4>
                  <ul className="space-y-1">
                    {phase.deliverables.map((deliverable, idx) => (
                      <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                        <CheckCircle className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Success Metrics:
                  </h4>
                  <ul className="space-y-1">
                    {phase.successMetrics.map((metric, idx) => (
                      <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                        <TrendingUp className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{metric}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Key Risks:
                  </h4>
                  <ul className="space-y-1">
                    {phase.risks.map((risk, idx) => (
                      <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                        <AlertTriangle className="w-3 h-3 text-orange-500 mt-0.5 flex-shrink-0" />
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Weekly Milestones */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <Calendar className="w-6 h-6 text-blue-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Weekly Milestones
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {milestones.map((milestone, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/10"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {milestone.week}
                </h3>
                <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                  {milestone.focus}
                </span>
              </div>
              
              <div className="space-y-3">
                <div>
                  <h4 className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Key Tasks:
                  </h4>
                  <ul className="space-y-1">
                    {milestone.tasks.map((task, idx) => (
                      <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                        <Clock className="w-3 h-3 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Deliverables:
                  </h4>
                  <ul className="space-y-1">
                    {milestone.deliverables.map((deliverable, idx) => (
                      <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                        <CheckCircle className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Key Stakeholders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <Users className="w-6 h-6 text-green-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Key Stakeholders
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {keyStakeholders.map((stakeholder, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10"
            >
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                {stakeholder.role}
              </h3>
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Responsibilities:
                  </h4>
                  <ul className="space-y-1">
                    {stakeholder.responsibilities.map((responsibility, idx) => (
                      <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                        <Target className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Engagement:
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {stakeholder.engagement}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Risk Mitigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <AlertTriangle className="w-6 h-6 text-orange-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Risk Mitigation Strategy
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {riskMitigation.map((risk, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/10"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {risk.risk}
                </h3>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    risk.probability === 'High' 
                      ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                  }`}>
                    {risk.probability} Probability
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    risk.impact === 'High' 
                      ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                  }`}>
                    {risk.impact} Impact
                  </span>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Mitigation Strategies:
                </h4>
                <ul className="space-y-1">
                  {risk.mitigation.map((strategy, idx) => (
                    <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                      <CheckCircle className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{strategy}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Success Criteria */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <Lightbulb className="w-6 h-6 text-yellow-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Success Criteria
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {successCriteria.map((category, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/10"
            >
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                {category.category}
              </h3>
              <ul className="space-y-2">
                {category.metrics.map((metric, idx) => (
                  <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                    <TrendingUp className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span>{metric}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
