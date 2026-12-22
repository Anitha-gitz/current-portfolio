
import { useState, type FormEvent } from "react";
import {
  Bot,
  X,
  Send,
  MessageCircle,
  Sparkles,
  Loader2,
} from "lucide-react";
import { sendChatMessage } from "../services/chatApi";
import "./Chatbot.css";

interface Message {
  role: "user" | "assistant";
  text: string;
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hi! I'm Anitha's AI assistant. Ask me about her experience, skills, projects, or education.",
    },
  ]);

  const suggestedQuestions = [
    "Tell me about Anitha's experience",
    "What technologies does she work with?",
    "Show me her projects",
  ];

  const handleSend = async (text?: string) => {
    const userMessage = (text ?? input).trim();

    if (!userMessage || isLoading) return;

    setInput("");
    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage },
    ]);
    setIsLoading(true);

    try {
      const reply = await sendChatMessage(userMessage);

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: reply },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            error instanceof Error
              ? error.message
              : "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void handleSend();
  };

  return (
    <div className="chatbot-widget">
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-avatar">
                <Bot size={20} />
              </div>

              <div>
                <h3>Anitha's AI Assistant</h3>
                <span>
                  <span className="chatbot-status-dot" />
                  Online · Powered by Gemini
                </span>
              </div>
            </div>

            <button
              type="button"
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              <X size={19} />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`chatbot-message ${message.role}`}
              >
                {message.role === "assistant" && (
                  <div className="chatbot-message-avatar">
                    <Sparkles size={14} />
                  </div>
                )}

                <div className="chatbot-message-content">
                  {message.text}
                </div>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="chatbot-suggestions">
                <p>Suggested questions</p>

                {suggestedQuestions.map((question) => (
                  <button
                    type="button"
                    key={question}
                    onClick={() => void handleSend(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            {isLoading && (
              <div className="chatbot-message assistant">
                <div className="chatbot-message-avatar">
                  <Sparkles size={14} />
                </div>

                <div className="chatbot-typing">
                  <Loader2 size={15} className="chatbot-loader" />
                  Thinking...
                </div>
              </div>
            )}
          </div>

          <form className="chatbot-input-area" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask me anything about Anitha..."
              disabled={isLoading}
              maxLength={2000}
            />

            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
            >
              <Send size={17} />
            </button>
          </form>

          <div className="chatbot-footer">
            AI responses are based on Anitha's portfolio.
          </div>
        </div>
      )}

      <button
        type="button"
        className={`chatbot-toggle ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? <X size={23} /> : <MessageCircle size={23} />}
      </button>
    </div>
  );
};

export default Chatbot;
