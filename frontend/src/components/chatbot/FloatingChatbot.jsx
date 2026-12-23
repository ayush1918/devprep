import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MessageSquare, Send, Terminal, X } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { matchChatbotRule } from '../../services/mockService';
import { USE_MOCK_API, chatbotApi } from '../../services/apiService';

const QUICK_PROMPTS = [
  'Core Java roadmap',
  'Spring Boot tips',
  'JWT & Spring Security',
  'Practice quizzes',
  'Interview questions'
];

export default function FloatingChatbot() {
  const { chatbotRules } = useAppData();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'DevPrep Assistant ready. Ask about Core Java, Spring Boot, Hibernate, SQL, React, quizzes, or interview prep.',
      route: '/courses',
      label: 'Browse 14 Courses'
    }
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const sendMessage = async (textToSend) => {
    const query = (textToSend ?? input).trim();
    if (!query) return;

    const userMsg = { id: Date.now(), sender: 'user', text: query };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');

    let botPayload;
    if (!USE_MOCK_API) {
      try {
        const remote = await chatbotApi.ask(query);
        botPayload = {
          text: remote.reply,
          route: remote.suggestedRoute || '/roadmap',
          label: remote.suggestedLabel || 'Explore Roadmap'
        };
      } catch {
        botPayload = matchChatbotRule(query, chatbotRules);
      }
    } else {
      botPayload = matchChatbotRule(query, chatbotRules);
    }

    const botMsg = {
      id: Date.now() + 1,
      sender: 'bot',
      text: botPayload.text,
      route: botPayload.route,
      label: botPayload.label
    };
    setMessages((prev) => [...prev, botMsg]);
  };

  return (
    <div style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 75 }}>
      {isOpen && (
        <div
          style={{
            width: 'min(360px, calc(100vw - 32px))',
            height: 460,
            marginBottom: 10,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-medium)',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-md)'
          }}
        >
          {/* Header */}
          <div
            className="flex-between"
            style={{
              padding: '10px 14px',
              background: 'var(--bg-elevated)',
              borderBottom: '1px solid var(--border-subtle)'
            }}
          >
            <div className="flex" style={{ alignItems: 'center', gap: 8 }}>
              <Terminal size={15} color="var(--accent)" />
              <span style={{ fontWeight: 600, fontSize: 13 }}>DevPrep Assistant</span>
              <span className="badge">Rule-based</span>
            </div>
            <button
              className="icon-btn"
              style={{ width: 26, height: 26 }}
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
            >
              <X size={14} />
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              background: 'var(--bg-app)'
            }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '88%',
                  padding: '9px 12px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: 12.5,
                  lineHeight: 1.5,
                  background: msg.sender === 'user' ? 'var(--bg-hover)' : 'var(--bg-surface)',
                  border:
                    msg.sender === 'user'
                      ? '1px solid var(--accent-border)'
                      : '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)'
                }}
              >
                <div>{msg.text}</div>
                {msg.route && (
                  <button
                    type="button"
                    onClick={() => {
                      navigate(msg.route);
                      setIsOpen(false);
                    }}
                    className="btn btn-secondary btn-sm"
                    style={{ marginTop: 8, width: '100%', justifyContent: 'space-between', fontSize: 12 }}
                  >
                    <span>{msg.label || 'Open'}</span>
                    <ArrowRight size={13} />
                  </button>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Quick Prompt Chips */}
          <div
            style={{
              padding: '6px 10px',
              display: 'flex',
              gap: 6,
              overflowX: 'auto',
              borderTop: '1px solid var(--border-subtle)',
              background: 'var(--bg-surface)'
            }}
          >
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => sendMessage(qp)}
                style={{
                  whiteSpace: 'nowrap',
                  fontSize: 11,
                  padding: '3px 8px',
                  borderRadius: 'var(--radius-xs)',
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer'
                }}
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            style={{
              display: 'flex',
              gap: 8,
              padding: 10,
              borderTop: '1px solid var(--border-subtle)',
              background: 'var(--bg-surface)'
            }}
          >
            <input
              type="text"
              className="form-control"
              placeholder="Ask about Java, Spring, SQL..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{ padding: '6px 10px', fontSize: 12.5 }}
            />
            <button type="submit" className="btn btn-primary btn-sm" aria-label="Send message">
              <Send size={14} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        className="btn btn-secondary"
        style={{
          borderColor: 'var(--border-medium)',
          boxShadow: 'var(--shadow-md)'
        }}
        aria-label="Toggle DevPrep Assistant"
      >
        {isOpen ? <X size={15} /> : <MessageSquare size={15} color="var(--accent)" />}
        <span style={{ fontSize: 12.5 }}>{isOpen ? 'Close' : 'Ask DevPrep'}</span>
      </button>
    </div>
  );
}
