import { useState, useContext, useEffect } from "react";
import ChatContext from "./CreateChatContext";
import { useAuth } from "./AuthProvider";
import openAIService from "../services/openaiService";
import chatService from "../services/chatService";
import sessionService from "../services/sessionService";

const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]); // Store messages
  const [loading, setLoading] = useState(false); // Loading state
  const [sessionLoading, setSessionLoading] = useState(false); // Session loading state
  const [currentDocument, setCurrentDocument] = useState(null); // Current document
  const [selectedServerDocId, setSelectedServerDocId] = useState(null); // Selected server doc id
  const [errorBanner, setErrorBanner] = useState("");
  const [activeSessionId, setActiveSessionId] = useState(null);
  const { user } = useAuth();
  // API key is now handled by the server

  // Helper function to clean duplicate content within a message
  const cleanMessageContent = (text) => {
    // Ensure text is a string to avoid runtime errors (some messages may be null/undefined)
    if (text === null || text === undefined) return "";
    // Split by double newlines to identify potential duplicate sections
    const sections = String(text).split('\n\n');
    const uniqueSections = [];
    const seenSections = new Set();
    
    for (const section of sections) {
      const normalizedSection = section.trim().toLowerCase();
      if (!seenSections.has(normalizedSection) && section.trim()) {
        seenSections.add(normalizedSection);
        uniqueSections.push(section.trim());
      }
    }
    
    return uniqueSections.join('\n\n');
  };

  // Helper function to deduplicate messages
  const deduplicateMessages = (messages) => {
    const seen = new Set();
    return messages.filter(msg => {
      // Clean the message content first
      const cleanedText = cleanMessageContent(msg.text);
      
      // Create a more robust key by normalizing the text content
      const normalizedText = cleanedText
        .replace(/\s+/g, ' ') // Replace multiple spaces with single space
        .replace(/\n+/g, '\n') // Replace multiple newlines with single newline
        .trim()
        .toLowerCase();
      
      const key = `${normalizedText}-${msg.sender}`;
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    }).map(msg => ({
      ...msg,
      text: cleanMessageContent(msg.text)
    }));
  };

  // Reset chat state when user changes
  useEffect(() => {
    if (user) {
      // User logged in - reset all chat state
      setMessages([]);
      setActiveSessionId(null);
      setSelectedServerDocId(null);
      setCurrentDocument(null);
      setErrorBanner("");
    } else {
      // User logged out - clear everything
      setMessages([]);
      setActiveSessionId(null);
      setSelectedServerDocId(null);
      setCurrentDocument(null);
      setErrorBanner("");
    }
  }, [user?.id]); // Reset when user ID changes

  // Initialize OpenAI with API key
  // OpenAI initialization is now handled by the server

  // Upload document
  const uploadDocument = (document) => {
    setCurrentDocument(document);
    // Add success upload message
    setMessages(prev => deduplicateMessages([...prev, {
      text: `✅ Document "${document.metadata.fileName}" uploaded successfully! You can start asking questions about the document.`,
      sender: "system"
    }]));
  };

  // Clear document
  const clearDocument = () => {
    setCurrentDocument(null);
    setSelectedServerDocId(null);
    setMessages(prev => [...prev, {
      text: "🗑️ Document cleared. You can upload a new document.",
      sender: "system"
    }]);
  };

  // Check if message is a simple greeting
  const isGreeting = (msg) => {
    const greetingPatterns = [
      /^(hi|hello|hey|good morning|good afternoon|good evening)$/i,
      /^how are you/i,
      /^what's up/i,
      /^how's it going/i,
      /^how do you do/i,
      /^greetings/i
    ];
    return greetingPatterns.some(pattern => pattern.test(msg.trim()));
  };

  // Send message
  const sendMessage = async (message) => {

    return;

    
  };

  // Sessions helpers exposed to UI
  const startNewSession = async (name) => {
    const created = await sessionService.create(name || null, []); // Empty document_ids = use all documents
    setActiveSessionId(created.id);
    setMessages([]);
    return created;
  };

  const selectSession = async (sessionId) => {
    try {
      setSessionLoading(true);
      // Clear messages immediately to prevent duplicates
      setMessages([]);
      
      const session = await sessionService.get(sessionId);
      setActiveSessionId(session.id);
      
      // Clear any error states
      setErrorBanner("");
      
      // Derive chat window messages from session
      const mapped = (session.messages || []).map(m => ({ 
        text: m.text, 
        sender: m.role === 'user' ? 'user' : (m.role === 'assistant' ? 'ai' : 'system') 
      }));
      
      // Deduplicate messages to prevent duplicates
      const deduplicatedMessages = deduplicateMessages(mapped);
      
      console.log('Loading session:', session.id, 'with', deduplicatedMessages.length, 'messages');
      setMessages(deduplicatedMessages);
      
      // No need to set selectedServerDocId since we use all documents
      return session;
    } catch (error) {
      console.error('Error loading session:', error);
      setMessages([{ text: `❌ Error loading session: ${error.message}`, sender: "system" }]);
      setErrorBanner(`Failed to load session: ${error.message}`);
      throw error;
    } finally {
      setSessionLoading(false);
    }
  };

  const deleteSession = async (sessionId) => {
    await sessionService.remove(sessionId);
    if (activeSessionId === sessionId) {
      setActiveSessionId(null);
      setMessages([]);
    }
  };

  const clearMessages = async (sessionId) => {
    if (!sessionId) return;
    
    try {
      await sessionService.clearMessages(sessionId);
      // Clear local messages if this is the active session
      if (activeSessionId === sessionId) {
        setMessages([]);
      }
    } catch (error) {
      console.error('Error clearing messages:', error);
      setErrorBanner(`Failed to clear messages: ${error.message}`);
      setTimeout(() => setErrorBanner(""), 5000);
    }
  };

  // Legacy function for compatibility
  const receiveMessage = (message) => {
    setMessages(prevMessages => deduplicateMessages([...prevMessages, { text: message, sender: "ai" }]));
  };

  // Provide values and functions to the entire application
  return (
    <ChatContext.Provider value={{ 
      messages, 
      loading, 
      sessionLoading,
      currentDocument,
      selectedServerDocId,
      activeSessionId,
      sendMessage, 
      receiveMessage, 
      uploadDocument,
      clearDocument,
      setSelectedServerDocId,
      errorBanner,
      startNewSession,
      selectSession,
      deleteSession,
      clearMessages,
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export default ChatProvider;
