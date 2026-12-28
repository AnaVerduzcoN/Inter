import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Inbox,
  Star,
  Send,
  FileText,
  Archive,
  Trash2,
  Sparkles,
  Search,
  Reply,
  Forward,
  MoreHorizontal,
  Paperclip,
  X,
  CheckCircle2,
} from 'lucide-react';

interface EmailMessage {
  id: string;
  sender: string;
  senderInitial: string;
  avatarGradient: string;
  time: string;
  subject: string;
  preview: string;
  unread: boolean;
  label: 'Work' | 'Personal' | 'Travel' | 'Finance';
  summary: string;
  paragraphs: string[];
  signoff: string;
  attachment?: string;
}

const initialMessages: EmailMessage[] = [
  {
    id: 'msg-1',
    sender: 'Linear',
    senderInitial: 'L',
    avatarGradient: 'from-[#00d2ff] to-[#0B2551]',
    time: '9:41 AM',
    subject: 'Weekly product digest',
    preview: 'Your team shipped 23 issues this week...',
    unread: true,
    label: 'Work',
    summary:
      'Your team closed 23 issues, merged 14 PRs, and shipped 2 features. Top contributor: Marcus. No action needed.',
    paragraphs: [
      'Hi team,',
      'Here is your weekly digest of everything happening across your projects. This was a strong week with significant progress on the Q3 roadmap.',
      'Twenty-three issues were closed, fourteen pull requests were merged, and two customer-facing features went out. The velocity trend continues to climb.',
      'Let me know if you would like a deeper breakdown by project or contributor.',
    ],
    signoff: '— The Linear team',
    attachment: 'digest-may-6.pdf',
  },
  {
    id: 'msg-2',
    sender: 'Sophia Chen',
    senderInitial: 'S',
    avatarGradient: 'from-[#A4F4FD] to-[#3D81E3]',
    time: '8:12 AM',
    subject: 'Re: Q3 roadmap review',
    preview: 'Thanks for sending the deck over. I had a few thoughts...',
    unread: true,
    label: 'Work',
    summary:
      'Sophia reviewed the Q3 roadmap slide deck. Recommends shifting mobile push to sprint 14 and aligning with design team before Friday.',
    paragraphs: [
      'Thanks for sending the deck over. I had a few thoughts on the timeline.',
      'Overall the scope looks great, but let us move mobile push to Sprint 14 so design has sufficient buffer. Marcus agreed this minimizes risk.',
      'Are you available tomorrow at 2:00 PM for a quick 15-minute sync to finalize the executive summary?',
    ],
    signoff: 'Best, Sophia',
    attachment: 'roadmap-annotations-v2.pdf',
  },
  {
    id: 'msg-3',
    sender: 'Figma',
    senderInitial: 'F',
    avatarGradient: 'from-[#f59e0b] to-[#b45309]',
    time: 'Yesterday',
    subject: 'Marcus commented on your file',
    preview: 'Love the new direction on the landing hero.',
    unread: false,
    label: 'Design' as any,
    summary:
      'Marcus left 2 comments on Aura Landing V3. Approved glass treatment and suggested checking contrast on mobile breakpoints.',
    paragraphs: [
      'Marcus commented on "Aura Web — Landing page v3":',
      '"Love the new direction on the landing hero! The liquid-glass effect gives it incredible depth without sacrificing legibility."',
      'Click below to view the comment thread in Figma.',
    ],
    signoff: '— Figma Notifications',
  },
  {
    id: 'msg-4',
    sender: 'Stripe',
    senderInitial: 'S',
    avatarGradient: 'from-[#10b981] to-[#065f46]',
    time: 'Yesterday',
    subject: 'Payout of $12,480.00 sent',
    preview: 'Your payout is on its way to your bank...',
    unread: false,
    label: 'Finance',
    summary:
      'Automatic scheduled payout of $12,480.00 initiated to your Silicon Valley Bank business checking ending in ••4091. Expected arrival: May 7.',
    paragraphs: [
      'Your payout of $12,480.00 is currently processing and has been initiated to your designated business checking account.',
      'Funds are expected to arrive within 1–2 business days depending on bank clearance times.',
      'You can download the itemized batch statement anytime from your dashboard.',
    ],
    signoff: '— Stripe Financial Services',
    attachment: 'payout-statement-12480.pdf',
  },
  {
    id: 'msg-5',
    sender: 'Vercel',
    senderInitial: 'V',
    avatarGradient: 'from-white to-[#333]',
    time: 'Mon',
    subject: 'Deployment ready for aura-web',
    preview: 'Preview is live at aura-web-g3f.vercel.app',
    unread: false,
    label: 'Work',
    summary:
      'Deployment commit c4750c0 succeeded in 32s. Edge network caches warmed across all 18 global POPs with zero errors.',
    paragraphs: [
      'Your deployment for commit c4750c0e (Production branch) has succeeded in 32s.',
      'Preview URL: https://aura-web-g3f.vercel.app',
      'All 42 end-to-end lighthouse test checks passed with a 100/100 performance score.',
    ],
    signoff: '— Vercel Bot',
  },
  {
    id: 'msg-6',
    sender: 'GitHub',
    senderInitial: 'G',
    avatarGradient: 'from-[#8b5cf6] to-[#4c1d95]',
    time: 'Mon',
    subject: '[aura/core] PR #482 approved',
    preview: 'david-lim approved your pull request.',
    unread: false,
    label: 'Work',
    summary:
      'PR #482 "Optimized AI summary streaming latency" approved by lead reviewer David Lim. Ready for squash and merge.',
    paragraphs: [
      'david-lim approved pull request #482: "Optimized AI summary streaming latency via SSE pipeline".',
      '"Clean architecture and excellent test coverage. Benchmarks show a 40% reduction in time-to-first-token."',
      'All automated CI/CD checks have completed successfully.',
    ],
    signoff: '— GitHub Notifications',
  },
];

export const InboxMockup: React.FC = () => {
  const [messages, setMessages] = useState<EmailMessage[]>(initialMessages);
  const [selectedId, setSelectedId] = useState<string>('msg-1');
  const [activeFolder, setActiveFolder] = useState<string>('Inbox');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [composeOpen, setComposeOpen] = useState(false);
  const [composePrompt, setComposePrompt] = useState('');
  const [composeState, setComposeState] = useState<'idle' | 'generating' | 'done'>('idle');
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const selectedEmail = messages.find((m) => m.id === selectedId) || messages[0];

  const filteredMessages = messages.filter(
    (m) =>
      m.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const navItems = [
    { label: 'Inbox', icon: Inbox, count: 12 },
    { label: 'Starred', icon: Star, count: 3 },
    { label: 'Sent', icon: Send },
    { label: 'Drafts', icon: FileText, count: 2 },
    { label: 'Archive', icon: Archive },
    { label: 'Trash', icon: Trash2 },
  ];

  const labelDots = [
    { name: 'Work', color: '#00d2ff' },
    { name: 'Personal', color: '#A4F4FD' },
    { name: 'Travel', color: '#f59e0b' },
    { name: 'Finance', color: '#10b981' },
  ];

  const triggerActionFeedback = (text: string) => {
    setActionFeedback(text);
    setTimeout(() => setActionFeedback(null), 2500);
  };

  const handleComposeGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composePrompt.trim()) return;
    setComposeState('generating');
    setTimeout(() => {
      setComposeState('done');
      setTimeout(() => {
        setComposeOpen(false);
        setComposeState('idle');
        setComposePrompt('');
        triggerActionFeedback('Email draft crafted with Aura AI and saved to drafts.');
      }, 1200);
    }, 1000);
  };

  return (
    <section className="relative z-20 max-w-6xl mx-auto px-6 py-16 md:py-24">
      {/* Toast feedback */}
      <AnimatePresence>
        {actionFeedback && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-xs font-semibold shadow-2xl"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{actionFeedback}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0e1014]/90 backdrop-blur-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)]"
      >
        {/* Title Bar */}
        <div className="h-10 bg-black/40 border-b border-white/10 px-4 flex items-center justify-between select-none">
          {/* Traffic lights */}
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full bg-[#ff5f57] inline-block opacity-90 hover:opacity-100 transition-opacity"
              title="Close"
            />
            <span
              className="w-3 h-3 rounded-full bg-[#febc2e] inline-block opacity-90 hover:opacity-100 transition-opacity"
              title="Minimize"
            />
            <span
              className="w-3 h-3 rounded-full bg-[#28c840] inline-block opacity-90 hover:opacity-100 transition-opacity"
              title="Full screen"
            />
          </div>

          {/* Center Label */}
          <div className="text-xs text-white/50 font-medium">Aura — Inbox</div>

          {/* Spacer */}
          <div className="w-12" />
        </div>

        {/* Body grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 h-auto md:h-[520px] text-xs">
          {/* 1. Sidebar (col-span-3) */}
          <aside className="col-span-12 md:col-span-3 border-b md:border-b-0 md:border-r border-white/10 bg-black/30 p-4 flex flex-col justify-between overflow-y-auto">
            <div>
              {/* Compose button */}
              <button
                onClick={() => setComposeOpen(true)}
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-white text-black text-xs font-semibold px-3 py-2 transition-transform active:scale-[0.98] hover:bg-white/90 shadow-sm cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#00d2ff]" />
                <span>Compose with Aura</span>
              </button>

              {/* Navigation Items */}
              <nav className="mt-5 space-y-1" aria-label="Mailbox folders">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeFolder === item.label;
                  return (
                    <button
                      key={item.label}
                      onClick={() => setActiveFolder(item.label)}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white/10 text-white font-medium'
                          : 'text-white/60 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-3.5 h-3.5" />
                        <span>{item.label}</span>
                      </div>
                      {item.count && (
                        <span className="text-[11px] text-white/40 font-mono">
                          {item.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Labels Section */}
              <div className="mt-6 pt-5 border-t border-white/5">
                <div className="text-[10px] uppercase tracking-wider text-white/40 font-semibold px-2 mb-2">
                  Labels
                </div>
                <div className="space-y-1">
                  {labelDots.map((l) => (
                    <div
                      key={l.name}
                      className="flex items-center gap-2.5 px-2.5 py-1.5 text-white/60 hover:text-white rounded-md hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: l.color }}
                      />
                      <span>{l.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar bottom status indicator */}
            <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-2 px-1 text-[11px] text-white/40">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>AI Synced · 0.2s latency</span>
            </div>
          </aside>

          {/* 2. Message List (col-span-4) */}
          <div className="col-span-12 md:col-span-4 border-b md:border-b-0 md:border-r border-white/10 flex flex-col h-[320px] md:h-full overflow-hidden bg-black/15">
            {/* Search Header */}
            <div className="p-3 border-b border-white/10 flex items-center gap-2 text-white/50 bg-white/[0.02]">
              <Search className="w-3.5 h-3.5 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search mail"
                className="w-full bg-transparent text-white text-xs placeholder:text-white/40 focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-white/40 hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Message List Rows */}
            <div className="flex-1 overflow-y-auto divide-y divide-white/5">
              {filteredMessages.map((msg) => {
                const isSelected = msg.id === selectedId;
                return (
                  <div
                    key={msg.id}
                    onClick={() => {
                      setSelectedId(msg.id);
                      if (msg.unread) {
                        setMessages((prev) =>
                          prev.map((m) =>
                            m.id === msg.id ? { ...m, unread: false } : m
                          )
                        );
                      }
                    }}
                    className={`p-3.5 cursor-pointer transition-colors relative ${
                      isSelected
                        ? 'bg-white/10 text-white'
                        : 'hover:bg-white/5 text-white/70'
                    }`}
                  >
                    {/* Unread indicator */}
                    {msg.unread && (
                      <span className="absolute top-4 right-3.5 w-1.5 h-1.5 rounded-full bg-[#00d2ff]" />
                    )}
                    <div className="flex items-center justify-between pr-4">
                      <span
                        className={`text-xs ${
                          msg.unread ? 'font-semibold text-white' : 'font-medium'
                        }`}
                      >
                        {msg.sender}
                      </span>
                      <span className="text-[11px] text-white/40">{msg.time}</span>
                    </div>
                    <div
                      className={`text-xs mt-1 truncate ${
                        msg.unread ? 'text-white font-medium' : 'text-white/80'
                      }`}
                    >
                      {msg.subject}
                    </div>
                    <div className="text-[11px] text-white/40 truncate mt-0.5">
                      {msg.preview}
                    </div>
                  </div>
                );
              })}

              {filteredMessages.length === 0 && (
                <div className="p-8 text-center text-white/40 text-xs">
                  No messages found for "{searchQuery}"
                </div>
              )}
            </div>
          </div>

          {/* 3. Reader (col-span-5) */}
          <div className="col-span-12 md:col-span-5 flex flex-col h-full overflow-hidden bg-black/10">
            {/* Toolbar */}
            <div className="h-10 px-4 border-b border-white/10 flex items-center justify-between text-white/60">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => triggerActionFeedback('Replying with Aura Assist...')}
                  className="w-7 h-7 rounded-md hover:bg-white/5 flex items-center justify-center transition-colors cursor-pointer"
                  title="Reply"
                >
                  <Reply className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => triggerActionFeedback('Forwarding message...')}
                  className="w-7 h-7 rounded-md hover:bg-white/5 flex items-center justify-center transition-colors cursor-pointer"
                  title="Forward"
                >
                  <Forward className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => triggerActionFeedback('Archived to archive folder.')}
                  className="w-7 h-7 rounded-md hover:bg-white/5 flex items-center justify-center transition-colors cursor-pointer"
                  title="Archive"
                >
                  <Archive className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => triggerActionFeedback('Moved to Trash.')}
                  className="w-7 h-7 rounded-md hover:bg-white/5 flex items-center justify-center transition-colors cursor-pointer"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <button
                onClick={() => triggerActionFeedback('More options opened.')}
                className="w-7 h-7 rounded-md hover:bg-white/5 flex items-center justify-center transition-colors cursor-pointer"
                title="More actions"
              >
                <MoreHorizontal className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Reader Content Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {/* Header */}
              <div>
                <h3 className="text-sm font-semibold text-white tracking-tight">
                  {selectedEmail.subject}
                </h3>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    {/* Sender avatar gradient bubble */}
                    <div
                      className={`w-7 h-7 rounded-full bg-gradient-to-br ${selectedEmail.avatarGradient} flex items-center justify-center text-white font-semibold text-xs shadow-sm`}
                    >
                      {selectedEmail.senderInitial}
                    </div>
                    <div>
                      <div className="font-medium text-white text-xs">
                        {selectedEmail.sender}
                      </div>
                      <div className="text-[11px] text-white/50">
                        to me · {selectedEmail.time}
                      </div>
                    </div>
                  </div>

                  {/* Work / category pill */}
                  <span className="px-2 py-0.5 rounded-full border border-white/10 text-[11px] text-white/70 bg-white/[0.03]">
                    {selectedEmail.label}
                  </span>
                </div>
              </div>

              {/* Summary by Aura Card */}
              <div className="liquid-glass rounded-xl p-3.5 border border-white/10 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-white">
                  <Sparkles className="w-3.5 h-3.5 text-[#A4F4FD]" />
                  <span>Summary by Aura</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed">
                  {selectedEmail.summary}
                </p>
              </div>

              {/* Body paragraphs */}
              <div className="space-y-2.5 text-xs text-white/80 leading-relaxed pt-1">
                {selectedEmail.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                <p className="text-white/50 pt-1">{selectedEmail.signoff}</p>
              </div>

              {/* Attachment Pill if available */}
              {selectedEmail.attachment && (
                <div className="pt-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.04] text-white/80 text-xs hover:bg-white/10 transition-colors cursor-pointer">
                    <Paperclip className="w-3.5 h-3.5 text-white/60" />
                    <span>{selectedEmail.attachment}</span>
                    <span className="text-[10px] text-white/40 font-mono">1.2 MB</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Compose with Aura Modal */}
      <AnimatePresence>
        {composeOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="liquid-glass border border-white/15 rounded-2xl w-full max-w-lg p-6 bg-[#111317]/95 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#00d2ff]" />
                  <span className="font-semibold text-sm text-white">
                    Compose with Aura AI
                  </span>
                </div>
                <button
                  onClick={() => setComposeOpen(false)}
                  className="text-white/40 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleComposeGenerate} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-white/60 mb-1.5">
                    What would you like Aura to draft?
                  </label>
                  <textarea
                    rows={3}
                    value={composePrompt}
                    onChange={(e) => setComposePrompt(e.target.value)}
                    placeholder="e.g., Reply to Sophia accepting the 2 PM meeting and confirming sprint 14 timeline..."
                    className="w-full rounded-xl bg-black/50 border border-white/10 p-3 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-white/30 resize-none"
                    autoFocus
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-[11px] text-white/40">
                    Press Generate to synthesize email draft
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setComposeOpen(false)}
                      className="px-3 py-1.5 rounded-lg border border-white/10 text-xs text-white/70 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={composeState !== 'idle' || !composePrompt.trim()}
                      className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-white text-black text-xs font-semibold hover:bg-white/90 disabled:opacity-50 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#00d2ff]" />
                      <span>
                        {composeState === 'generating'
                          ? 'Synthesizing...'
                          : composeState === 'done'
                          ? 'Saved!'
                          : 'Draft Message'}
                      </span>
                    </button>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
