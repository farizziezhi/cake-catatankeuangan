'use client';

import { useState, useRef, useEffect } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { CRISIS_THRESHOLD } from '@/types/database';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatBotProps {
  expenses: number;
}

export default function ChatBot({ expenses }: ChatBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: expenses > CRISIS_THRESHOLD 
        ? "BOX, BOX, BOX! You've exceeded track limits! Budget is in the gravel trap!"
        : "All systems nominal. Fuel levels stable. Awaiting your query, driver."
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { mode } = useTheme();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const isCrisis = expenses > CRISIS_THRESHOLD;
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, isCrisis })
      });

      if (!res.ok) throw new Error('API request failed');
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'RADIO SILENCE — Connection lost to pit wall.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button 
        className={`comm-toggle ${mode === 'crisis' ? 'comm-crisis' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Pit Wall Radio"
      >
        {isOpen ? '[CLOSE RADIO]' : '[PIT WALL RADIO]'}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className={`comm-window ${mode === 'crisis' ? 'comm-window-crisis' : ''}`}>
          {/* Header */}
          <div className="comm-header">
            <div className="comm-header-left">
              <div className="engineer-avatar">
                <span className="avatar-icon">🎧</span>
              </div>
              <div className="engineer-info">
                <span className="engineer-name">RACE ENGINEER</span>
                <span className="engineer-status">
                  {mode === 'crisis' ? 'URGENT' : 'STANDBY'}
                </span>
              </div>
            </div>
            <button className="comm-close" onClick={() => setIsOpen(false)}>✕</button>
          </div>

          {/* Messages */}
          <div className="comm-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`comm-bubble ${msg.role}`}>
                <span className="bubble-tag">
                  {msg.role === 'assistant' ? 'ENG \u003E' : 'DRV \u003E'}
                </span>
                <span className="bubble-text">{msg.content}</span>
              </div>
            ))}
            {isLoading && (
              <div className="comm-bubble assistant">
                <span className="bubble-tag">ENG {'>'}</span>
                <span className="bubble-text loading-dots">PROCESSING...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="comm-input-area">
            <span className="input-prefix">DRV {'>'}</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type message..."
              className="comm-input"
            />
            <button type="submit" disabled={isLoading || !input.trim()} className="comm-send">
              SEND
            </button>
          </form>
        </div>
      )}

      <style jsx>{`
        .comm-toggle {
          position: fixed;
          bottom: 1.5rem;
          right: 1.5rem;
          background: var(--bg-card);
          color: var(--text-primary);
          border: 1px solid var(--border-color);
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          padding: 0.6rem 1rem;
          cursor: pointer;
          z-index: 1000;
          transition: border-color 0.1s, color 0.1s;
        }
        .comm-toggle:hover {
          border-color: var(--accent-primary);
          color: var(--accent-primary);
        }
        .comm-crisis {
          border-color: var(--danger);
          color: var(--danger);
          animation: crisis-blink 1s infinite;
        }
        @keyframes crisis-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        .comm-window {
          position: fixed;
          bottom: 4rem;
          right: 1.5rem;
          width: 380px;
          height: 480px;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          z-index: 999;
          animation: slide-up 0.15s ease-out;
        }
        .comm-window-crisis {
          border-color: var(--danger);
          box-shadow: 0 0 20px rgba(255, 24, 1, 0.15);
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .comm-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1rem;
          border-bottom: 1px solid var(--border-color);
          background: rgba(255, 255, 255, 0.02);
        }
        .comm-header-left {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }
        .engineer-avatar {
          width: 32px;
          height: 32px;
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
        }
        .avatar-icon { filter: grayscale(0.5); }
        .engineer-info {
          display: flex;
          flex-direction: column;
        }
        .engineer-name {
          font-family: var(--font-heading);
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-primary);
          letter-spacing: 0.06em;
        }
        .engineer-status {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          font-weight: 600;
          color: var(--text-muted);
          letter-spacing: 0.1em;
        }
        .comm-close {
          background: none;
          border: none;
          color: var(--text-muted);
          font-size: 0.85rem;
          cursor: pointer;
          padding: 0.25rem;
        }
        .comm-close:hover { color: var(--text-primary); }

        .comm-messages {
          flex: 1;
          padding: 1rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .comm-bubble {
          display: flex;
          gap: 0.4rem;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          line-height: 1.5;
          padding: 0.5rem 0.6rem;
          max-width: 90%;
        }
        .comm-bubble.assistant {
          align-self: flex-start;
          background: rgba(0, 229, 255, 0.06);
          border-left: 2px solid var(--accent-primary);
          color: var(--text-primary);
        }
        .comm-bubble.user {
          align-self: flex-end;
          background: rgba(255, 255, 255, 0.05);
          border-right: 2px solid var(--text-muted);
          color: var(--text-secondary);
        }
        .comm-window-crisis .comm-bubble.assistant {
          background: rgba(255, 24, 1, 0.08);
          border-left-color: var(--danger);
        }
        .bubble-tag {
          font-weight: 700;
          color: var(--text-muted);
          white-space: nowrap;
          flex-shrink: 0;
        }
        .loading-dots {
          animation: pulse-load 1s infinite;
        }
        @keyframes pulse-load {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        .comm-input-area {
          display: flex;
          align-items: center;
          padding: 0.6rem 0.75rem;
          border-top: 1px solid var(--border-color);
          gap: 0.4rem;
          background: rgba(255, 255, 255, 0.01);
        }
        .input-prefix {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          font-weight: 700;
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .comm-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: var(--text-primary);
          font-family: var(--font-mono);
          font-size: 0.72rem;
        }
        .comm-input::placeholder { color: var(--text-muted); }
        .comm-send {
          background: var(--accent-primary);
          border: none;
          color: var(--bg-primary);
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 0.6rem;
          letter-spacing: 0.08em;
          padding: 0.35rem 0.6rem;
          cursor: pointer;
        }
        .comm-send:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }
        .comm-send:hover:not(:disabled) {
          background: var(--accent-secondary);
        }

        @media (max-width: 480px) {
          .comm-window {
            width: calc(100vw - 2rem);
            left: 1rem;
            right: 1rem;
            bottom: 4rem;
            height: 60vh;
          }
          .comm-toggle { bottom: 1rem; right: 1rem; }
        }
      `}</style>
    </>
  );
}
