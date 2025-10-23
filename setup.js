#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Nujum AI Strategic System...\n');

// Create .env.local file
const envContent = `# OpenRouter API Configuration
OPENROUTER_API_KEY=your_openrouter_api_key_here
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1

# Application Configuration
NEXT_PUBLIC_APP_NAME="Nujum AI Strategic System"
NEXT_PUBLIC_APP_VERSION="1.0.0"
`;

if (!fs.existsSync('.env.local')) {
  fs.writeFileSync('.env.local', envContent);
  console.log('✅ Created .env.local file');
} else {
  console.log('⚠️  .env.local already exists');
}

// Create analysis directory if it doesn't exist
const analysisDir = path.join(__dirname, 'analysis');
if (!fs.existsSync(analysisDir)) {
  fs.mkdirSync(analysisDir, { recursive: true });
  console.log('✅ Created analysis directory');
}

// Create sample analysis files
const sampleAnalysis = {
  executiveSummary: "Based on comprehensive research, Nujum Assalam Holding faces significant opportunities in Saudi Arabia's $110B real estate market by 2030. Key findings include verification gaps in leadership structure and project portfolio, competitive threats from ROSHN ($93B investment) and Dar Al Arkan ($5.9B market cap), and major opportunities through NHC partnerships (600k units by 2030) and Al Zulfi FC integration.",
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

fs.writeFileSync(
  path.join(analysisDir, 'research-analysis.json'),
  JSON.stringify(sampleAnalysis, null, 2)
);
console.log('✅ Created sample research analysis');

// Create sample CEO questions
const ceoQuestions = {
  verification: sampleAnalysis.verificationPriorities,
  competitive: sampleAnalysis.competitivePositioning,
  opportunities: sampleAnalysis.strategicOpportunities,
  general: sampleAnalysis.ceoInterviewQuestions
};

fs.writeFileSync(
  path.join(analysisDir, 'ceo-questions.json'),
  JSON.stringify(ceoQuestions, null, 2)
);
console.log('✅ Created CEO interview questions');

console.log('\n🎉 Setup complete!');
console.log('\n📋 Next steps:');
console.log('1. Add your OpenRouter API key to .env.local');
console.log('2. Run: npm install');
console.log('3. Run: npm run dev');
console.log('4. Open: http://localhost:3000');
console.log('5. For mobile: http://localhost:3000/mobile');
console.log('\n📱 Mobile-optimized for your Al Zulfi trip!');
console.log('📄 Printable interview guide: analysis/ceo-intelligence/printable-interview-guide.md');
