import { useEffect, useRef, useState } from 'react';
import {
  Send,
  RotateCcw,
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronRight,
  AlertCircle,
} from 'lucide-react';
import { COLLEGE_INFO, FAQ_CATEGORIES } from '../data/collegeData';
import { FormattedMessage } from './FormattedMessage';
import { ImageWithFallback } from './ImageWithFallback';
import type { ActiveTab } from './Header';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface ChatWorkspaceProps {
  messages: ChatMessage[];
  isLoading: boolean;
  errorMessage: string | null;
  onSendMessage: (text: string) => void;
  onRetryLast: () => void;
  onClearChat: () => void;
  onNavigate: (tab: ActiveTab) => void;
}

const TOPIC_SHORTCUTS: { label: string; prompt: string; tab?: ActiveTab }[] = [
  { label: 'Courses Offered', prompt: 'What engineering branches are offered and what do they cover?' },
  { label: 'Admission Process', prompt: 'Explain the admission procedure and eligibility requirements.' },
  { label: 'Fee Structure', prompt: 'Show me the sample annual fee structure for all branches.' },
  { label: 'Campus Facilities', prompt: 'Tell me about laboratories, library, hostel, and transport facilities.' },
  { label: 'Exams & Events', prompt: 'What is the exam pattern, academic schedule, and annual events?' },
  { label: 'Contact Support', prompt: 'Give me the college address, phone numbers, and department contacts.' },
];

export function ChatWorkspace({
  messages,
  isLoading,
  errorMessage,
  onSendMessage,
  onRetryLast,
  onClearChat,
  onNavigate,
}: ChatWorkspaceProps) {
  const [input, setInput] = useState('');
  const [expandedCategory, setExpandedCategory] = useState<string>(FAQ_CATEGORIES[0].category);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isLoading, errorMessage]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    setInput('');
    onSendMessage(trimmed);
    textareaRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      {/* Compact Hero Strip */}
      <section className="relative rounded-2xl overflow-hidden bg-[#1E3A8A] mb-6 lg:mb-8">
        <div className="h-[190px] sm:h-[220px] w-full relative">
          <ImageWithFallback
            src="/src/assets/images/campus_hero_1798601884769.jpg"
            alt="Apex Institute of Engineering and Technology campus exterior"
            fallbackTitle="Apex Institute Campus"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#1E3A8A]/75 to-[#1E3A8A]/35" />
          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 max-w-2xl">
            <p className="text-xs font-medium text-blue-200 mb-1.5 tracking-wide">
              {COLLEGE_INFO.tagline} · {COLLEGE_INFO.sampleNotice}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-tight text-balance">
              {COLLEGE_INFO.name}
            </h1>
            <p className="text-sm text-blue-100 mt-2 max-w-xl leading-relaxed">
              Ask our AI enquiry assistant about CSE, ECE, EEE, Civil, and Mechanical programs, admissions, annual fees, campus life, or department contacts.
            </p>
          </div>
        </div>
      </section>

      {/* Main Two-Zone Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left / Primary Zone: Chatbot Interface */}
        <section
          aria-label="College enquiry chatbot"
          className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl flex flex-col h-[600px] sm:h-[640px] overflow-hidden"
        >
          {/* Chat Panel Header */}
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4 bg-white">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-[#1D4ED8] text-white flex items-center justify-center shrink-0">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 truncate">
                  College Enquiry Assistant
                </h2>
                <p className="text-xs text-slate-500 truncate">
                  Powered by AI · Sample college handbook data
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClearChat}
              disabled={messages.length <= 1 && !errorMessage}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              New Chat
            </button>
          </div>

          {/* Quick Topic Buttons Row */}
          <div className="px-5 py-2.5 bg-[#F8FAFC] border-b border-slate-200 flex items-center gap-2 overflow-x-auto">
            {TOPIC_SHORTCUTS.map((topic) => (
              <button
                key={topic.label}
                type="button"
                disabled={isLoading}
                onClick={() => onSendMessage(topic.prompt)}
                className="px-3 py-1.5 text-xs font-medium text-[#1E3A8A] bg-white border border-blue-200 hover:bg-blue-50 hover:border-blue-300 disabled:opacity-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {topic.label}
              </button>
            ))}
          </div>

          {/* Message Feed */}
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5 bg-[#F8FAFC] chat-scroll">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col animate-message-in ${
                    isUser ? 'items-end' : 'items-start'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1 px-1 text-xs text-slate-500">
                    <span className="font-medium text-slate-600">
                      {isUser ? 'You' : 'Apex Assistant'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{msg.timestamp}</span>
                  </div>
                  <div
                    className={`max-w-[90%] sm:max-w-[82%] rounded-2xl px-4 py-3 ${
                      isUser
                        ? 'bg-[#1D4ED8] text-white rounded-tr-sm'
                        : 'bg-white border border-slate-200 text-slate-800 rounded-tl-sm'
                    }`}
                  >
                    {isUser ? (
                      <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    ) : (
                      <FormattedMessage text={msg.content} />
                    )}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex flex-col items-start animate-message-in">
                <div className="flex items-center gap-2 mb-1 px-1 text-xs text-slate-500">
                  <span className="font-medium text-slate-600">Apex Assistant</span>
                  <span aria-hidden="true">·</span>
                  <span>Replying</span>
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3.5">
                  <div className="flex items-center gap-1.5" aria-label="Thinking">
                    <span className="w-2 h-2 rounded-full bg-[#1D4ED8]/70 animate-bounce [animation-delay:0ms]" />
                    <span className="w-2 h-2 rounded-full bg-[#1D4ED8]/70 animate-bounce [animation-delay:150ms]" />
                    <span className="w-2 h-2 rounded-full bg-[#1D4ED8]/70 animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start justify-between gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-800"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
                <button
                  type="button"
                  onClick={onRetryLast}
                  className="text-xs font-semibold text-red-700 hover:text-red-900 underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Retry
                </button>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-4 bg-white border-t border-slate-200"
          >
            <div className="flex items-end gap-2.5">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                placeholder="Ask about CSE fees, hostel rooms, admission dates, or bus routes..."
                aria-label="Type your college enquiry"
                disabled={isLoading}
                className="flex-1 resize-none rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm sm:text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 max-h-32"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[#1D4ED8] text-white text-sm font-medium hover:bg-[#1E40AF] disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                <Send className="w-4 h-4" />
                <span>Send</span>
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-2">
              Press Enter to send, Shift + Enter for a new line. Responses use clearly labeled sample college data.
            </p>
          </form>
        </section>

        {/* Right Zone: FAQs & Quick College Info */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Frequently Asked Questions */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <h2 className="font-display text-base font-semibold text-slate-900 mb-1">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Select any question to ask the assistant instantly.
            </p>

            <div className="divide-y divide-slate-100">
              {FAQ_CATEGORIES.map((group) => {
                const isOpen = expandedCategory === group.category;
                return (
                  <div key={group.category} className="py-2.5 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedCategory(isOpen ? '' : group.category)
                      }
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-2 text-left text-sm font-semibold text-slate-800 hover:text-[#1D4ED8] py-1 transition-colors cursor-pointer"
                    >
                      <span>{group.category}</span>
                      <ChevronRight
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-90 text-[#1D4ED8]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="mt-2 space-y-1.5">
                        {group.questions.map((question) => (
                          <button
                            key={question}
                            type="button"
                            disabled={isLoading}
                            onClick={() => onSendMessage(question)}
                            className="w-full text-left px-3 py-2 rounded-lg text-[13px] leading-snug text-slate-700 bg-[#F8FAFC] hover:bg-blue-50 hover:text-[#1D4ED8] disabled:opacity-50 transition-colors cursor-pointer"
                          >
                            {question}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick College Contact Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="font-display text-base font-semibold text-slate-900">
                College Contact Details
              </h2>
              <span className="text-xs text-slate-500">Sample</span>
            </div>

            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                <p className="leading-snug">{COLLEGE_INFO.address}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                <span className="font-mono text-[13px] tabular-nums">{COLLEGE_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                <span className="text-[13px] break-all">{COLLEGE_INFO.admissionsEmail}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                <p className="text-[13px] leading-snug">{COLLEGE_INFO.officeHours}</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onNavigate('fees')}
                className="text-xs font-medium text-[#1D4ED8] hover:text-[#1E3A8A] transition-colors cursor-pointer"
              >
                View Fee Table
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-xs font-medium text-[#1D4ED8] hover:text-[#1E3A8A] transition-colors cursor-pointer"
              >
                Full Directory
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
