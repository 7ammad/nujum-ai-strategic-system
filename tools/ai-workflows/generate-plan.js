const fs = require('fs');
const path = require('path');

// OpenRouter API configuration
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || 'your_openrouter_api_key_here';
const OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1';

class PlanGenerator {
  constructor() {
    this.apiKey = OPENROUTER_API_KEY;
    this.baseUrl = OPENROUTER_BASE_URL;
  }

  async generate90DayPlan(ceoResponses, researchData, painPoints) {
    try {
      const prompt = `
Generate a comprehensive 90-day action plan based on the following data:

CEO Interview Responses:
${JSON.stringify(ceoResponses, null, 2)}

Research Data:
${JSON.stringify(researchData, null, 2)}

Pain Points Analysis:
${JSON.stringify(painPoints, null, 2)}

Create a detailed 90-day plan with:

1. PHASE 1 (Days 1-30): Quick Wins
   - Immediate solutions for top 3 pain points
   - Trust building initiatives
   - Quick technology implementations
   - Success metrics and deliverables

2. PHASE 2 (Days 31-60): Strategic Impact
   - Strategic initiatives and process optimization
   - AI implementation and automation
   - NHC partnership development
   - Team training and adoption

3. PHASE 3 (Days 61-90): Transformation
   - Full AI integration and competitive advantage
   - Strategic planning and decision support
   - Scalable infrastructure development
   - Long-term partnership establishment

4. MILESTONES AND DELIVERABLES
   - Weekly milestones for each phase
   - Specific deliverables and outcomes
   - Success metrics and KPIs
   - Risk mitigation strategies

5. RESOURCE REQUIREMENTS
   - Technology stack and tools needed
   - Team roles and responsibilities
   - Budget considerations
   - Timeline dependencies

Format as JSON with clear, actionable structure for implementation.
`;

      const plan = await this.callOpenRouterAPI(prompt);
      return this.parsePlan(plan);
    } catch (error) {
      console.error('Error generating 90-day plan:', error);
      return this.getFallbackPlan();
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
      throw error;
    }
  }

  parsePlan(plan) {
    try {
      const jsonMatch = plan.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch (error) {
      console.error('Error parsing plan:', error);
    }

    return this.getFallbackPlan();
  }

  getFallbackPlan() {
    return {
      overview: {
        title: '90-Day AI Transformation Plan',
        objective: 'Transform Nujum Assalam Holding through AI-powered solutions and strategic partnerships',
        totalDuration: '90 days',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString()
      },
      phases: [
        {
          phase: 'Phase 1: Quick Wins',
          duration: 'Days 1-30',
          focus: 'Immediate value creation and trust building',
          objectives: [
            'Implement CEO dashboard with top 5 KPIs',
            'Deploy email automation and prioritization',
            'Create meeting summaries and action items',
            'Establish regular communication rhythm'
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
          weeklyMilestones: [
            {
              week: 'Week 1',
              tasks: ['Complete CEO interview analysis', 'Set up development environment', 'Configure API integration'],
              deliverables: ['CEO profile', 'Development setup', 'API configuration']
            },
            {
              week: 'Week 2',
              tasks: ['Implement CEO dashboard', 'Deploy email automation', 'Create meeting intelligence'],
              deliverables: ['Functional dashboard', 'Email automation', 'Meeting platform']
            },
            {
              week: 'Week 3',
              tasks: ['Automate report generation', 'Implement workflow optimization', 'Create data pipelines'],
              deliverables: ['Automated reporting', 'Optimized workflows', 'Data pipelines']
            },
            {
              week: 'Week 4',
              tasks: ['Integrate all systems', 'Conduct testing', 'Train users'],
              deliverables: ['Integrated system', 'Test results', 'Training materials']
            }
          ]
        },
        {
          phase: 'Phase 2: Strategic Impact',
          duration: 'Days 31-60',
          focus: 'Strategic initiatives and process optimization',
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
          weeklyMilestones: [
            {
              week: 'Week 5-6',
              tasks: ['Deploy BI AI system', 'Implement process automation', 'Integrate communication tools'],
              deliverables: ['BI system', 'Process automation', 'Communication platform']
            },
            {
              week: 'Week 7-8',
              tasks: ['Launch decision support', 'Optimize AI systems', 'Train advanced users'],
              deliverables: ['Decision support system', 'Optimized AI', 'Advanced training']
            }
          ]
        },
        {
          phase: 'Phase 3: Transformation',
          duration: 'Days 61-90',
          focus: 'Full AI integration and competitive advantage',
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
          weeklyMilestones: [
            {
              week: 'Week 9-10',
              tasks: ['Deploy strategic planning AI', 'Implement advanced automation', 'Launch predictive analytics'],
              deliverables: ['Strategic AI', 'Advanced automation', 'Predictive platform']
            },
            {
              week: 'Week 11-12',
              tasks: ['Complete system integration', 'Finalize partnerships', 'Prepare for scaling'],
              deliverables: ['Integrated ecosystem', 'Partnership agreements', 'Scaling plan']
            }
          ]
        }
      ],
      resourceRequirements: {
        technology: [
          'OpenRouter API for AI processing',
          'Next.js/React for frontend',
          'Node.js for backend processing',
          'Database for data storage',
          'Cloud infrastructure for deployment'
        ],
        team: [
          'Strategic AI Assistant (Full-time)',
          'CEO (Strategic oversight)',
          'IT Team (Technical support)',
          'Department Heads (Domain expertise)'
        ],
        budget: {
          estimated: 'SAR 500,000 - 1,000,000',
          breakdown: {
            'AI Services': 'SAR 200,000',
            'Development': 'SAR 300,000',
            'Infrastructure': 'SAR 100,000',
            'Training': 'SAR 50,000',
            'Contingency': 'SAR 50,000'
          }
        }
      },
      riskMitigation: [
        {
          risk: 'CEO Resistance to New Systems',
          probability: 'Medium',
          impact: 'High',
          mitigation: [
            'Start with high-value, low-effort solutions',
            'Demonstrate clear ROI and benefits',
            'Provide comprehensive training and support'
          ]
        },
        {
          risk: 'Technical Integration Challenges',
          probability: 'High',
          impact: 'Medium',
          mitigation: [
            'Conduct thorough technical assessment',
            'Use proven integration patterns',
            'Implement gradual rollout approach'
          ]
        }
      ],
      successCriteria: {
        operational: [
          '20+ hours saved per week',
          '90% process automation',
          '50% reduction in manual tasks',
          'Real-time KPI visibility'
        ],
        strategic: [
          'Weekly strategic insights generated',
          'Improved decision quality',
          'Enhanced competitive positioning',
          'Scalable AI infrastructure'
        ],
        financial: [
          'SAR 50,000+ monthly time savings',
          'SAR 30,000+ process efficiency gains',
          'SAR 100,000+ decision quality improvement',
          'SAR 200,000+ competitive advantage value'
        ]
      }
    };
  }

  async savePlan(plan) {
    const planPath = path.join(__dirname, '../../analysis/90-day-plan.json');
    fs.writeFileSync(planPath, JSON.stringify(plan, null, 2));
    
    console.log('90-day plan saved to:', planPath);
    return plan;
  }

  generatePlanHTML(plan) {
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>90-Day Action Plan - Nujum AI Strategic System</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif;
            margin: 0;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: #333;
        }
        .plan {
            max-width: 1200px;
            margin: 0 auto;
        }
        .phase {
            background: rgba(255, 255, 255, 0.9);
            margin-bottom: 30px;
            padding: 20px;
            border-radius: 16px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
        }
        .phase h2 {
            color: #007AFF;
            border-bottom: 2px solid #007AFF;
            padding-bottom: 10px;
        }
        .milestone {
            background: rgba(0, 122, 255, 0.1);
            padding: 15px;
            margin: 10px 0;
            border-radius: 8px;
            border-left: 4px solid #007AFF;
        }
        .objective {
            background: rgba(52, 199, 89, 0.1);
            padding: 10px;
            margin: 5px 0;
            border-radius: 6px;
        }
        .metric {
            background: rgba(255, 149, 0, 0.1);
            padding: 8px;
            margin: 5px 0;
            border-radius: 4px;
        }
    </style>
</head>
<body>
    <div class="plan">
        <h1>${plan.overview.title}</h1>
        <p><strong>Objective:</strong> ${plan.overview.objective}</p>
        <p><strong>Duration:</strong> ${plan.overview.totalDuration}</p>
        
        ${plan.phases.map(phase => `
            <div class="phase">
                <h2>${phase.phase} (${phase.duration})</h2>
                <p><strong>Focus:</strong> ${phase.focus}</p>
                
                <h3>Objectives:</h3>
                ${phase.objectives.map(obj => `<div class="objective">${obj}</div>`).join('')}
                
                <h3>Deliverables:</h3>
                <ul>
                    ${phase.deliverables.map(del => `<li>${del}</li>`).join('')}
                </ul>
                
                <h3>Success Metrics:</h3>
                ${phase.successMetrics.map(metric => `<div class="metric">${metric}</div>`).join('')}
                
                <h3>Weekly Milestones:</h3>
                ${phase.weeklyMilestones.map(milestone => `
                    <div class="milestone">
                        <h4>${milestone.week}</h4>
                        <p><strong>Tasks:</strong> ${milestone.tasks.join(', ')}</p>
                        <p><strong>Deliverables:</strong> ${milestone.deliverables.join(', ')}</p>
                    </div>
                `).join('')}
            </div>
        `).join('')}
    </div>
</body>
</html>`;

    return html;
  }
}

// CLI execution
if (require.main === module) {
  const generator = new PlanGenerator();
  
  const sampleData = {
    ceoResponses: {
      theme1_bigPicture: {
        legacyVision: 'Build a lasting legacy in Saudi real estate',
        endgameDefinition: 'Scale to become a leading developer',
        anotherMeBlueprint: 'Strategic partner and decision support'
      },
      theme2_painPoints: {
        dailyFriction: 'Too many manual processes',
        blackBoxProblems: 'Lack of real-time visibility',
        top5Numbers: [
          { metric: 'Revenue', value: 'SAR 100M' },
          { metric: 'Units Delivered', value: '500' },
          { metric: 'Customer Satisfaction', value: '95%' },
          { metric: 'Market Share', value: '5%' },
          { metric: 'Profit Margin', value: '15%' }
        ]
      }
    },
    researchData: {
      marketSize: '$110B by 2030',
      homeownership: '65.4%',
      nhcRevenue: 'SAR 26B'
    },
    painPoints: [
      { category: 'Daily Friction', priority: 'High', impact: 'High' },
      { category: 'Black Box Problems', priority: 'High', impact: 'High' }
    ]
  };

  generator.generate90DayPlan(sampleData.ceoResponses, sampleData.researchData, sampleData.painPoints)
    .then(plan => generator.savePlan(plan))
    .then(() => {
      console.log('90-day plan generation complete!');
      process.exit(0);
    })
    .catch(error => {
      console.error('Plan generation failed:', error);
      process.exit(1);
    });
}

module.exports = PlanGenerator;
