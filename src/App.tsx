import { useState, useCallback, useEffect } from 'react';
import { Header, type ActiveTab } from './components/Header';
import { ChatWorkspace, type ChatMessage } from './components/ChatWorkspace';
import { CoursesView } from './components/CoursesView';
import { AdmissionsView } from './components/AdmissionsView';
import { FeesView } from './components/FeesView';
import { CampusView } from './components/CampusView';
import { ContactView } from './components/ContactView';
import { COLLEGE_INFO } from './data/collegeData';

const STORAGE_KEY = 'apex_institute_chat_v1';

function formatTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function createWelcomeMessage(): ChatMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    timestamp: formatTime(),
    content: `Welcome to **${COLLEGE_INFO.name}**! I'm your AI college enquiry assistant.

I can help students, parents, and visitors find information about:
- **College Information** — Location, campus overview, and office hours
- **Courses Offered** — CSE, ECE, EEE, Civil, and Mechanical branches
- **Admissions** — Eligibility criteria, application steps, and documents
- **Fee Structure** — Course-wise sample annual fees, hostel, and scholarships
- **Facilities** — Laboratories, central library, hostels, and transportation
- **Academics** — Exam pattern, grading, academic schedules, and events
- **Contact Support** — Department phone numbers, emails, and rooms

Type your question below or pick a quick topic above to get started. *(Note: College figures and contacts shown here are clearly labeled sample data.)*`,
  };
}

function loadSavedMessages(): ChatMessage[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [createWelcomeMessage()];
    const parsed = JSON.parse(raw) as ChatMessage[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Ignore storage read issues
  }
  return [createWelcomeMessage()];
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadSavedMessages());
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {
      // Ignore storage quota issues
    }
  }, [messages]);

  const sendMessage = useCallback(
    async (text: string, isRetry = false) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      setErrorMessage(null);
      setLastFailedPrompt(null);

      let updatedHistory: ChatMessage[] = messages;
      if (!isRetry) {
        const userMessage: ChatMessage = {
          id: `user-${Date.now()}`,
          role: 'user',
          content: trimmed,
          timestamp: formatTime(),
        };
        updatedHistory = [...messages, userMessage];
        setMessages(updatedHistory);
      }

      setIsLoading(true);

      try {
        const historyPayload = updatedHistory
          .filter((m) => m.id !== 'welcome')
          .slice(0, -1)
          .map((m) => ({ role: m.role, content: m.content }));

        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: trimmed,
            history: historyPayload,
          }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(
            data.error || 'Could not get a response from the AI assistant. Please try again.'
          );
        }

        const assistantMessage: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: data.reply,
          timestamp: formatTime(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch (err: unknown) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Network error. Please check your connection and try again.';
        setErrorMessage(msg);
        setLastFailedPrompt(trimmed);
      } finally {
        setIsLoading(false);
      }
    },
    [messages]
  );

  const handleRetryLast = () => {
    if (lastFailedPrompt) {
      sendMessage(lastFailedPrompt, true);
    }
  };

  const handleClearChat = () => {
    setErrorMessage(null);
    setLastFailedPrompt(null);
    setMessages([createWelcomeMessage()]);
  };

  const handleAskFromSection = (prompt: string) => {
    setActiveTab('chat');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    void sendMessage(prompt);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header activeTab={activeTab} onSelectTab={setActiveTab} />

      <main className="flex-1">
        {activeTab === 'chat' && (
          <ChatWorkspace
            messages={messages}
            isLoading={isLoading}
            errorMessage={errorMessage}
            onSendMessage={(text) => void sendMessage(text)}
            onRetryLast={handleRetryLast}
            onClearChat={handleClearChat}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'courses' && (
          <CoursesView onAskQuestion={handleAskFromSection} />
        )}

        {activeTab === 'admissions' && (
          <AdmissionsView onAskQuestion={handleAskFromSection} />
        )}

        {activeTab === 'fees' && (
          <FeesView onAskQuestion={handleAskFromSection} />
        )}

        {activeTab === 'campus' && (
          <CampusView onAskQuestion={handleAskFromSection} />
        )}

        {activeTab === 'contact' && (
          <ContactView onAskQuestion={handleAskFromSection} />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <span className="font-semibold text-slate-700">{COLLEGE_INFO.name}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>CSE Mini-Project Demo (Sample College Data)</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveTab('chat')}
              className="hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              Chatbot
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('courses')}
              className="hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              Courses
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('fees')}
              className="hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              Fees
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('contact')}
              className="hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              Contact Support
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
