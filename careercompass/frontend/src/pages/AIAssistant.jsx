import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Sparkles, 
  Send, 
  Plus, 
  MessageSquare, 
  Trash2, 
  Copy, 
  Check, 
  RotateCcw, 
  BookOpen, 
  Search,
  ThumbsUp,
  ThumbsDown,
  ExternalLink,
  Activity
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { 
  sendAiChatMessage, 
  getStudentConversations, 
  getConversationMessages, 
  createConversation, 
  deleteConversation, 
  getCareersCatalogue,
  checkAiHealth,
  saveResource 
} from '../services/api';
import DemoBanner from '../components/DemoBanner';

const AIAssistant = () => {
  const { user } = useAuth();
  const location = useLocation();
  const initialMsg = location.state?.initialMessage || '';

  const studentId = user?.id || 1;

  const [careerId, setCareerId] = useState('general');
  const [careersList, setCareersList] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [geminiHealth, setGeminiHealth] = useState({ isApiKeyConfigured: false, status: 'CHECKING' });

  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: "Hello! I am your AI Assistant powered by Google Gemini. Ask me ANYTHING about science, technology, math, programming, general knowledge, writing, or career preparation!",
      resources: [],
    },
  ]);

  const [copiedCodeIdx, setCopiedCodeIdx] = useState(null);
  const [copiedMsgIdx, setCopiedMsgIdx] = useState(null);
  const [feedbackState, setFeedbackState] = useState({});
  const [savedResourceUrls, setSavedResourceUrls] = useState([]);

  const chatEndRef = useRef(null);

  const generalSuggestionChips = [
    'Data Analyst roles in jobs',
    'What is photosynthesis?',
    'Write a Java program to check palindrome',
    'What is the capital of Japan?',
    'Explain difference between RAM and ROM',
    'Tell me a short story',
  ];

  useEffect(() => {
    checkAiHealth().then(setGeminiHealth);
    getCareersCatalogue().then((list) => {
      setCareersList([
        { careerId: 'general', title: 'General Q&A (All Knowledge)' },
        ...list
      ]);
    });
    loadConversations();
  }, [studentId]);

  const loadConversations = async () => {
    const list = await getStudentConversations(studentId);
    setConversations(list || []);
    if (list && list.length > 0 && !activeConversationId) {
      handleSelectConversation(list[0].id);
    }
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    if (initialMsg && typeof initialMsg === 'string' && initialMsg.trim()) {
      executeSendMessage(initialMsg);
    }
  }, [initialMsg]);

  const handleSelectConversation = async (convId) => {
    setActiveConversationId(convId);
    setLoading(true);
    const history = await getConversationMessages(convId);
    if (history && history.length > 0) {
      setMessages(history.map((m) => ({
        id: m.id,
        sender: m.sender,
        text: m.text,
      })));
    } else {
      setMessages([
        {
          id: Date.now(),
          sender: 'ai',
          text: "Hello! Ask me any general or technical question across any subject.",
        },
      ]);
    }
    setLoading(false);
  };

  const handleNewChat = async () => {
    const newConv = await createConversation(studentId, careerId, 'New Chat');
    setConversations((prev) => [newConv, ...prev]);
    setActiveConversationId(newConv.id);
    setMessages([
      {
        id: Date.now(),
        sender: 'ai',
        text: "Started a new conversation! What would you like to explore or solve today?",
      },
    ]);
  };

  const handleDeleteChat = async (e, convId) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (window.confirm('Delete this conversation history?')) {
      await deleteConversation(convId);
      const updated = conversations.filter((c) => c.id !== convId);
      setConversations(updated);
      if (activeConversationId === convId) {
        if (updated.length > 0) {
          handleSelectConversation(updated[0].id);
        } else {
          handleNewChat();
        }
      }
    }
  };

  // Pure string message sending function (NO Event parameter confusion)
  const executeSendMessage = async (textString) => {
    if (typeof textString !== 'string' || !textString.trim() || loading) {
      return;
    }

    const cleanText = textString.trim();
    setInputMessage('');

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: cleanText,
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const response = await sendAiChatMessage(cleanText, activeConversationId, careerId, studentId);
      
      const answerText = (response && response.answer) 
        ? (typeof response.answer === 'string' ? response.answer : JSON.stringify(response.answer))
        : "⚠️ No text response received from AI backend.";

      const aiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        text: answerText,
        resources: (response && response.resources) ? response.resources : [],
      };

      setMessages((prev) => [...prev, aiMsg]);
      loadConversations();
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: "⚠️ Unable to retrieve AI response. Please check backend connection.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Form submit handler with strict preventDefault
  const handleFormSubmit = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    executeSendMessage(inputMessage);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      e.stopPropagation();
      executeSendMessage(inputMessage);
    }
  };

  const handleRegenerate = async () => {
    const lastUserMsg = [...messages].reverse().find((m) => m.sender === 'user');
    if (lastUserMsg && lastUserMsg.text) {
      executeSendMessage(lastUserMsg.text);
    }
  };

  const copyToClipboard = (text, idx, isCode = false) => {
    navigator.clipboard.writeText(text);
    if (isCode) {
      setCopiedCodeIdx(idx);
      setTimeout(() => setCopiedCodeIdx(null), 2000);
    } else {
      setCopiedMsgIdx(idx);
      setTimeout(() => setCopiedMsgIdx(null), 2000);
    }
  };

  const handleFeedback = (msgIdx, type) => {
    setFeedbackState((prev) => ({ ...prev, [msgIdx]: type }));
  };

  const handleSaveResource = async (resItem) => {
    await saveResource(resItem);
    setSavedResourceUrls((prev) => [...prev, resItem.url]);
  };

  // Advanced Markdown & Code & Table Renderer
  const renderFormattedMessage = (rawText, msgIdx) => {
    if (rawText === null || rawText === undefined) return null;
    const text = typeof rawText === 'string' ? rawText : String(rawText);

    try {
      const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = codeBlockRegex.exec(text)) !== null) {
        if (match.index > lastIndex) {
          parts.push({ type: 'text', content: text.substring(lastIndex, match.index) });
        }
        parts.push({
          type: 'code',
          language: match[1] || 'code',
          content: match[2] ? match[2].trim() : '',
        });
        lastIndex = match.index + match[0].length;
      }

      if (lastIndex < text.length) {
        parts.push({ type: 'text', content: text.substring(lastIndex) });
      }

      if (parts.length === 0) {
        parts.push({ type: 'text', content: text });
      }

      return parts.map((part, pIdx) => {
        if (part.type === 'code') {
          const codeKey = `${msgIdx}-${pIdx}`;
          const isCopied = copiedCodeIdx === codeKey;

          return (
            <div key={pIdx} className="my-3 rounded-xl overflow-hidden border border-slate-800 bg-slate-900 text-slate-100 text-xs font-mono">
              <div className="bg-slate-800 px-4 py-1.5 flex items-center justify-between text-[11px] text-slate-400">
                <span className="uppercase font-semibold">{part.language}</span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(part.content, codeKey, true)}
                  className="hover:text-white flex items-center space-x-1"
                >
                  {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{isCopied ? 'Copied' : 'Copy Code'}</span>
                </button>
              </div>
              <pre className="p-4 overflow-x-auto font-mono leading-relaxed selection:bg-indigo-500/30">
                <code>{part.content}</code>
              </pre>
            </div>
          );
        }

        const contentStr = part.content || '';
        const lines = contentStr.split('\n');
        const elements = [];
        let inTable = false;
        let tableHeader = [];
        let tableRows = [];

        lines.forEach((line, lIdx) => {
          if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
            if (!inTable) {
              inTable = true;
              tableHeader = line.split('|').map((s) => s.trim()).filter(Boolean);
            } else if (line.includes('---')) {
              // divider
            } else {
              tableRows.push(line.split('|').map((s) => s.trim()).filter(Boolean));
            }
          } else {
            if (inTable) {
              elements.push(
                <div key={`table-${lIdx}`} className="my-3 overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-xs text-left text-slate-700">
                    <thead className="bg-slate-100 font-bold border-b border-slate-200 text-navy-DARK">
                      <tr>
                        {tableHeader.map((h, hIdx) => (
                          <th key={hIdx} className="px-3 py-2 border-r last:border-r-0 border-slate-200">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tableRows.map((row, rIdx) => (
                        <tr key={rIdx} className="border-b last:border-b-0 border-slate-100 hover:bg-slate-50">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-3 py-2 border-r last:border-r-0 border-slate-100">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
              inTable = false;
              tableHeader = [];
              tableRows = [];
            }

            if (line.trim()) {
              elements.push(
                <p key={`line-${lIdx}`} className="leading-relaxed my-1">
                  {line}
                </p>
              );
            }
          }
        });

        if (inTable) {
          elements.push(
            <div key={`table-end`} className="my-3 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-xs text-left text-slate-700">
                <thead className="bg-slate-100 font-bold border-b border-slate-200 text-navy-DARK">
                  <tr>
                    {tableHeader.map((h, hIdx) => (
                      <th key={hIdx} className="px-3 py-2 border-r last:border-r-0 border-slate-200">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tableRows.map((row, rIdx) => (
                    <tr key={rIdx} className="border-b last:border-b-0 border-slate-100 hover:bg-slate-50">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3 py-2 border-r last:border-r-0 border-slate-100">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        return <div key={pIdx}>{elements}</div>;
      });
    } catch (err) {
      return <p className="whitespace-pre-line leading-relaxed">{text}</p>;
    }
  };

  const filteredConversations = conversations.filter((c) =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12">
      <DemoBanner />

      {/* Main ChatGPT-like Container */}
      <div className="bg-white rounded-card border border-slate-200 shadow-md min-h-[680px] flex flex-col md:flex-row overflow-hidden">
        {/* LEFT SIDEBAR: CONVERSATION HISTORY */}
        <div className="w-full md:w-72 bg-slate-50 border-r border-slate-200 flex flex-col justify-between">
          <div className="p-4 space-y-3">
            <button
              type="button"
              onClick={handleNewChat}
              className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-btn text-xs font-bold shadow transition-colors flex items-center justify-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>New Chat</span>
            </button>

            {/* Search conversations */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white text-navy-DARK focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            {/* Recent Conversations List */}
            <div className="space-y-1 max-h-[460px] overflow-y-auto">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block px-2 pt-2">
                Recent Conversations
              </span>

              {filteredConversations.length === 0 ? (
                <p className="text-[11px] text-slate-400 px-2 py-4 text-center">No chat history found.</p>
              ) : (
                filteredConversations.map((c) => {
                  const isActive = c.id === activeConversationId;
                  return (
                    <div
                      key={c.id}
                      onClick={() => handleSelectConversation(c.id)}
                      className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer text-xs font-semibold transition-all group ${
                        isActive
                          ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold'
                          : 'text-slate-600 hover:bg-slate-200/60'
                      }`}
                    >
                      <div className="flex items-center space-x-2 truncate pr-2">
                        <MessageSquare className="w-3.5 h-3.5 flex-shrink-0" />
                        <span className="truncate">{c.title}</span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => handleDeleteChat(e, c.id)}
                        className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-600 p-1 rounded transition-opacity"
                        title="Delete conversation"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* RIGHT MAIN CHAT AREA */}
        <div className="flex-1 flex flex-col justify-between bg-white min-w-0">
          {/* Header Bar */}
          <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
            <div className="flex items-center space-x-3">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span className="text-xs font-bold text-navy-DARK">
                Google Gemini General-Purpose AI Assistant
              </span>

              {/* Gemini Health Badge */}
              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border flex items-center space-x-1 ${
                geminiHealth.isApiKeyConfigured
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-amber-50 text-amber-800 border-amber-200'
              }`}>
                <Activity className="w-3 h-3" />
                <span>{geminiHealth.isApiKeyConfigured ? 'Gemini API Configured' : 'Demo Key Mode'}</span>
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold text-slate-500 hidden sm:inline">Context Mode:</span>
              <select
                value={careerId}
                onChange={(e) => setCareerId(e.target.value)}
                className="text-xs font-bold text-indigo-700 bg-white border border-slate-200 px-2.5 py-1 rounded-lg focus:outline-none cursor-pointer"
              >
                {careersList.map((c) => (
                  <option key={c.careerId} value={c.careerId}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Messages List Area */}
          <div className="p-4 md:p-6 flex-1 overflow-y-auto max-h-[500px] space-y-6">
            {/* Suggested General Knowledge Prompt Chips */}
            {messages.length <= 1 && (
              <div className="space-y-3 p-4 bg-purple-50/50 rounded-2xl border border-purple-100">
                <span className="text-xs font-bold text-purple-900 block">
                  Try asking any question across any subject:
                </span>
                <div className="flex flex-wrap gap-2">
                  {generalSuggestionChips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => executeSendMessage(chip)}
                      className="text-xs bg-white text-slate-700 hover:text-purple-700 px-3 py-1.5 rounded-full border border-slate-200 hover:border-purple-200 transition-all shadow-sm font-medium"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, mIdx) => (
              <div
                key={msg.id || mIdx}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-2xl rounded-2xl p-4 md:p-5 space-y-3 ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600 text-white text-xs md:text-sm'
                      : 'bg-slate-50 border border-slate-200 text-navy-DARK text-xs md:text-sm space-y-3'
                  }`}
                >
                  {/* Sender Badge */}
                  {msg.sender === 'ai' && (
                    <div className="flex items-center justify-between border-b border-slate-200/60 pb-2">
                      <span className="text-xs font-bold text-purple-700 flex items-center space-x-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Google Gemini AI</span>
                      </span>

                      <div className="flex items-center space-x-2 text-slate-400">
                        <button
                          type="button"
                          onClick={() => copyToClipboard(msg.text, mIdx)}
                          className="hover:text-slate-600 flex items-center space-x-1 text-[11px]"
                          title="Copy response"
                        >
                          {copiedMsgIdx === mIdx ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedMsgIdx === mIdx ? 'Copied' : 'Copy'}</span>
                        </button>

                        {mIdx === messages.length - 1 && (
                          <button
                            type="button"
                            onClick={handleRegenerate}
                            className="hover:text-slate-600 flex items-center space-x-1 text-[11px]"
                            title="Regenerate response"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleFeedback(mIdx, 'up')}
                          className={`hover:text-indigo-600 ${feedbackState[mIdx] === 'up' ? 'text-indigo-600' : ''}`}
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleFeedback(mIdx, 'down')}
                          className={`hover:text-rose-600 ${feedbackState[mIdx] === 'down' ? 'text-rose-600' : ''}`}
                        >
                          <ThumbsDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Formatted Text Content */}
                  <div className="space-y-2">
                    {renderFormattedMessage(msg.text, mIdx)}
                  </div>

                  {/* Verified Resources if returned */}
                  {msg.resources && msg.resources.length > 0 && (
                    <div className="space-y-3 pt-3 border-t border-slate-200/60">
                      <h4 className="text-xs font-bold text-navy-DARK uppercase tracking-wider flex items-center space-x-1.5">
                        <BookOpen className="w-4 h-4 text-indigo-600" />
                        <span>Recommended Learning Resources</span>
                      </h4>

                      <div className="grid grid-cols-1 gap-2.5">
                        {msg.resources.map((res, rIdx) => {
                          const isSaved = savedResourceUrls.includes(res.url);

                          return (
                            <div key={rIdx} className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm hover:border-indigo-300 transition-all space-y-1.5">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center space-x-2">
                                  <a
                                    href={res.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-bold text-xs text-indigo-700 hover:underline flex items-center gap-1"
                                  >
                                    <span>{res.title}</span>
                                    <ExternalLink className="w-3 h-3" />
                                  </a>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => handleSaveResource(res)}
                                  disabled={isSaved}
                                  className={`px-2.5 py-1 rounded-md text-[10px] font-bold border transition-colors ${
                                    isSaved
                                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-slate-200'
                                  }`}
                                >
                                  {isSaved ? 'Saved ✓' : 'Save'}
                                </button>
                              </div>

                              <p className="text-[11px] text-slate-600 leading-relaxed">{res.description}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center space-x-2 text-xs text-slate-500">
                  <Sparkles className="w-4 h-4 text-purple-600 animate-spin" />
                  <span>Google Gemini is generating response...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Bottom Multiline Input Box */}
          <div className="p-4 border-t border-slate-200 bg-slate-50/50">
            <form onSubmit={handleFormSubmit} className="flex items-end space-x-2">
              <textarea
                rows="2"
                placeholder="Ask Google Gemini anything... (Data Analyst roles, Photosynthesis, Palindrome Java code, RAM vs ROM...)"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 px-3.5 py-2.5 rounded-btn border border-slate-200 text-xs text-navy-DARK focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white resize-none"
              />
              <button
                type="button"
                onClick={handleFormSubmit}
                disabled={loading || !inputMessage.trim()}
                className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-btn text-xs font-bold shadow flex items-center space-x-1.5 transition-colors"
              >
                <span>Send</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
