import React, { useState, useRef, useEffect } from "react";
import { useParameter } from "storybook/manager-api";
import { styles, globalCSS } from "./panel.styles.js";

const API_URL = "https://storybook-ai-assistant-panel.onrender.com/api/ask";

/*SUGGESTIONS are the quick-action buttons shown when the chat is empty.*/

const SUGGESTIONS = [
  "What props does the Button component accept?",
  "How do I make an accessible modal?",
  "When should I use Alert vs Badge?",
  "Show me an icon-only button example",
];

// This runs once when the module loads and injects the keyframe animations and hover styles that can't be done with inline styles alone.
const styleTag = document.createElement("style");
styleTag.textContent = globalCSS;
document.head.appendChild(styleTag);

//This helper splits the AI's answer on code blocks and renders them differently — code gets the styled <pre> block, everything else is plain text.
function formatAnswer(text) {
    const parts = text.split(/(```[\s\S]*?```)/g);
    return parts.map((part, i) => {
      if (part.startsWith("```")) {
        const code = part.replace(/```[a-z]*\n?/, "").replace(/```$/, "");
        return <pre key={i} style={styles.codeBlock}>{code}</pre>;
      }
      return <span key={i}>{part}</span>;
    });
  }

//useParameter reads componentName from the active story's parameters. The rest is standard React state — messages array, current input value, loading flag, and a ref to auto-scroll to the latest message.
  export function AIAssistantPanel() {
    const componentName = useParameter("componentName", null);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);
  
//Every time messages or loading state changes, scroll to the bottom automatically.

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

//The core function. It adds the user message immediately for instant feedback, calls the server, then adds the AI response when it comes back. If the server is unreachable it shows a clear error.
  const ask = async (question) => {
    if (!question.trim() || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, componentName }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "ai", text: data.answer || data.error || "No response." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "⚠️ Could not reach the server. Is it running on port 3101?" },
      ]);
    } finally {
      setLoading(false);
    }
  };

//Enter sends the message. Shift+Enter allows line breaks in the input.

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      ask(input);
    }
  };

  return (
    <div style={styles.panel}>

      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerDot} />
        <span style={styles.headerTitle}>AI Assistant</span>
        {componentName && (
          <span style={styles.headerComponent}>/ {componentName}</span>
        )}
      </div>

      {/* Messages */}
      <div style={styles.messages}>
        {messages.length === 0 ? (

          /* Empty state with suggestion buttons */
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>⬡</div>
            <div style={styles.emptyTitle}>Design System Assistant</div>
            <div style={styles.emptyText}>
              Ask anything about components, props, or accessibility.
            </div>
            <div style={styles.suggestions}>
              {SUGGESTIONS.map((s, i) => (
                <button
                  key={i}
                  className="ds-suggestion"
                  style={styles.suggestion}
                  onClick={() => ask(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

        ) : (

          /* Chat messages */
          messages.map((msg, i) => (
            <div key={i} style={styles.messageWrapper}>
              <div style={{
                ...styles.messageLabel,
                ...(msg.role === "ai" ? styles.messageLabelAI : {}),
              }}>
                {msg.role === "ai" ? "Assistant" : "You"}
              </div>
              <div style={msg.role === "ai" ? styles.messageAI : styles.messageUser}>
                {msg.role === "ai" ? formatAnswer(msg.text) : msg.text}
              </div>
            </div>
          ))

        )}

        {/* Thinking animation */}
        {loading && (
          <div>
            <div style={{ ...styles.messageLabel, ...styles.messageLabelAI }}>
              Assistant
            </div>
            <div style={styles.thinkingWrapper}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    ...styles.thinkingDot,
                    animationDelay: `${i * 0.2}s`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div style={styles.inputArea}>
        <textarea
          className="ds-input"
          style={styles.input}
          rows={1}
          placeholder="Ask about a component…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          className="ds-send"
          style={styles.sendButton}
          disabled={!input.trim() || loading}
          onClick={() => ask(input)}
          aria-label="Send"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>

    </div>
  );
}