'use client'

import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  Target, 
  AlertTriangle, 
  CheckCircle, 
  DollarSign,
  Users,
  Building,
  MapPin
} from 'lucide-react'

const keyMetrics = [
  {
    title: 'Market Size by 2030',
    value: '$110B',
    change: '+7.89% CAGR',
    icon: DollarSign,
    color: 'blue',
    description: 'Saudi real estate market projected growth'
  },
  {
    title: 'Homeownership Rate',
    value: '65.4%',
    change: 'Exceeded 2025 goal',
    icon: Users,
    color: 'green',
    description: 'Current homeownership rate in Saudi Arabia'
  },
  {
    title: 'Riyadh Price Growth',
    value: '8.6%',
    change: 'Year-over-year',
    icon: TrendingUp,
    color: 'orange',
    description: 'Residential property price growth in Riyadh'
  },
  {
    title: 'NHC Revenue 2024',
    value: 'SAR 26B',
    change: '$6.93B USD',
    icon: Building,
    color: 'purple',
    description: 'National Housing Company revenue'
  }
]

const verificationGaps = [
  {
    category: 'Leadership Structure',
    issue: 'CEO Abdullah Al-Odhaib appointment date unverified',
    impact: 'High',
    priority: 'Critical',
    description: 'May 2017 appointment not found in public records'
  },
  {
    category: 'Subsidiary Operations',
    issue: 'Nitaq Real Estate, Contracting, Trading status unclear',
    impact: 'High',
    priority: 'Critical',
    description: 'Subsidiary structure questions for IPO readiness'
  },
  {
    category: 'Project Portfolio',
    issue: '500+ completed projects and 9,000+ units unverified',
    impact: 'High',
    priority: 'Critical',
    description: 'Track record claims need documentation'
  },
  {
    category: 'NHC Partnership',
    issue: 'Resan project discrepancy with verified Khuzam Valley',
    impact: 'Medium',
    priority: 'High',
    description: 'Partnership details need clarification'
  }
]

const strategicHypotheses = [
  {
    hypothesis: 'NHC Partnership Expansion',
    confidence: 'High',
    evidence: 'SAR 26B revenue, 600k units by 2030 mandate',
    opportunity: 'Access to prime land and government financing'
  },
  {
    hypothesis: 'Al Zulfi FC Strategic Value',
    confidence: 'Medium',
    evidence: 'Sports diversification trend, community engagement',
    opportunity: 'Brand building and mixed-use development'
  },
  {
    hypothesis: 'Competitive Positioning Gap',
    confidence: 'High',
    evidence: 'ROSHN $93B threat, Dar Al Arkan $5.9B market cap',
    opportunity: 'Niche differentiation in secondary cities'
  },
  {
    hypothesis: 'IPO Readiness Challenges',
    confidence: 'High',
    evidence: 'Verification gaps, governance questions',
    opportunity: 'Complete documentation and governance structure'
  }
]

export default function ResearchOverview() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Research Overview
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Comprehensive analysis of Nujum Assalam Holding's market position, 
          competitive landscape, and strategic opportunities in Saudi Arabia's 
          $110B real estate market.
        </p>
      </motion.div>

      {/* Key Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {keyMetrics.map((metric, index) => {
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
                  {metric.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {metric.value}
              </h3>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {metric.title}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {metric.description}
              </p>
            </div>
          )
        })}
      </motion.div>

      {/* Verification Gaps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <AlertTriangle className="w-6 h-6 text-orange-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Critical Verification Gaps
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {verificationGaps.map((gap, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/10"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  {gap.category}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  gap.priority === 'Critical' 
                    ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                }`}>
                  {gap.priority}
                </span>
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                {gap.issue}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {gap.description}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Strategic Hypotheses */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <Target className="w-6 h-6 text-blue-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Strategic Hypotheses to Validate
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {strategicHypotheses.map((hypothesis, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/10"
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  {hypothesis.hypothesis}
                </h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  hypothesis.confidence === 'High' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                }`}>
                  {hypothesis.confidence} Confidence
                </span>
              </div>
              <div className="space-y-2">
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Evidence:
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {hypothesis.evidence}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Opportunity:
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {hypothesis.opportunity}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Key Insights Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <CheckCircle className="w-6 h-6 text-green-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Key Research Insights
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Market Opportunities
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>NHC partnerships offer access to 600,000 units by 2030</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Secondary cities present growth opportunities</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Sports diversification creates brand value</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Technology adoption enables competitive advantage</span>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Competitive Threats
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span>ROSHN's $93B investment targets 30% market share</span>
              </li>
              <li className="flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span>Dar Al Arkan's $5.9B market cap and luxury partnerships</span>
              </li>
              <li className="flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span>PIF-backed entities have unlimited capital advantage</span>
              </li>
              <li className="flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span>Technology and sustainability become table stakes</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
