import React, { useState, useEffect, useRef } from 'react';
import { getApiUrl } from '../../utils/api';
import styles from './AIChatAssistant.module.css';
import { mediaUrl } from '../../config/media';

const INITIAL_MESSAGES = [
  {
    sender: 'bot',
    text: 'Hello! I am Xenni, your AI Automation Assistant. How can I help you scale your business workflows today?',
    time: 'Just now'
  }
];

const SUGGESTED_PROMPTS = [
  'What services do you offer?',
  'How much does custom fine-tuning cost?',
  'Show me pricing tiers',
  'Book a consultation call'
];

const KNOWLEDGE_RESPONSES = {
  services: 'Xennials specializes in 4 core AI capabilities:\n1. Autonomous AI Agent Swarms\n2. Financial OCR & ERP Automation\n3. Custom LLM Fine-Tuning (Llama 3, Mistral, Gemini)\n4. HIPAA & SOC2 Compliant Data Pipelines.',
  pricing: 'Our pricing tiers are fully synchronized:\n• Starter Swarm: $2,499/mo ($1,999/mo billed annually) - Up to 5 Agent Swarms, 10,000 runs/mo.\n• Professional Swarm: $5,999/mo ($4,799/mo billed annually) - Up to 25 Agent Swarms, 100,000 runs/mo + Custom LLM Fine-Tuning & 24/7 SLA.\n• Enterprise Swarm: Custom ($9,999+/mo) - Unlimited swarms, 1M+ runs, dedicated GPU VPC & SOC2 compliance.',
  cost: 'Custom fine-tuning and specialized model training are included within our Professional Swarm tier ($5,999/mo) and include dataset curation, RLHF alignment, and private VPC deployment.',
  book: 'Great! You can schedule a 30-minute technical discovery call directly with our AI Architecture team using the booking calendar below or on our Contact page.',
  default: 'Thank you for reaching out! Xennials provides custom AI agent swarms, automated data pipelines, and enterprise LLM integration. Would you like to schedule a discovery call or explore our live automation sandbox?'
};


const AIChatAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    // Add User Message
    const userMsg = {
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const currentHistory = [...messages, userMsg];
    setMessages(currentHistory);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    try {
      const res = await fetch(getApiUrl('/api/chat'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: currentHistory })
      });

      if (!res.ok) throw new Error('API unavailable');
      const data = await res.json();
      
      const botMsg = {
        sender: 'bot',
        text: data.reply || KNOWLEDGE_RESPONSES.default,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: data.source || 'gemini'
      };
      setMessages(prev => [...prev, botMsg]);
    } catch {
      // Graceful offline knowledge fallback
      let botReplyText = KNOWLEDGE_RESPONSES.default;
      const lower = text.toLowerCase();

      if (lower.includes('service') || lower.includes('offer') || lower.includes('capability')) {
        botReplyText = KNOWLEDGE_RESPONSES.services;
      } else if (lower.includes('tier') || lower.includes('plan') || lower.includes('pricing')) {
        botReplyText = KNOWLEDGE_RESPONSES.pricing;
      } else if (lower.includes('fine') || lower.includes('cost') || lower.includes('price')) {
        botReplyText = KNOWLEDGE_RESPONSES.cost;
      } else if (lower.includes('book') || lower.includes('call') || lower.includes('demo') || lower.includes('schedule')) {
        botReplyText = KNOWLEDGE_RESPONSES.book;
      }

      const botMsg = {
        sender: 'bot',
        text: botReplyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: 'knowledge-base'
      };
      setMessages(prev => [...prev, botMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className={styles.widgetContainer}>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button className={styles.triggerBtn} onClick={() => setIsOpen(true)}>
          <span className={styles.pulseRing}></span>
          <i className="fas fa-robot"></i>
          <span className={styles.triggerBadge}>1</span>
        </button>
      )}

      {/* Expanded Chat Window */}
      {isOpen && (
        <div className={styles.chatWindow}>
          {/* Header */}
          <div className={styles.chatHeader}>
            <div className={styles.headerInfo}>
              <div className={styles.avatarBox}>
                <img src={mediaUrl('/assets/images/xennials_logo_gold.png')} alt="Xennials" className={styles.botAvatarImg} />
                <span className={styles.statusDot}></span>
              </div>
              <div>
                <h4 className={styles.botTitle}>Xenni AI Assistant</h4>
                <span className={styles.botStatus}>Online • 24/7 Enterprise Support</span>
              </div>
            </div>

            <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>
              <i className="fas fa-times"></i>
            </button>
          </div>

          {/* Message List */}
          <div className={styles.messageList}>
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`${styles.messageRow} ${msg.sender === 'user' ? styles.userRow : styles.botRow}`}
              >
                <div className={styles.messageBubble}>
                  <div className={styles.messageText}>{msg.text}</div>
                  <span className={styles.messageTime}>{msg.time}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className={`${styles.messageRow} ${styles.botRow}`}>
                <div className={styles.typingIndicator}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Suggested Quick Prompts */}
          <div className={styles.promptPills}>
            {SUGGESTED_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                className={styles.pillBtn}
                onClick={() => handleSendMessage(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Chat Input Bar */}
          <form
            className={styles.inputBar}
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
          >
            <input
              type="text"
              className={styles.inputField}
              placeholder="Ask Xennials AI anything..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <button type="submit" className={styles.sendBtn} disabled={!inputText.trim()}>
              <i className="fas fa-paper-plane"></i>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AIChatAssistant;
