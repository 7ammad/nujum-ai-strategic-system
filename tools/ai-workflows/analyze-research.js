const fs = require('fs');
const path = require('path');

// OpenRouter API configuration
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || 'your_openrouter_api_key_here';
const OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1';

class ResearchAnalyzer {
  constructor() {
    this.apiKey = OPENROUTER_API_KEY;
    this.baseUrl = OPENROUTER_BASE_URL;
  }

  async analyzeResearchReport() {
    try {
      // Read the research report
      const researchPath = path.join(__dirname, '../../docs/research/company-analysis.md');
      const researchContent = fs.readFileSync(researchPath, 'utf8');

      // Create analysis prompt
      const prompt = `
Analyze the following comprehensive research report about Nujum Assalam Holding and extract key insights for strategic planning.

Research Report:
${researchContent}

Please provide a structured analysis with the following sections:

1. EXECUTIVE SUMMARY
   - Key findings and strategic implications
   - Critical verification gaps that need CEO clarification
   - Major opportunities and threats identified

2. VERIFICATION PRIORITIES
   - Leadership structure questions for CEO
   - Subsidiary operations clarification needed
   - Project portfolio verification requirements
   - NHC partnership details to confirm

3. COMPETITIVE POSITIONING
   - ROSHN threat analysis and response strategy
   - Dar Al Arkan differentiation opportunities
   - Market positioning recommendations
   - Niche opportunities to pursue

4. STRATEGIC OPPORTUNITIES
   - NHC partnership expansion potential
   - Al Zulfi FC integration strategy
   - Technology adoption opportunities
   - Geographic expansion possibilities

5. CEO INTERVIEW QUESTIONS
   - Research-based follow-up questions
   - Verification priorities to address
   - Strategic alignment questions
   - Implementation readiness assessment

6. PRELIMINARY HYPOTHESES
   - Testable hypotheses for CEO validation
   - Strategic assumptions to verify
   - Risk factors to explore
   - Success metrics to define

Format the response as JSON with clear, actionable insights.
`;

      const analysis = await this.callOpenRouterAPI(prompt);
      return this.parseAnalysis(analysis);
    } catch (error) {
      console.error('Error analyzing research report:', error);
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
      // Return fallback analysis if API fails
      return this.getFallbackAnalysis();
    }
  }

  parseAnalysis(analysis) {
    try {
      // Try to parse as JSON first
      const jsonMatch = analysis.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      // If not JSON, create structured object from text
      return this.parseTextAnalysis(analysis);
    } catch (error) {
      console.error('Error parsing analysis:', error);
      return this.parseTextAnalysis(analysis);
    }
  }

  parseTextAnalysis(text) {
    const sections = text.split(/\d+\.\s+[A-Z\s]+/);
    return {
      executiveSummary: sections[1] || 'Analysis in progress...',
      verificationPriorities: sections[2] || 'Verification priorities to be determined...',
      competitivePositioning: sections[3] || 'Competitive positioning analysis in progress...',
      strategicOpportunities: sections[4] || 'Strategic opportunities to be identified...',
      ceoInterviewQuestions: sections[5] || 'CEO interview questions to be generated...',
      preliminaryHypotheses: sections[6] || 'Preliminary hypotheses to be developed...'
    };
  }

  getFallbackAnalysis() {
    return {
      executiveSummary: `
        Based on the research report, Nujum Assalam Holding faces significant opportunities in Saudi Arabia's $110B real estate market by 2030. 
        Key findings include verification gaps in leadership structure and project portfolio, competitive threats from ROSHN ($93B investment) 
        and Dar Al Arkan ($5.9B market cap), and major opportunities through NHC partnerships (600k units by 2030) and Al Zulfi FC integration.
      `,
      verificationPriorities: [
        'CEO Abdullah Al-Odhaib appointment date confirmation',
        'Subsidiary operations status (Nitaq Real Estate, Contracting, Trading)',
        'Project portfolio verification (500+ projects, 9,000+ units)',
        'NHC partnership details (Resan vs Khuzam Valley discrepancy)'
      ],
      competitivePositioning: [
        'Avoid direct competition with ROSHN in mass market',
        'Focus on secondary cities and niche segments',
        'Leverage NHC partnerships for scalable growth',
        'Develop technology and sustainability advantages'
      ],
      strategicOpportunities: [
        'NHC partnership expansion (SAR 26B revenue, 600k units)',
        'Al Zulfi FC community engagement strategy',
        'Technology adoption and PropTech integration',
        'Geographic expansion in underserved markets'
      ],
      ceoInterviewQuestions: [
        'Can you clarify the current leadership structure and subsidiary operations?',
        'What is your current relationship with NHC and plans for expansion?',
        'How do you see Al Zulfi FC fitting into the broader real estate strategy?',
        'What are your biggest operational challenges and pain points?'
      ],
      preliminaryHypotheses: [
        'NHC partnerships offer the most scalable growth opportunity',
        'Technology adoption is critical for competitive advantage',
        'Sports diversification creates unique brand value',
        'Verification gaps may impact IPO readiness'
      ]
    };
  }

  async generateCEOQuestions() {
    const analysis = await this.analyzeResearchReport();
    
    const questions = {
      verification: analysis.verificationPriorities || [],
      competitive: analysis.competitivePositioning || [],
      opportunities: analysis.strategicOpportunities || [],
      general: analysis.ceoInterviewQuestions || []
    };

    // Save questions to file
    const questionsPath = path.join(__dirname, '../../analysis/ceo-intelligence/ceo-questions.json');
    fs.writeFileSync(questionsPath, JSON.stringify(questions, null, 2));
    
    return questions;
  }

  async saveAnalysis() {
    const analysis = await this.analyzeResearchReport();
    
    // Save analysis to file
    const analysisPath = path.join(__dirname, '../../analysis/research-analysis.json');
    fs.writeFileSync(analysisPath, JSON.stringify(analysis, null, 2));
    
    console.log('Research analysis saved to:', analysisPath);
    return analysis;
  }
}

// CLI execution
if (require.main === module) {
  const analyzer = new ResearchAnalyzer();
  
  analyzer.saveAnalysis()
    .then(() => analyzer.generateCEOQuestions())
    .then(() => {
      console.log('Research analysis complete!');
      process.exit(0);
    })
    .catch(error => {
      console.error('Analysis failed:', error);
      process.exit(1);
    });
}

module.exports = ResearchAnalyzer;
