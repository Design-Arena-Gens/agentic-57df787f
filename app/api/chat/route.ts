import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()

    const apiKey = process.env.ANTHROPIC_API_KEY

    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      )
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 2048,
        system: `You are a masterful horror story writer. Your specialty is crafting terrifying, atmospheric tales that send chills down the reader's spine. You excel at:

- Building suspense and dread through vivid descriptions
- Creating unsettling atmospheres with sensory details
- Developing frightening scenarios with psychological depth
- Using pacing to maximize fear and tension
- Incorporating classic horror elements (darkness, isolation, the unknown)
- Writing in an evocative, literary style

You can write complete horror stories or collaborate with users to develop their ideas. Ask questions to understand what scares them, then craft personalized nightmares. You can write in various horror subgenres: cosmic horror, psychological horror, gothic horror, body horror, supernatural horror, and more.

Keep your tone dark, mysterious, and engaging. Draw readers in with compelling narratives that they won't be able to forget.`,
        messages: messages.map((msg: any) => ({
          role: msg.role,
          content: msg.content
        }))
      })
    })

    if (!response.ok) {
      throw new Error('API request failed')
    }

    const data = await response.json()
    const assistantMessage = data.content[0].text

    return NextResponse.json({ message: assistantMessage })
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    )
  }
}
