import React, { useEffect, useRef, useState } from 'react';
import { Bot, Loader2, Send, Sparkles, X } from 'lucide-react';
import { apiRequest } from '../services/api';

interface AuditOption {
  id: string;
  targetUrl: string;
  status: string;
  overallScore: number | null;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const QUICK_PROMPTS = [
  'Top 3 fixes to boost my score',
  'Write better Title & Meta tags',
  'Summarize audit for my client email',
  'Why is my Performance score low?',
];

export const AiAuditCopilot: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [audits, setAudits] = useState<AuditOption[]>([]);
  const [selectedAuditId, setSelectedAuditId] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        'Hi! I am your **WebGuardPulse AI Copilot**. Pick an audited website above or ask me how to fix your SEO, Core Web Vitals, broken links, or accessibility issues.',
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    apiRequest<{ audits: AuditOption[] }>('/audits')
      .then((res) => {
        const completed = res.audits.filter((a) => a.status === 'COMPLETED');
        setAudits(completed);
        if (!selectedAuditId && completed.length > 0) {
          setSelectedAuditId(completed[0].id);
        }
      })
      .catch(() => {});
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || sending) return;

    const nextHistory: ChatMessage[] = [...messages, { role: 'user', content: trimmed }];
    setMessages(nextHistory);
    setInput('');
    setSending(true);

    try {
      const res = await apiRequest<{ reply: string }>('/ai/chat', {
        method: 'POST',
        body: JSON.stringify({
          auditId: selectedAuditId || undefined,
          message: trimmed,
          history: nextHistory.slice(-8),
        }),
      });
      setMessages((prev) => [...prev, { role: 'assistant', content: res.reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            err instanceof Error
              ? `Error: ${err.message}`
              : 'Sorry, I could not analyze that request right now.',
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-violet-600 shadow-lg hover:opacity-95 transition-all print:hidden"
        >
          <Sparkles className="h-4 w-4" />
          AI Audit Copilot
        </button>
      )}

      {/* Slide-Over Chat Drawer */}
      {open && (
        <div className="fixed bottom-5 right-5 z-50 w-[360px] sm:w-[410px] max-w-[calc(100vw-2.5rem)] h-[540px] max-h-[calc(100vh-5rem)] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden print:hidden">
          {/* Header */}
          <div className="px-4 py-3 bg-[#0F172A] text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-xs font-bold">WebGuardPulse AI Copilot</div>
                <div className="text-[10px] text-slate-400">Grounded in your live audit data</div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-white"
              aria-label="Close AI Copilot"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Audit Context Selector */}
          {audits.length > 0 && (
            <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 shrink-0">
              <select
                value={selectedAuditId}
                onChange={(e) => setSelectedAuditId(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-[11px] font-medium text-slate-700 outline-none"
              >
                {audits.map((a) => (
                  <option key={a.id} value={a.id}>
                    Context: {a.targetUrl} ({a.overallScore ?? '—'}/100)
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Messages Feed */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3 text-xs">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl whitespace-pre-wrap break-words leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-xs'
                      : 'bg-slate-100 text-slate-800 rounded-bl-xs'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {sending && (
              <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600" />
                Analyzing audit findings...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* One-Click Quick Prompts */}
          <div className="px-3 py-2 border-t border-slate-100 bg-slate-50/70 flex gap-1.5 overflow-x-auto shrink-0">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                disabled={sending}
                className="px-2.5 py-1 rounded-full bg-white border border-slate-200 hover:border-blue-400 text-[11px] text-slate-700 whitespace-nowrap shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-2.5 border-t border-slate-200 bg-white flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about SEO fixes, speed, or client summary..."
              className="flex-1 px-3 py-2 bg-slate-100 rounded-xl text-xs outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              className="p-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-40"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};