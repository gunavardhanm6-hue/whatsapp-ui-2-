import React, { useState, useRef, useEffect } from 'react'

const initialContacts = [
  {
    id: 1,
    name: 'Yash',
    status: 'Online',
    messages: [
      { text: 'Hey, how are you?', type: 'received' },
      { text: 'I am good! You?', type: 'sent' },
      { text: 'Are you done with the project?', type: 'received' }
    ]
  },
  {
    id: 2,
    name: 'Rocky',
    status: 'Typing...',
    messages: [
      { text: "Lets meet tomorrow?", type: 'received' }
    ]
  },
  {
    id: 3,
    name: 'Maxy',
    status: 'Online',
    messages: [
      { text: "Come to hyderabad tomorrow.", type: 'sent' },
      { text: 'Sure.', type: 'received' }
    ]
  },
  {
    id: 4,
    name: 'Leo',
    status: 'Offline',
    messages: [
      { text: "Come to banglore tomorrow.", type: 'sent' },
      { text: 'Sure.', type: 'received' }
    ]
  }
]

export default function Chat() {
  const [contacts, setContacts] = useState(initialContacts)
  const [activeContactId, setActiveContactId] = useState(initialContacts[0].id)
  const [messageText, setMessageText] = useState('')
  const messageAreaRef = useRef(null)

  useEffect(() => {
    if (messageAreaRef.current) {
      messageAreaRef.current.scrollTop = messageAreaRef.current.scrollHeight
    }
  }, [contacts, activeContactId])

  const activeContact = contacts.find(c => c.id === activeContactId)

  function sendMessage() {
    const text = messageText.trim()
    if (!text) return
    setContacts(prev => prev.map(c => c.id === activeContactId ? { ...c, messages: [...c.messages, { text, type: 'sent' }] } : c))
    setMessageText('')
  }

  function startAudioCall() {
    const contact = contacts.find(c => c.id === activeContactId)
    if (!contact) return
    setContacts(prev => prev.map(c => c.id === activeContactId ? { ...c, messages: [...c.messages, { text: `Started audio call with ${contact.name}`, type: 'system' }] } : c))
    setTimeout(() => alert(`Audio call: ${contact.name}`), 50)
  }

  function startVideoCall() {
    const contact = contacts.find(c => c.id === activeContactId)
    if (!contact) return
    setContacts(prev => prev.map(c => c.id === activeContactId ? { ...c, messages: [...c.messages, { text: `Started video call with ${contact.name}`, type: 'system' }] } : c))
    setTimeout(() => alert(`Video call: ${contact.name}`), 50)
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <header className="sidebar-header">
          <div className="profile" />
          <div className="title">WhatsApp</div>
        </header>
        <div className="search-box">
          <input type="text" id="contactSearch" placeholder="Search or start new chat" />
        </div>
        <div className="contact-list" id="contactList">
          {contacts.map(contact => (
            <div key={contact.id} className={`contact ${contact.id === activeContactId ? 'active' : ''}`} onClick={() => setActiveContactId(contact.id)}>
              <div className="contact-avatar" />
              <div className="contact-details">
                <div className="contact-name">{contact.name}</div>
                <div className="contact-last">{contact.messages.slice(-1)[0]?.text || 'No messages yet'}</div>
              </div>
            </div>
          ))}
        </div>
      </aside>

      <main className="chat-panel">
        <header className="chat-header">
          <div className="chat-info">
            <div className="chat-avatar" />
            <div>
              <div className="chat-name" id="chatName">{activeContact?.name || 'Select a chat'}</div>
              <div className="chat-status" id="chatStatus">{activeContact?.status || ''}</div>
            </div>
          </div>
          <div className="chat-actions">
            <button id="audioButton" onClick={startAudioCall} title="Start audio call">🔊 Audio</button>
            <button id="videoButton" onClick={startVideoCall} title="Start video call">📹 Video</button>
          </div>
        </header>

        <section className="messages" id="messageArea" ref={messageAreaRef}>
          {activeContact?.messages.map((msg, idx) => (
            <div key={idx} className={`message ${msg.type}`}>
              {msg.text}
            </div>
          ))}
        </section>

        <footer className="chat-input">
          <input value={messageText} onChange={e => setMessageText(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') sendMessage() }} id="messageInput" placeholder="Type a message" />
          <button id="sendButton" onClick={sendMessage}>Send</button>
        </footer>
      </main>
    </div>
  )
}
