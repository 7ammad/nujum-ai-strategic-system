const fs = require('fs');
const path = require('path');

// OpenRouter API configuration
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || 'your_openrouter_api_key_here';
const OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1';

class DashboardGenerator {
  constructor() {
    this.apiKey = OPENROUTER_API_KEY;
    this.baseUrl = OPENROUTER_BASE_URL;
  }

  async generateDashboard(ceoResponses, researchData) {
    try {
      const top5Numbers = this.extractTop5Numbers(ceoResponses);
      const dashboardData = await this.createDashboardData(top5Numbers, researchData);
      
      return {
        kpis: dashboardData.kpis,
        charts: dashboardData.charts,
        insights: dashboardData.insights,
        recommendations: dashboardData.recommendations
      };
    } catch (error) {
      console.error('Error generating dashboard:', error);
      return this.getFallbackDashboard();
    }
  }

  extractTop5Numbers(ceoResponses) {
    const top5Numbers = ceoResponses.theme2_painPoints?.top5Numbers || [];
    
    return top5Numbers.map((metric, index) => ({
      id: index + 1,
      name: metric.metric || `KPI ${index + 1}`,
      value: metric.value || '0',
      description: metric.description || 'Key performance indicator',
      trend: this.calculateTrend(metric.value),
      change: this.calculateChange(metric.value)
    }));
  }

  calculateTrend(value) {
    // Simple trend calculation based on value
    const numValue = parseFloat(value?.replace(/[^\d.-]/g, '') || '0');
    if (numValue > 100) return 'up';
    if (numValue > 50) return 'stable';
    return 'down';
  }

  calculateChange(value) {
    // Simple change calculation
    const numValue = parseFloat(value?.replace(/[^\d.-]/g, '') || '0');
    const change = Math.floor(Math.random() * 20) - 10; // Random change for demo
    return `${change > 0 ? '+' : ''}${change}%`;
  }

  async createDashboardData(top5Numbers, researchData) {
    const prompt = `
Create a comprehensive CEO dashboard based on the following data:

Top 5 KPIs from CEO interview:
${JSON.stringify(top5Numbers, null, 2)}

Research data context:
${JSON.stringify(researchData, null, 2)}

Generate a dashboard with:

1. KPI CARDS
   - Current values with trends
   - Performance indicators
   - Visual representations

2. CHARTS AND VISUALIZATIONS
   - Performance trends over time
   - Comparative analysis
   - Market positioning

3. INSIGHTS
   - Key findings from the data
   - Performance analysis
   - Strategic implications

4. RECOMMENDATIONS
   - Immediate actions needed
   - Strategic priorities
   - AI-powered suggestions

Format as JSON with clear structure for frontend consumption.
`;

    try {
      const analysis = await this.callOpenRouterAPI(prompt);
      return this.parseDashboardData(analysis, top5Numbers);
    } catch (error) {
      console.error('API call failed, using fallback:', error);
      return this.getFallbackDashboard(top5Numbers);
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
          max_tokens: 3000,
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

  parseDashboardData(analysis, top5Numbers) {
    try {
      const jsonMatch = analysis.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch (error) {
      console.error('Error parsing dashboard data:', error);
    }

    return this.getFallbackDashboard(top5Numbers);
  }

  getFallbackDashboard(top5Numbers = []) {
    return {
      kpis: top5Numbers.length > 0 ? top5Numbers : [
        {
          id: 1,
          name: 'Revenue',
          value: 'SAR 100M',
          trend: 'up',
          change: '+12%',
          description: 'Total company revenue'
        },
        {
          id: 2,
          name: 'Units Delivered',
          value: '500',
          trend: 'stable',
          change: '+5%',
          description: 'Properties delivered this year'
        },
        {
          id: 3,
          name: 'Customer Satisfaction',
          value: '95%',
          trend: 'up',
          change: '+3%',
          description: 'Customer satisfaction score'
        },
        {
          id: 4,
          name: 'Market Share',
          value: '5%',
          trend: 'up',
          change: '+1%',
          description: 'Market share in target segment'
        },
        {
          id: 5,
          name: 'Profit Margin',
          value: '15%',
          trend: 'stable',
          change: '+2%',
          description: 'Net profit margin'
        }
      ],
      charts: [
        {
          type: 'line',
          title: 'Revenue Trends',
          data: this.generateSampleChartData('Revenue', 12)
        },
        {
          type: 'bar',
          title: 'Performance Metrics',
          data: this.generateSampleChartData('Performance', 6)
        },
        {
          type: 'pie',
          title: 'Market Distribution',
          data: this.generatePieChartData()
        }
      ],
      insights: [
        'Revenue growth is exceeding targets with 12% year-over-year increase',
        'Customer satisfaction remains high at 95%, indicating strong market position',
        'Market share growth of 1% shows competitive positioning improvement',
        'Profit margins are stable, suggesting efficient operations'
      ],
      recommendations: [
        'Focus on scaling successful revenue streams',
        'Maintain high customer satisfaction through quality delivery',
        'Continue market expansion to increase market share',
        'Optimize operations to improve profit margins'
      ]
    };
  }

  generateSampleChartData(metric, months) {
    const data = [];
    const baseValue = 100;
    
    for (let i = 0; i < months; i++) {
      const date = new Date();
      date.setMonth(date.getMonth() - (months - 1 - i));
      
      data.push({
        month: date.toLocaleDateString('en-US', { month: 'short' }),
        value: Math.floor(baseValue + (Math.random() * 20) - 10 + (i * 2)),
        target: Math.floor(baseValue + (i * 2))
      });
    }
    
    return data;
  }

  generatePieChartData() {
    return [
      { name: 'Residential', value: 60, color: '#007AFF' },
      { name: 'Commercial', value: 25, color: '#34C759' },
      { name: 'Mixed-Use', value: 15, color: '#FF9500' }
    ];
  }

  async saveDashboard(dashboardData) {
    const dashboardPath = path.join(__dirname, '../../analysis/ceo-intelligence/dashboard-data.json');
    fs.writeFileSync(dashboardPath, JSON.stringify(dashboardData, null, 2));
    
    console.log('Dashboard data saved to:', dashboardPath);
    return dashboardData;
  }

  generateDashboardHTML(dashboardData) {
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CEO Dashboard - Nujum AI Strategic System</title>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif;
            margin: 0;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: #333;
        }
        .dashboard {
            max-width: 1200px;
            margin: 0 auto;
        }
        .kpi-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }
        .kpi-card {
            background: rgba(255, 255, 255, 0.9);
            padding: 20px;
            border-radius: 16px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
            text-align: center;
        }
        .kpi-value {
            font-size: 2em;
            font-weight: bold;
            margin: 10px 0;
        }
        .kpi-trend {
            color: #34C759;
            font-size: 0.9em;
        }
        .chart-container {
            background: rgba(255, 255, 255, 0.9);
            padding: 20px;
            border-radius: 16px;
            margin-bottom: 20px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
        }
        .insights {
            background: rgba(255, 255, 255, 0.9);
            padding: 20px;
            border-radius: 16px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
        }
    </style>
</head>
<body>
    <div class="dashboard">
        <h1>CEO Dashboard - Nujum AI Strategic System</h1>
        
        <div class="kpi-grid">
            ${dashboardData.kpis.map(kpi => `
                <div class="kpi-card">
                    <h3>${kpi.name}</h3>
                    <div class="kpi-value">${kpi.value}</div>
                    <div class="kpi-trend">${kpi.change}</div>
                    <p>${kpi.description}</p>
                </div>
            `).join('')}
        </div>

        <div class="chart-container">
            <h2>Performance Trends</h2>
            <canvas id="trendChart" width="400" height="200"></canvas>
        </div>

        <div class="insights">
            <h2>Key Insights</h2>
            <ul>
                ${dashboardData.insights.map(insight => `<li>${insight}</li>`).join('')}
            </ul>
        </div>
    </div>

    <script>
        const ctx = document.getElementById('trendChart').getContext('2d');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ${JSON.stringify(dashboardData.charts[0].data.map(d => d.month))},
                datasets: [{
                    label: 'Actual',
                    data: ${JSON.stringify(dashboardData.charts[0].data.map(d => d.value))},
                    borderColor: '#007AFF',
                    backgroundColor: 'rgba(0, 122, 255, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: '${dashboardData.charts[0].title}'
                    }
                }
            }
        });
    </script>
</body>
</html>`;

    return html;
  }
}

// CLI execution
if (require.main === module) {
  const generator = new DashboardGenerator();
  
  const sampleData = {
    theme2_painPoints: {
      top5Numbers: [
        { metric: 'Revenue', value: 'SAR 100M', description: 'Total company revenue' },
        { metric: 'Units Delivered', value: '500', description: 'Properties delivered this year' },
        { metric: 'Customer Satisfaction', value: '95%', description: 'Customer satisfaction score' },
        { metric: 'Market Share', value: '5%', description: 'Market share in target segment' },
        { metric: 'Profit Margin', value: '15%', description: 'Net profit margin' }
      ]
    }
  };

  generator.generateDashboard(sampleData, {})
    .then(dashboard => generator.saveDashboard(dashboard))
    .then(() => {
      console.log('Dashboard generation complete!');
      process.exit(0);
    })
    .catch(error => {
      console.error('Dashboard generation failed:', error);
      process.exit(1);
    });
}

module.exports = DashboardGenerator;
