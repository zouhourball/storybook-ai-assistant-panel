export const styles = {
    panel: {
      display: "flex",
      flexDirection: "column",
      height: "100%",
      fontFamily: "'IBM Plex Mono', monospace",
      background: "#0f1117",
      color: "#e2e8f0",
      overflow: "hidden",
    },
  
    header: {
      padding: "12px 16px",
      borderBottom: "1px solid #1e2535",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      background: "#0a0d14",
    },
  
    headerDot: {
      width: 8,
      height: 8,
      borderRadius: "50%",
      background: "#00d4aa",
      boxShadow: "0 0 6px #00d4aa",
      animation: "pulse 2s ease-in-out infinite",
    },
  
    headerTitle: {
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "#7dd3fc",
    },
  
    headerComponent: {
      marginLeft: "auto",
      fontSize: 10,
      color: "#475569",
      letterSpacing: "0.08em",
    },
  
    messages: {
      flex: 1,
      overflowY: "auto",
      padding: "16px",
      display: "flex",
      flexDirection: "column",
      gap: "14px",
    },
  
    emptyState: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "12px",
      color: "#334155",
      padding: "32px",
      textAlign: "center",
    },
  
    emptyIcon: {
      fontSize: 32,
      marginBottom: 4,
    },
  
    emptyTitle: {
      fontSize: 12,
      fontWeight: 600,
      color: "#475569",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
    },
  
    emptyText: {
      fontSize: 11,
      lineHeight: 1.6,
      color: "#334155",
    },
  
    suggestions: {
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      width: "100%",
      maxWidth: 320,
      marginTop: 8,
    },
  
    suggestion: {
      padding: "7px 12px",
      background: "#1e2535",
      border: "1px solid #2d3748",
      borderRadius: 6,
      fontSize: 11,
      color: "#7dd3fc",
      cursor: "pointer",
      textAlign: "left",
      transition: "all 0.15s",
      letterSpacing: "0.02em",
    },
  
    messageWrapper: {
      display: "flex",
      flexDirection: "column",
      gap: "4px",
    },
  
    messageLabel: {
      fontSize: 9,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "#475569",
      fontWeight: 600,
    },
  
    messageLabelAI: {
      color: "#00d4aa",
    },
  
    messageUser: {
      alignSelf: "flex-end",
      maxWidth: "80%",
      background: "#1e3a5f",
      border: "1px solid #1e4976",
      borderRadius: "10px 10px 2px 10px",
      padding: "9px 13px",
      fontSize: 12,
      lineHeight: 1.5,
      color: "#bae6fd",
    },
  
    messageAI: {
      alignSelf: "flex-start",
      maxWidth: "92%",
      background: "#131926",
      border: "1px solid #1e2535",
      borderRadius: "2px 10px 10px 10px",
      padding: "9px 13px",
      fontSize: 12,
      lineHeight: 1.7,
      color: "#cbd5e1",
      whiteSpace: "pre-wrap",
    },
  
    codeBlock: {
      background: "#0a0d14",
      border: "1px solid #1e2535",
      borderRadius: 6,
      padding: "10px 12px",
      fontSize: 11,
      marginTop: 8,
      overflowX: "auto",
      color: "#a5f3fc",
    },
  
    thinkingWrapper: {
      alignSelf: "flex-start",
      display: "flex",
      gap: 5,
      padding: "10px 14px",
      background: "#131926",
      border: "1px solid #1e2535",
      borderRadius: "2px 10px 10px 10px",
    },
  
    thinkingDot: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: "#00d4aa",
      animation: "bounce 1.2s ease-in-out infinite",
    },
  
    inputArea: {
      padding: "12px 16px",
      borderTop: "1px solid #1e2535",
      display: "flex",
      gap: "8px",
      background: "#0a0d14",
    },
  
    input: {
      flex: 1,
      background: "#1e2535",
      border: "1px solid #2d3748",
      borderRadius: 8,
      padding: "8px 12px",
      fontSize: 12,
      color: "#e2e8f0",
      outline: "none",
      fontFamily: "inherit",
      resize: "none",
      lineHeight: 1.5,
    },
  
    sendButton: {
      width: 36,
      height: 36,
      borderRadius: 8,
      background: "#0e7490",
      border: "none",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      alignSelf: "flex-end",
    },
  };
  
  export const globalCSS = `
    @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&display=swap');
  
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.4; }
    }
  
    @keyframes bounce {
      0%, 80%, 100% { transform: translateY(0); }
      40% { transform: translateY(-6px); }
    }
  
    .ds-suggestion:hover {
      background: #253347 !important;
      border-color: #3b82f6 !important;
    }
  
    .ds-input:focus {
      border-color: #0e7490 !important;
    }
  
    .ds-send:hover:not(:disabled) {
      background: #0891b2 !important;
    }
  
    .ds-send:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  `;