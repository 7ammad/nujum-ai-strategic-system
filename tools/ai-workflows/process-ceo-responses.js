const fs = require('fs');
const path = require('path');

// OpenRouter API configuration
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || 'your_openrouter_api_key_here';
const OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1';

class CEOResponseProcessor {
  constructor() {
    this.apiKey = OPENROUTER_API_KEY;
    this.baseUrl = OPENROUTER_BASE_URL;
  }

  async processInterviewResponses(interviewData) {
    try {
      const prompt = `
Analyze the following CEO interview responses and extract key insights for strategic planning.

Interview Data:
${JSON.stringify(interviewData, null, 2)}

Please provide a comprehensive analysis with the following sections:

1. CEO OPERATING SYSTEM PROFILE
   - Leadership style and decision-making patterns
   - Communication preferences and working style
   - Risk tolerance and management approach
   - Values and motivations

2. PAIN POINTS ANALYSIS
   - Daily friction points identified
   - Black box problems and visibility issues
   - Communication bottlenecks
   - Technology gaps and limitations
   - Priority ranking based on impact and urgency

3. STRATEGIC INSIGHTS
   - Vision and legacy goals
   - Growth and scaling preferences
   - Competitive positioning strategy
   - Technology and AI adoption readiness

4. QUICK WIN OPPORTUNITIES
   - Immediate solutions for top pain points
   - High-impact, low-effort improvements
   - Technology solutions that can be deployed quickly
   - Process optimizations

5. 90-DAY PLAN RECOMMENDATIONS
   - Phase 1 (Days 1-30): Quick wins and trust building
   - Phase 2 (Days 31-60): Strategic initiatives
   - Phase 3 (Days 61-90): Transformation projects
   - Success metrics and milestones

6. AI SOLUTION MAPPING
   - Match AI capabilities to specific pain points
   - Prioritize solutions by impact and feasibility
   - Technology requirements and implementation timeline
   - Expected ROI and value creation

Format the response as JSON with clear, actionable insights.
`;

      const analysis = await this.callOpenRouterAPI(prompt);
      return this.parseAnalysis(analysis);
    } catch (error) {
      console.error('Error processing CEO responses:', error);
      throw error;
    }
  }

  async callOpenRouterAPI(prompt) {
    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'Nujum AI Strategic System'
        },
        body: JSON.stringify({
          model: 'anthropic/claude-3.5-sonnet',
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: 4000,
          temperature: 0.3
        })
      });

      if (!response.ok) {
        throw new Error(`OpenRouter API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('OpenRouter API call failed:', error);
      return this.getFallbackAnalysis();
    }
  }

  parseAnalysis(analysis) {
    try {
      const jsonMatch = analysis.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return this.parseTextAnalysis(analysis);
    } catch (error) {
      console.error('Error parsing analysis:', error);
      return this.parseTextAnalysis(analysis);
    }
  }

  parseTextAnalysis(text) {
    return {
      ceoProfile: {
        leadershipStyle: 'To be determined from interview',
        communicationPreferences: 'To be determined from interview',
        decisionMakingPattern: 'To be determined from interview',
        riskProfile: 'To be determined from interview'
      },
      painPoints: [],
      strategicInsights: [],
      quickWins: [],
      planRecommendations: [],
      aiSolutions: []
    };
  }

  getFallbackAnalysis() {
    return {
      ceoProfile: {
        leadershipStyle: 'Analysis in progress...',
        communicationPreferences: 'To be determined from interview',
        decisionMakingPattern: 'To be determined from interview',
        riskProfile: 'To be determined from interview',
        workingHours: 'To be determined from interview',
        informationStyle: 'To be determined from interview'
      },
      painPoints: [
        {
          category: 'Daily Friction',
          description: 'To be captured during interview',
          priority: 'High',
          impact: 'To be determined'
        },
        {
          category: 'Black Box Problems',
          description: 'To be captured during interview',
          priority: 'High',
          impact: 'To be determined'
        }
      ],
      strategicInsights: [
        'Vision and legacy goals to be determined',
        'Growth preferences to be identified',
        'Competitive strategy to be clarified'
      ],
      quickWins: [
        'CEO Dashboard implementation',
        'Email automation and prioritization',
        'Meeting summaries and action items'
      ],
      planRecommendations: {
        phase1: 'Quick wins and trust building',
        phase2: 'Strategic initiatives',
        phase3: 'Transformation projects'
      },
      aiSolutions: [
        'Executive Assistant AI',
        'Business Intelligence Dashboard',
        'Process Automation Suite'
      ]
    };
  }

  prioritizePainPoints(painPoints) {
    return painPoints.sort((a, b) => {
      const priorityWeight = { 'Critical': 4, 'High': 3, 'Medium': 2, 'Low': 1 };
      const impactWeight = { 'High': 3, 'Medium': 2, 'Low': 1 };
      
      const aScore = (priorityWeight[a.priority] || 0) + (impactWeight[a.impact] || 0);
      const bScore = (priorityWeight[b.priority] || 0) + (impactWeight[b.impact] || 0);
      
      return bScore - aScore;
    });
  }

  mapAISolutions(painPoints) {
    const solutionMap = {
      'Daily Friction': ['Email Automation', 'Task Management AI', 'Process Optimization'],
      'Black Box Problems': ['Real-time Dashboard', 'Business Intelligence', 'Predictive Analytics'],
      'Communication Bottlenecks': ['Unified Communication Platform', 'Meeting Intelligence', 'Status Updates'],
      'Technology Gaps': ['System Integration', 'API Development', 'Data Processing'],
      'Strategic Planning': ['Strategic Planning AI', 'Decision Support System', 'Scenario Analysis']
    };

    return painPoints.map(painPoint => ({
      ...painPoint,
      aiSolutions: solutionMap[painPoint.category] || ['General AI Assistance']
    }));
  }

  async generateDashboardData(ceoResponses) {
    const top5Numbers = ceoResponses.theme2_painPoints?.top5Numbers || [];
    
    return {
      kpis: top5Numbers.map((metric, index) => ({
        id: index + 1,
        name: metric.metric || `KPI ${index + 1}`,
        value: metric.value || '0',
        change: '+0%',
        trend: 'stable'
      })),
      charts: [
        {
          type: 'line',
          title: 'Performance Trends',
          data: this.generateSampleChartData()
        },
        {
          type: 'bar',
          title: 'Key Metrics',
          data: this.generateSampleChartData()
        }
      ]
    };
  }

  generateSampleChartData() {
    return Array.from({ length: 12 }, (_, i) => ({
      month: new Date(2024, i).toLocaleDateString('en-US', { month: 'short' }),
      value: Math.floor(Math.random() * 100) + 50
    }));
  }

  async saveAnalysis(analysis) {
    const analysisPath = path.join(__dirname, '../../analysis/ceo-intelligence/ceo-analysis.json');
    fs.writeFileSync(analysisPath, JSON.stringify(analysis, null, 2));
    
    console.log('CEO analysis saved to:', analysisPath);
    return analysis;
  }

  async updateInterviewResponses(theme, question, response) {
    const responsesPath = path.join(__dirname, '../../analysis/ceo-intelligence/interview-responses.json');
    
    let responses = {};
    if (fs.existsSync(responsesPath)) {
      responses = JSON.parse(fs.readFileSync(responsesPath, 'utf8'));
    }

    if (!responses[theme]) {
      responses[theme] = {};
    }

    responses[theme][question] = {
      question,
      response,
      timestamp: new Date().toISOString()
    };

    fs.writeFileSync(responsesPath, JSON.stringify(responses, null, 2));
    return responses;
  }
}

// CLI execution
if (require.main === module) {
  const processor = new CEOResponseProcessor();
  
  // Load sample interview data
  const sampleData = {
    theme1_bigPicture: {
      legacyVision: 'Sample response',
      endgameDefinition: 'Sample response',
      anotherMeBlueprint: 'Sample response'
    },
    theme2_painPoints: {
      dailyFriction: 'Sample response',
      blackBoxProblems: 'Sample response',
      top5Numbers: [
        { metric: 'Revenue', value: 'SAR 100M' },
        { metric: 'Units Delivered', value: '500' },
        { metric: 'Customer Satisfaction', value: '95%' },
        { metric: 'Market Share', value: '5%' },
        { metric: 'Profit Margin', value: '15%' }
      ]
    }
  };

  processor.processInterviewResponses(sampleData)
    .then(analysis => processor.saveAnalysis(analysis))
    .then(() => {
      console.log('CEO response processing complete!');
      process.exit(0);
    })
    .catch(error => {
      console.error('Processing failed:', error);
      process.exit(1);
    });
}

module.exports = CEOResponseProcessor;
