'use client'

import { useEffect, useState, useRef } from 'react'
import { socket } from '@/lib/socket'

export default function VisitorChat() {
  const [conversationId, setConversationId] = useState(null)
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const messagesEndRef = useRef(null)

  // Scroll to bottom whenever messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }
  useEffect(scrollToBottom, [messages])

  // Initialize conversationId
  useEffect(() => {
    let savedId = localStorage.getItem('conversationId')
    if (!savedId) {
      savedId = 'visitor_' + Math.random().toString(36).substring(2, 10)
      localStorage.setItem('conversationId', savedId)
    }
    setConversationId(savedId)
  }, [])

  // Socket connection
  useEffect(() => {
    if (!conversationId) return

    socket.emit('join-visitor', conversationId)

    socket.on('conversation-history', (conversation) => {
      setMessages(conversation.messages || [])
    })

    socket.on('admin-message', (msg) => {
      setMessages((prev) => [...prev, msg])
    })

    return () => {
      socket.off('conversation-history')
      socket.off('admin-message')
    }
  }, [conversationId])

  const sendMessage = () => {
    if (!text || !conversationId) return

    const message = {
      sender: 'visitor',
      text,
      time: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, message])
    socket.emit('visitor-message', { conversationId, text })
    setText('')
  }

  return (
    // ✅ FIXED SIZE APPLIED HERE
    <div className="fixed bottom-4 right-4 w-80 h-96 bg-white border rounded shadow-lg flex flex-col">
      <div className="p-2 border-b font-bold">
        Chat with us
      </div>

      {/* ✅ SCROLLABLE CHAT AREA */}
      <div className="flex-1 p-2 overflow-y-auto flex flex-col space-y-2">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-2 rounded max-w-xs ${
              m.sender === 'visitor'
                ? 'bg-green-100 self-end'
                : 'bg-gray-200 self-start'
            }`}
          >
            <b>{m.sender}:</b> {m.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="flex border-t">
        <input
          className="flex-1 px-2 py-1 focus:outline-none"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Type your message..."
        />
        <button
          onClick={sendMessage}
          className="px-4 bg-blue-500 text-white hover:bg-blue-600"
        >
          Send
        </button>
      </div>
    </div>
  )
}
