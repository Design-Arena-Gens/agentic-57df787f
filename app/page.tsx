'use client'

import { useState, useRef, useEffect } from 'react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Welcome to the Horror Story AI. I am here to craft terrifying tales that will haunt your dreams. Tell me what kind of horror you seek... a haunted house? A cursed object? An ancient evil awakening? Or perhaps something more... personal?'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMessage: Message = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage]
        }),
      })

      const data = await response.json()

      if (data.error) {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: 'A dark force prevents me from continuing... Please ensure the ancient powers (API key) are properly configured.'
        }])
      } else {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: data.message
        }])
      }
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'The connection to the dark realm has been severed... Try again.'
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-between bg-horror-dark">
      <div className="w-full max-w-4xl mx-auto flex flex-col h-screen">
        {/* Header */}
        <div className="bg-horror-gray border-b-2 border-horror-blood p-6 shadow-lg">
          <h1 className="text-3xl font-bold text-horror-blood text-center tracking-wider">
            🕯️ HORROR STORY AI 🕯️
          </h1>
          <p className="text-gray-400 text-center mt-2 text-sm">
            Dare to explore the darkest corners of imagination...
          </p>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-4 ${
                  message.role === 'user'
                    ? 'bg-horror-blood bg-opacity-20 border border-horror-blood'
                    : 'bg-horror-gray border border-gray-700'
                }`}
              >
                <div className="flex items-start gap-2">
                  <span className="text-xl">
                    {message.role === 'user' ? '👤' : '🎭'}
                  </span>
                  <p className="text-gray-200 whitespace-pre-wrap leading-relaxed">
                    {message.content}
                  </p>
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-horror-gray border border-gray-700 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🎭</span>
                  <div className="flex gap-1">
                    <span className="animate-bounce text-horror-blood">.</span>
                    <span className="animate-bounce text-horror-blood delay-100">.</span>
                    <span className="animate-bounce text-horror-blood delay-200">.</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="bg-horror-gray border-t-2 border-horror-blood p-4">
          <form onSubmit={sendMessage} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Whisper your darkest desires..."
              className="flex-1 bg-horror-dark border border-gray-700 rounded-lg px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-horror-blood focus:ring-1 focus:ring-horror-blood"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-horror-blood hover:bg-red-800 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
            >
              {loading ? '...' : 'Send'}
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}
