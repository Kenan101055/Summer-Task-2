import React, { useState, useRef, useEffect } from 'react';
const mockUsers = [
  { id: 1, name: 'Friend' },
  { id: 2, name: 'Classmate' },
  { id: 3, name: 'Brother' }
];

const emojiList = ['😀', '😂', '😍', '👍', '🎉', '😎' ,'👌','✅','❌'];

const mockMessages = {
  1: [
    { from: 'Friend', text: 'Sup 👋' },
    { from: 'Me', text: 'Hello Friend!' }
  ],
  2: [
    { from: 'Classmate', text: 'Hey!Did you do homework?' },
    { from: 'Me', text: 'Hi Classmate!' }
  ],
  3: [
    { from: 'Brother', text: 'Yo!' }
  ]
};

function App() {
  const [selectedUser, setSelectedUser] = useState(mockUsers[0]);
  const [messages, setMessages] = useState(mockMessages[selectedUser.id] || []);
  const [input, setInput] = useState('');
  const [showEmojis, setShowEmojis] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    setMessages(mockMessages[selectedUser.id] || []);
  }, [selectedUser]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const hadeSent = () => {
    if (!input.trim()) return;
    const newMsg = { from: 'Me', text: input };
    setMessages(prev => {
      const updated = [...prev, newMsg];
      mockMessages[selectedUser.id] = updated;
      return updated;
    });
    setInput('');
    setShowEmojis(false);
  };

  const handleEmoji = (emoji) => {
    setInput(input + emoji);
    setShowEmojis(false);
  };

  return (
    <>
    <h1 style={{position: 'absolute',right: '10px',color: 'blue',border: 'purple solid 3px',padding:'20px'}}>Instagram Lite <sub>by Kenan</sub></h1>
    <div style={{
      display: 'flex',
      height: '100vh',
      fontFamily: 'sans-serif'
    }}>
       
      <div style={{
        width: 200,
        background: '#f4f4f4',
        borderRight: '1px solid #ddd',
        padding: 16
      }}>
        <h3>Users</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {mockUsers.map(user => (
            <li
              key={user.id}
              onClick={() => setSelectedUser(user)}
              style={{
                padding: '8px 0',
                cursor: 'pointer',
                fontWeight: selectedUser.id === user.id ? 'bold' : 'normal',
                color: selectedUser.id === user.id ? '#1976d2' : '#333'
              }}
            >
              {user.name}
            </li>
          ))}
        </ul>
      </div>
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        background: '#fff'
      }}>
        <div style={{
          borderBottom: '1px solid #eee',
          padding: '16px',
          fontWeight: 'bold',
          color: '#1976d2'
        }}>
          Chat with {selectedUser.name}
        </div>
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: 16,
          background: '#fafafa'
        }}>
          {messages.map((msg, idx) => (
            <div
              key={idx}
              style={{
                marginBottom: 12,
                textAlign: msg.from === 'Me' ? 'right' : 'left'
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  background: msg.from === 'Me' ? '#1976d2' : '#eee',
                  color: msg.from === 'Me' ? '#fff' : '#333',
                  borderRadius: 16,
                  padding: '8px 16px',
                  maxWidth: '60%',
                  wordBreak: 'break-word'
                }}
              >
                {msg.text}
              </span>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        <div style={{
          borderTop: '1px solid #eee',
          padding: 16,
          display: 'flex',
          alignItems: 'center',
          background: '#fff'
        }}>
          <button
            onClick={() => setShowEmojis(v => !v)}
            style={{
              fontSize: 20,
              marginRight: 8,
              background: 'none',
              border: 'none',
              cursor: 'pointer'
            }}
            title="Pick emoji"
          >😊</button>
          {showEmojis && (
            <div style={{
              position: 'absolute',
              bottom: 60,
              left: 220,
              background: '#fff',
              border: '1px solid #ddd',
              borderRadius: 8,
              padding: 8,
              zIndex: 10,
              display: 'flex',
              gap: 8
            }}>
              {emojiList.map(e => (
                <span
                  key={e}
                  style={{ fontSize: 22, cursor: 'pointer' }}
                  onClick={() => handleEmoji(e)}
                >{e}</span>
              ))}
            </div>
          )}
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && hadeSent()}
            placeholder="Type a message..."
            style={{
              flex: 1,
              padding: 8,
              borderRadius: 16,
              border: '1px solid #ccc',
              marginRight: 8
            }}
          />
          <button
            onClick={hadeSent}
            style={{
              background: '#1976d2',
              color: '#fff',
              border: 'none',
              borderRadius: 16,
              padding: '8px 16px',
              cursor: 'pointer'
            }}
          >Send</button>
        </div>
      </div>
     
    </div>
    </>
  );
}

export default App;