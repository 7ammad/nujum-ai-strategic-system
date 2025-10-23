'use client'

import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  AlertTriangle, 
  Shield, 
  Target,
  DollarSign,
  Users,
  Building,
  Zap
} from 'lucide-react'

const competitors = [
  {
    name: 'ROSHN',
    type: 'PIF-Backed Giga-Project',
    marketCap: '$93.3B',
    investment: 'SAR 350B',
    units: '400,000 by 2030',
    threat: 'Existential',
    color: 'red',
    advantages: [
      'PIF backing with unlimited capital',
      '20% below market pricing',
      '30% of all new housing supply',
      'Privileged land access and approvals'
    ],
    weaknesses: [
      'No immediate profitability pressure',
      'Government mandate vs. market forces',
      'Standardized approach limits innovation'
    ]
  },
  {
    name: 'Dar Al Arkan',
    type: 'Market Leader',
    marketCap: '$5.9B',
    investment: 'SAR 36.9B assets',
    units: '15,000+ delivered',
    threat: 'High',
    color: 'orange',
    advantages: [
      'Exclusive luxury brand partnerships',
      '3D concrete printing technology',
      'Strong financial performance',
      'International expansion capability'
    ],
    weaknesses: [
      'Bulk land sales dependency (82.5% revenue)',
      'High debt burden (SAR 11.4B)',
      'Limited NHC partnerships',
      'Premium focus excludes mass market'
    ]
  },
  {
    name: 'Al Akaria',
    type: 'Diversified Player',
    marketCap: '$2.03B',
    investment: 'PIF 64.57% ownership',
    units: 'Mixed portfolio',
    threat: 'Medium',
    color: 'yellow',
    advantages: [
      'Six integrated business segments',
      'Recurring revenue from rentals',
      'Strategic partnerships with ROSHN',
      'Portfolio rationalization strategy'
    ],
    weaknesses: [
      'Limited scale compared to leaders',
      'Dependency on government contracts',
      'Competition for prime land',
      'Technology adoption challenges'
    ]
  }
]

const marketDynamics = [
  {
    metric: 'Market Size 2030',
    value: '$110B',
    growth: '+7.89% CAGR',
    icon: DollarSign,
    color: 'blue'
  },
  {
    metric: 'Homeownership Rate',
    value: '65.4%',
    growth: 'Exceeded 2025 goal',
    icon: Users,
    color: 'green'
  },
  {
    metric: 'Riyadh Price Growth',
    value: '8.6%',
    growth: 'Year-over-year',
    icon: TrendingUp,
    color: 'orange'
  },
  {
    metric: 'Office Occupancy',
    value: '100%',
    growth: 'Grade A in Riyadh',
    icon: Building,
    color: 'purple'
  }
]

const strategicRecommendations = [
  {
    category: 'Avoid Direct Competition',
    title: 'Niche Differentiation Strategy',
    description: 'Focus on secondary cities and specialized segments where ROSHN has limited presence',
    priority: 'High',
    actions: [
      'Target Qassim, Northern/Southern regions',
      'Develop upper-middle income products',
      'Create unique concepts ROSHN cannot replicate'
    ]
  },
  {
    category: 'Partnership Strategy',
    title: 'NHC Partnership Expansion',
    description: 'Leverage government partnerships for scalable growth and prime land access',
    priority: 'Critical',
    actions: [
      'Position for Al-Fursan Phase 2+ opportunities',
      'Develop Mostadam certification for competitive advantage',
      'Build scale credentials for larger projects'
    ]
  },
  {
    category: 'Technology Leadership',
    title: 'PropTech Integration',
    description: 'Implement smart home systems and digital platforms as competitive differentiators',
    priority: 'High',
    actions: [
      'Deploy smart home systems as standard',
      'Create digital customer portal',
      'Implement BIM and construction technology'
    ]
  },
  {
    category: 'Sports Integration',
    title: 'Al Zulfi FC Strategic Value',
    description: 'Leverage sports club for community engagement and brand building',
    priority: 'Medium',
    actions: [
      'Develop training facilities and youth academy',
      'Create mixed-use development around club',
      'Use club brand for community engagement'
    ]
  }
]

export default function CompetitiveLandscape() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Competitive Landscape
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Analysis of key competitors, market dynamics, and strategic positioning 
          opportunities in Saudi Arabia's transformed real estate market.
        </p>
      </motion.div>

      {/* Market Dynamics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {marketDynamics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <div
              key={index}
              className="card p-6 hover:scale-105 transition-transform duration-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl bg-${metric.color}-100 dark:bg-${metric.color}-900/20`}>
                  <Icon className={`w-6 h-6 text-${metric.color}-600 dark:text-${metric.color}-400`} />
                </div>
                <span className={`text-sm font-medium text-${metric.color}-600 dark:text-${metric.color}-400`}>
                  {metric.growth}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {metric.value}
              </h3>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {metric.metric}
              </p>
            </div>
          )
        })}
      </motion.div>

      {/* Competitors Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-6"
      >
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center">
          Key Competitors Analysis
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {competitors.map((competitor, index) => (
            <div
              key={index}
              className={`card p-6 border-l-4 border-${competitor.color}-500`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {competitor.name}
                </h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  competitor.threat === 'Existential' 
                    ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                    : competitor.threat === 'High'
                    ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                }`}>
                  {competitor.threat} Threat
                </span>
              </div>
              
              <div className="space-y-3 mb-6">
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {competitor.type}
                  </p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {competitor.marketCap} Market Cap
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Investment
                  </p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {competitor.investment}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Units
                  </p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {competitor.units}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-green-600 dark:text-green-400 mb-2">
                    Key Advantages
                  </h4>
                  <ul className="space-y-1">
                    {competitor.advantages.map((advantage, idx) => (
                      <li key={idx} className="text-xs text-gray-600 dark:text-gray-300 flex items-start space-x-2">
                        <Shield className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{advantage}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-orange-600 dark:text-orange-400 mb-2">
                    Key Weaknesses
                  </h4>
                  <ul className="space-y-1">
                    {competitor.weaknesses.map((weakness, idx) => (
                      <li key={idx} className="text-xs text-gray-600 dark:text-gray-300 flex items-start space-x-2">
                        <AlertTriangle className="w-3 h-3 text-orange-500 mt-0.5 flex-shrink-0" />
                        <span>{weakness}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Strategic Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <Target className="w-6 h-6 text-blue-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Strategic Recommendations
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {strategicRecommendations.map((recommendation, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/10"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {recommendation.category}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  recommendation.priority === 'Critical' 
                    ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                    : recommendation.priority === 'High'
                    ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                }`}>
                  {recommendation.priority} Priority
                </span>
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                {recommendation.title}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                {recommendation.description}
              </p>
              <div>
                <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Key Actions:
                </h5>
                <ul className="space-y-1">
                  {recommendation.actions.map((action, idx) => (
                    <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-start space-x-2">
                      <Zap className="w-3 h-3 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Competitive Positioning Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <AlertTriangle className="w-6 h-6 text-orange-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Competitive Positioning Summary
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Avoid Direct Competition
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span>ROSHN's $93B investment creates existential threat</span>
              </li>
              <li className="flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span>Dar Al Arkan's luxury partnerships are unreplicable</span>
              </li>
              <li className="flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span>PIF-backed entities have unlimited capital advantage</span>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Strategic Opportunities
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start space-x-2">
                <Target className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>NHC partnerships offer 600,000 units by 2030</span>
              </li>
              <li className="flex items-start space-x-2">
                <Target className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Secondary cities present growth opportunities</span>
              </li>
              <li className="flex items-start space-x-2">
                <Target className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Sports diversification creates brand value</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
