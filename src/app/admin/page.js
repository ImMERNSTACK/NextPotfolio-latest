'use client'

import { useEffect, useState } from 'react'
import { socket } from '@/lib/socket'

export default function AdminPage() {
  const [conversations, setConversations] = useState([])
  const [activeId, setActiveId] = useState(null)
  const [text, setText] = useState('')

  const activeConversation = conversations.find(
    (c) => c.conversationId === activeId
  )

  useEffect(() => {
    socket.emit('join-admin')

    socket.on('all-conversations', (convs) => {
      setConversations(convs)
    })

    socket.on('new-message', ({ conversationId, message }) => {
      setConversations((prev) =>
        prev.map((conv) =>
          conv.conversationId === conversationId
            ? { ...conv, messages: [...conv.messages, message] }
            : conv
        )
      )
    })

    socket.on('admin-message', ({ conversationId, message }) => {
      setConversations((prev) =>
        prev.map((conv) =>
          conv.conversationId === conversationId
            ? { ...conv, messages: [...conv.messages, message] }
            : conv
        )
      )
    })

    return () => {
      socket.off('all-conversations')
      socket.off('new-message')
      socket.off('admin-message')
    }
  }, [])

  const sendReply = () => {
    if (!text || !activeId) return

    socket.emit('admin-reply', { conversationId: activeId, text })
    setText('') // clear input
  }

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-100 border-r border-gray-300 p-4 overflow-y-auto">
        <h2 className="font-bold text-lg mb-4">Conversations</h2>
        {conversations.map((conv) => (
          <button
            key={conv.conversationId}
            onClick={() => setActiveId(conv.conversationId)}
            className={`block w-full text-left px-2 py-1 mb-2 rounded ${
              activeId === conv.conversationId
                ? 'bg-blue-500 text-white'
                : 'hover:bg-blue-100'
            }`}
          >
            {conv.conversationId.slice(0, 6)}
          </button>
        ))}
      </aside>

      {/* Chat Panel */}
      <main className="flex-1 p-4 flex flex-col">
        {activeConversation ? (
          <>
            <div className="flex-1 overflow-y-auto space-y-2 mb-4 flex flex-col">
              {activeConversation.messages.map((m, i) => (
                <div
                  key={i}
                  className={`p-2 rounded max-w-xs ${
                    m.sender === 'admin'
                      ? 'bg-blue-100 self-end'
                      : 'bg-gray-200 self-start'
                  }`}
                >
                  <b>{m.sender}:</b> {m.text}
                </div>
              ))}
            </div>

            <div className="flex">
              <input
                className="flex-1 px-2 py-1 border rounded-l focus:outline-none"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendReply()}
                placeholder="Type your reply..."
              />
              <button
                onClick={sendReply}
                className="px-4 bg-blue-500 text-white rounded-r hover:bg-blue-600"
              >
                Reply
              </button>
            </div>
          </>
        ) : (
          <div className="text-gray-500">Select a conversation to start</div>
        )}
      </main>
    </div>
  )
}
