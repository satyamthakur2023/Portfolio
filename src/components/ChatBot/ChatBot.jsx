import { useState, useEffect, useRef, useCallback } from 'react';
import { loadKnowledgeBase, getAIResponse, getSuggestions } from '../../lib/aiEngine';
import styles from './ChatBot.module.css';

const BOT_NAME = "Satyam's AI";
const TYPING_DELAY = 900;

function TypingIndicator() {
  return (
    <div className={`${styles.bubble} ${styles.bot}`} aria-label="AI is typing">
      <span className={styles.typingDot} />
      <span className={styles.typingDot} />
      <span className={styles.typingDot} />
    </div>
  );
}

function Message({ msg }) {
  const isBot = msg.role === 'bot';
  return (
    <div className={`${styles.msgRow} ${isBot ? styles.botRow : styles.userRow}`}>
      {isBot && (
        <div className={styles.botAvatar} aria-hidden="true">🤖</div>
      )}
      <div className={`${styles.bubble} ${isBot ? styles.bot : styles.user}`}>
        {msg.text.split('\n').map((line, i, arr) => (
          <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
        ))}
        <span className={styles.msgTime}>{msg.time}</span>
      </div>
    </div>
  );
}

function now() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function ChatBot() {
  const [open, setOpen]               = useState(false);
  const [messages, setMessages]       = useState([]);
  const [input, setInput]             = useState('');
  const [typing, setTyping]           = useState(false);
  const [kb, setKb]                   = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [unread, setUnread]           = useState(0);
  const [hasOpened, setHasOpened]     = useState(false);

  const bottomRef = useRef(null);
  const inputRef  = useRef(null);

  useEffect(() => {
    loadKnowledgeBase().then(data => {
      setKb(data);
      setSuggestions(getSuggestions(data));
    });
  }, []);

  useEffect(() => {
    if (open && !hasOpened) {
      setHasOpened(true);
      setUnread(0);
      setMessages([{
        role: 'bot',
        text: `Hi there! 👋 I'm ${BOT_NAME}, Satyam's AI assistant.\n\nI can answer questions about his skills, projects, experience, and availability. What would you like to know?`,
        time: now(),
        id: Date.now(),
      }]);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
    if (open) setUnread(0);
  }, [open, hasOpened]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = useCallback((text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages(prev => [...prev, { role: 'user', text: trimmed, time: now(), id: Date.now() }]);
    setInput('');
    setSuggestions([]);
    setTyping(true);
    setTimeout(() => {
      const answer = getAIResponse(trimmed, kb);
      setTyping(false);
      setMessages(prev => [...prev, { role: 'bot', text: answer, time: now(), id: Date.now() + 1 }]);
      if (!open) setUnread(u => u + 1);
    }, TYPING_DELAY);
  }, [kb, open]);

  function handleSubmit(e) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <>
      <div
        className={`${styles.window} ${open ? styles.windowOpen : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="AI Chat Assistant"
        aria-hidden={!open}
      >
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.headerAvatar}>🤖</div>
            <div>
              <p className={styles.headerName}>{BOT_NAME}</p>
              <p className={styles.headerStatus}>
                <span className={styles.onlineDot} />
                Online · Powered by AI
              </p>
            </div>
          </div>
          <button className={styles.closeBtn} onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
        </div>

        <div className={styles.messages} role="log" aria-live="polite">
          {messages.map(msg => <Message key={msg.id} msg={msg} />)}
          {typing && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        {suggestions.length > 0 && messages.length <= 1 && (
          <div className={styles.suggestions}>
            {suggestions.map(s => (
              <button key={s} className={styles.suggestion} onClick={() => sendMessage(s)}>{s}</button>
            ))}
          </div>
        )}

        <form className={styles.inputRow} onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            className={styles.input}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); } }}
            placeholder="Ask me anything…"
            aria-label="Chat message input"
            maxLength={300}
          />
          <button type="submit" className={styles.sendBtn} disabled={!input.trim()} aria-label="Send message">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M16 9L2 2l3 7-3 7 14-7z" fill="currentColor"/>
            </svg>
          </button>
        </form>
      </div>

      <button
        className={`${styles.fab} ${open ? styles.fabOpen : ''}`}
        onClick={() => setOpen(o => !o)}
        aria-label={open ? 'Close AI chat' : 'Open AI chat assistant'}
        aria-expanded={open}
      >
        {open ? (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2C6.48 2 2 6.03 2 11c0 2.7 1.2 5.12 3.12 6.84L4 22l4.36-1.4A10.1 10.1 0 0012 21c5.52 0 10-4.03 10-9s-4.48-9-10-9z" fill="currentColor"/>
            <circle cx="8.5" cy="11" r="1.2" fill="white"/>
            <circle cx="12" cy="11" r="1.2" fill="white"/>
            <circle cx="15.5" cy="11" r="1.2" fill="white"/>
          </svg>
        )}
        {unread > 0 && !open && (
          <span className={styles.badge} aria-label={`${unread} unread messages`}>{unread}</span>
        )}
      </button>
    </>
  );
}
