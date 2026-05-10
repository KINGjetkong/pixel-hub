'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Trash2, Settings } from 'lucide-react';
import { nanoid } from 'nanoid';

interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  agentType?: string;
}

const SESSION_ID = nanoid();

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Welcome to Pixel Hub! I\'m your AI assistant. How can I help you today?',
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: nanoid(),
      role: 'user',
      content: input.trim(),
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Call chat API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage.content,
          sessionId: SESSION_ID,
        }),
      });

      const data = await response.json();

      const assistantMessage: Message = {
        id: nanoid(),
        role: 'assistant',
        content: data.response || 'No response received.',
        timestamp: Date.now(),
        agentType: data.agentType,
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          id: nanoid(),
          role: 'assistant',
          content: 'Error: Could not connect to the server. Please try again.',
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: 'Chat cleared! How can I help you now?',
        timestamp: Date.now(),
      },
    ]);
  };

  return (
    <div className="chat-page">
      <header className="chat-header">
        <div className="header-left">
          <Bot size={20} className="text-primary" />
          <h2>Chat</h2>
        </div>
        <div className="header-actions">
          <button className="icon-btn" onClick={clearChat} title="Clear chat">
            <Trash2 size={16} />
          </button>
        </div>
      </header>

      <div className="messages-container">
        <div className="messages-scroll">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`message ${message.role} ${message.agentType ? `agent-${message.agentType}` : ''}`}
            >
              <div className="message-avatar">
                {message.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className="message-content">
                <p>{message.content}</p>
                {message.agentType && (
                  <span className="agent-tag">
                    <Sparkles size={10} /> {message.agentType}
                  </span>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="message assistant loading">
              <div className="message-avatar">
                <Bot size={16} />
              </div>
              <div className="message-content">
                <span className="typing-indicator">
                  <span></span><span></span><span></span>
                </span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="input-container">
        <div className="input-wrapper">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message... (Enter to send, Shift+Enter for new line)"
            rows={1}
            disabled={isLoading}
          />
          <button
            className="send-btn"
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
          >
            <Send size={18} />
          </button>
        </div>
        <p className="input-hint">Powered by AI • Press Enter to send</p>
      </div>

      <style jsx>{`
        .chat-page {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .chat-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.5rem;
          border-bottom: 1px solid var(--border);
          background: var(--secondary);
        }
        .header-left {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .header-left h2 {
          font-size: 1rem;
          font-weight: 600;
        }
        .text-primary { color: var(--primary); }
        .header-actions {
          display: flex;
          gap: 0.5rem;
        }
        .icon-btn {
          padding: 0.5rem;
          border-radius: 0.5rem;
          color: var(--muted);
          transition: all 0.15s;
        }
        .icon-btn:hover {
          background: var(--muted);
          color: var(--foreground);
        }
        .messages-container {
          flex: 1;
          overflow: hidden;
        }
        .messages-scroll {
          height: 100%;
          overflow-y: auto;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .message {
          display: flex;
          gap: 0.75rem;
          max-width: 80%;
          animation: fadeIn 0.2s ease;
        }
        .message.user {
          align-self: flex-end;
          flex-direction: row-reverse;
        }
        .message.assistant {
          align-self: flex-start;
        }
        .message-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--muted);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--foreground);
        }
        .message.user .message-avatar {
          background: var(--primary);
          color: white;
        }
        .message-content {
          padding: 0.75rem 1rem;
          border-radius: var(--radius);
          background: var(--secondary);
          border: 1px solid var(--border);
        }
        .message.user .message-content {
          background: var(--primary);
          border-color: var(--primary);
          color: white;
        }
        .message-content p {
          line-height: 1.6;
          white-space: pre-wrap;
        }
        .agent-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.7rem;
          color: var(--accent);
          margin-top: 0.5rem;
          padding: 0.15rem 0.5rem;
          background: rgba(244, 114, 182, 0.15);
          border-radius: 1rem;
        }
        .typing-indicator {
          display: flex;
          gap: 4px;
          padding: 0.5rem;
        }
        .typing-indicator span {
          width: 8px;
          height: 8px;
          background: var(--muted);
          border-radius: 50%;
          animation: bounce 1.4s infinite ease-in-out;
        }
        .typing-indicator span:nth-child(1) { animation-delay: 0s; }
        .typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
        .typing-indicator span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
          40% { transform: scale(1); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .input-container {
          padding: 1rem 1.5rem;
          border-top: 1px solid var(--border);
          background: var(--secondary);
        }
        .input-wrapper {
          display: flex;
          gap: 0.75rem;
          align-items: flex-end;
        }
        .input-wrapper textarea {
          flex: 1;
          padding: 0.75rem 1rem;
          border-radius: var(--radius);
          border: 1px solid var(--border);
          background: var(--muted);
          color: var(--foreground);
          font-size: 0.9rem;
          resize: none;
          max-height: 150px;
          font-family: inherit;
        }
        .input-wrapper textarea:focus {
          outline: none;
          border-color: var(--primary);
        }
        .input-wrapper textarea::placeholder {
          color: var(--muted);
        }
        .send-btn {
          padding: 0.75rem;
          border-radius: var(--radius);
          background: var(--primary);
          color: white;
          transition: all 0.15s;
        }
        .send-btn:hover:not(:disabled) {
          background: var(--primary-hover);
        }
        .send-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .input-hint {
          font-size: 0.7rem;
          color: var(--muted);
          margin-top: 0.5rem;
          text-align: center;
        }
      `}</style>
    </div>
  );
}