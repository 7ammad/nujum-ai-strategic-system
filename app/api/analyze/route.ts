import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { notes, context } = await request.json()

    // Validate input
    if (!notes || !context) {
      return NextResponse.json(
        { error: 'Missing required fields: notes and context' },
        { status: 400 }
      )
    }

    // Get API key from environment
    const apiKey = process.env.OPENROUTER_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'OpenRouter API key not configured' },
        { status: 500 }
      )
    }

    // Create the strategic analysis prompt
    const prompt = `You are an elite strategic advisor conducting a live analysis session with the CEO of Nujum Assalam Holding, a Saudi real estate company.

CONTEXT (Pre-research findings):
${context}

LIVE CEO COMMENT:
${notes}

TASK: Analyze the CEO's comment in the context of the pre-research and generate ONE concise, actionable strategic insight.

REQUIREMENTS:
- Be specific and actionable
- Focus on immediate opportunities or critical issues
- Consider Saudi business culture and real estate market dynamics
- Keep response under 100 words
- Use professional, confident tone
- If it's a pain point, suggest a quick win solution
- If it's an opportunity, suggest next steps
- If it's a risk, suggest mitigation strategy

FORMAT: Return only the insight text, no additional formatting or explanations.

INSIGHT:`

    // Call OpenRouter API
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3002',
        'X-Title': 'Nujum AI Strategic System'
      },
      body: JSON.stringify({
        model: 'anthropic/claude-3.5-haiku', // Fast model for real-time analysis
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 200,
        temperature: 0.3, // Lower temperature for more focused responses
        stream: false
      })
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('OpenRouter API error:', response.status, errorText)
      return NextResponse.json(
        { error: 'Failed to analyze with AI' },
        { status: 500 }
      )
    }

    const data = await response.json()
    const insight = data.choices[0]?.message?.content?.trim()

    if (!insight) {
      return NextResponse.json(
        { error: 'No insight generated' },
        { status: 500 }
      )
    }

    // Return the insight
    return NextResponse.json({ 
      insight,
      timestamp: new Date().toISOString(),
      model: 'claude-3.5-haiku'
    })

  } catch (error) {
    console.error('Analysis API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Handle OPTIONS request for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}
