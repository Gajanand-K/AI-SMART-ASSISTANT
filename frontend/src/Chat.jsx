
import { useState, useEffect } from 'react'
import {
  MessageSquare,
  Plus,
  Search,
  Settings,
  Send,
  Bot,
  User,
  PanelLeftClose,
  Sparkles,
  Trash2,
  LogOut
} from 'lucide-react'

import API from './services/api'
import './App.css'

function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [chats, setChats] = useState([])
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [conversationId, setConversationId] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isWaitingForResponse, setIsWaitingForResponse] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  useEffect(() => {
  document.body.classList.toggle('dark-mode', darkMode)

  return () => {
    document.body.classList.remove('dark-mode')
  }
}, [darkMode])
const [showProfile, setShowProfile] = useState(false)
const [currentUser] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem('user')) || {}
  } catch {
    return {}
  }
})

  // Fetch chat history
  useEffect(() => {
    const fetchChatHistory = async () => {
      try {
        const response = await API.get('/chat/history')

        const savedChats = response.data.conversations.map(
          (conversation) => ({
            id: conversation._id,
            title: conversation.title
          })
        )

        setChats(savedChats)

      } catch (error) {
        console.error('Unable to load chat history:', error)
      }
    }

    fetchChatHistory()
  }, [])

  // Send message with typing animation
  const handleSend = async (e) => {
    e.preventDefault()

    if (!input.trim() || isLoading) return

    const userMessage = input.trim()

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: userMessage,
        sender: 'user'
      }
    ])

    setInput('')
    setIsLoading(true)
    setIsWaitingForResponse(true)

    try {
      const response = await API.post('/chat', {
        message: userMessage,
        conversationId: conversationId
      })

      const data = response.data

      setConversationId(data.conversationId)

      // Refresh chat history
      const historyResponse = await API.get('/chat/history')

      const savedChats = historyResponse.data.conversations.map(
        (conversation) => ({
          id: conversation._id,
          title: conversation.title
        })
      )

      setChats(savedChats)

      // Stop thinking indicator
      setIsWaitingForResponse(false)

      // Create empty bot message
      const botMessageId = Date.now() + 1

      setMessages((prev) => [
        ...prev,
        {
          id: botMessageId,
          text: '',
          sender: 'bot'
        }
      ])

      // Typing animation
      for (let i = 0; i < data.response.length; i += 3) {
        await new Promise((resolve) => setTimeout(resolve, 50))

        const currentText = data.response.slice(0, i + 3)

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === botMessageId
              ? { ...msg, text: currentText }
              : msg
          )
        )
      }

    } catch (error) {
      console.error('Chat Error:', error)

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: error.response?.data?.message ||
            'Unable to connect to AI. Please try again.',
          sender: 'bot'
        }
      ])

    } finally {
      setIsLoading(false)
      setIsWaitingForResponse(false)
    }
  }

  // Open previous conversation
  const openChat = async (id) => {
    try {
      const response = await API.get(`/chat/${id}`)
      const conversation = response.data.conversation

      setConversationId(conversation._id)

      setMessages(
        conversation.messages.map((message) => ({
          id: message._id || `${message.role}-${message.createdAt}`,
          text: message.content,
          sender: message.role === 'assistant' ? 'bot' : 'user'
        }))
      )

    } catch (error) {
      console.error('Unable to open conversation:', error)
    }
  }

  // Delete conversation
  const handleDeleteChat = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this conversation?'
    )

    if (!confirmDelete) return

    try {
      await API.delete(`/chat/${id}`)

      setChats((prev) =>
        prev.filter((chat) => chat.id !== id)
      )

      if (conversationId === id) {
        setMessages([])
        setConversationId(null)
      }

    } catch (error) {
      console.error('Delete Chat Error:', error)
      alert('Unable to delete conversation. Please try again.')
    }
  }
// Delete all chat history
const handleClearAllChats = async () => {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete ALL chat history?'
  )

  if (!confirmDelete) return

  try {
    await API.delete('/chat/history/all')

    setChats([])
    setMessages([])
    setConversationId(null)

    alert('All chat history deleted successfully!')

  } catch (error) {
    console.error('Clear History Error:', error)
    alert('Unable to clear chat history. Please try again.')
  }
}
  // Start new chat
  const newChat = () => {
    setMessages([])
    setInput('')
    setConversationId(null)
  }

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = '/login'
  }

  const suggestions = [
    'Explain a difficult concept',
    'Help me with programming',
    'Summarize my study notes',
    'Generate important questions'
  ]

  return (
    <div className="app-container">

      {sidebarOpen && (
        <aside className="sidebar">

          <div className="brand">
            <div className="brand-icon">
              <Sparkles size={23} />
            </div>
            <h2>AI Assistant</h2>
          </div>

          <button className="new-chat-btn" onClick={newChat}>
            <Plus size={18} />
            New Chat
          </button>

          <div className="sidebar-search">
            <Search size={17} />
            <input placeholder="Search conversations..." />
          </div>

          <div className="history-section">
            <p className="section-label">RECENT CHATS</p>

            {chats.map((chat) => (
              <div
                className="history-item"
                key={chat.id}
                onClick={() => openChat(chat.id)}
                style={{ cursor: 'pointer' }}
              >
                <MessageSquare size={16} />

                <span>{chat.title}</span>

                <button
                  type="button"
                  className="delete-chat-btn"
                  onClick={(event) => {
                    event.stopPropagation()
                    handleDeleteChat(chat.id)
                  }}
                  aria-label="Delete conversation"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}

            {chats.length === 0 && (
              <p className="empty-history">No conversations yet</p>
            )}
          </div>

          <div className="sidebar-bottom">

         <button onClick={() => setShowSettings(!showSettings)}>
  <Settings size={18} />
  Settings
</button>

            <button onClick={handleLogout}>
              <LogOut size={18} />
              Logout
            </button>
<button
  className="profile"
  onClick={() => setShowProfile(!showProfile)}
>
  <div className="avatar">
    {currentUser.name
      ? currentUser.name.charAt(0).toUpperCase()
      : 'U'}
  </div>

  <div>
    <strong>{currentUser.name || 'My Account'}</strong>
    <small>{currentUser.email || 'Free Plan'}</small>
  </div>
</button>

          </div>

        </aside>
      )}

      <main className="main-content">

        <header className="topbar">

          <button
            className="icon-button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <PanelLeftClose size={20} />
          </button>

          <div className="model-name">
            <Bot size={19} />
            AI Smart Assistant
          </div>

          <button className="icon-button" onClick={newChat}>
            <Plus size={19} />
          </button>

        </header>

              

        {/* Settings Panel */}
        {showSettings && (
          <div className="settings-panel">
            <h2>Settings</h2>
            <p>AI Smart Assistant Settings</p>
            <label className="dark-mode-toggle">
  <input
    type="checkbox"
    checked={darkMode}
    onChange={() => setDarkMode(!darkMode)}
  />
  Enable Dark Mode
</label>
<button
  className="clear-history-btn"
  onClick={handleClearAllChats}
>
  <Trash2 size={16} />
  Clear All Chat History
</button>
            <button onClick={() => setShowSettings(false)}>
              Close Settings
            </button>
          </div>
        )}

       {/* My Account Panel */}
{showProfile && (
  <div className="settings-panel">
    <h2>My Account</h2>

    <div className="avatar">
      {currentUser.name
        ? currentUser.name.charAt(0).toUpperCase()
        : 'U'}
    </div>

    <p><strong>Name:</strong> {currentUser.name || 'Not available'}</p>

    <p><strong>Email:</strong> {currentUser.email || 'Not available'}</p>

    <p><strong>Plan:</strong> Free Plan</p>

    <button onClick={() => setShowProfile(false)}>
      Close Profile
    </button>
  </div>
)}

        <section className="chat-area">

          {messages.length === 0 ? (

            <div className="welcome-screen">

              <div className="welcome-icon">
                <Sparkles size={35} />
              </div>

              <h1>How can I help you today?</h1>

              <p>
                Your intelligent AI assistant for learning,
                programming and everyday tasks.
              </p>

              <div className="suggestion-grid">

                {suggestions.map((item) => (
                  <button
                    key={item}
                    onClick={() => setInput(item)}
                  >
                    <Sparkles size={16} />
                    {item}
                  </button>
                ))}

              </div>

            </div>

          ) : (

            <div className="messages-container">

              {messages.map((message) => (

                <div
                  className={`message ${message.sender}`}
                  key={message.id}
                >

                  <div className="message-avatar">
                    {message.sender === 'bot'
                      ? <Bot size={19} />
                      : <User size={19} />}
                  </div>

                  <div className="message-content">

                    <strong>
                      {message.sender === 'bot'
                        ? 'AI Assistant'
                        : 'You'}
                    </strong>

                    <p>{message.text}</p>

                  </div>

                </div>

              ))}

              {isWaitingForResponse && (
                <div className="message bot">
                  <div className="message-avatar">
                    <Bot size={19} />
                  </div>

                  <div className="message-content">
                    <strong>AI Assistant</strong>
                    <p>Thinking...</p>
                  </div>
                </div>
              )}

            </div>

          )}

        </section>

        <div className="input-section">

          <form className="message-form" onSubmit={handleSend}>

            <input
              type="text"
              placeholder="Ask me anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />

            <button
              type="submit"
              disabled={!input.trim() || isLoading}
            >
              <Send size={19} />
            </button>

          </form>

          <p className="disclaimer">
            AI Smart Assistant can make mistakes. Verify important information.
          </p>

        </div>

      </main>

    </div>
  )
}

export default App
