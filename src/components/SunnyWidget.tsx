import React, { useEffect, useRef, useState } from 'react';
import { Loader2, MessageCircle, Send, Sun, X } from 'lucide-react';

// The Sunny chat widget. It floats bottom-right on every public page.
//
// On first open it asks /api/resolve-partner who the visitor's local partner
// is. That single answer drives two skins:
//   • generic Sunny      — navy/yellow, leads land as "New Solarpedia Lead"
//   • a named partner    — the partner's accent colour and logo, leads land as
//                          "New <Partner> Lead" with the partner named at the
//                          top of the email body
//
// Leads are sent straight from the browser to Web3Forms (which is bound to
// support@openlead.co.uk and rejects server-side calls). Chat replies come from
// /api/chat, which holds the Gemini key server-side.

const WEB3FORMS_KEY = 'e6bbf406-90d1-4601-a058-d89dcbc4f0ad';

interface Partner {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  accent_colour: string;
  greeting: string | null;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const GENERIC_GREETING =
  "Hi, I'm Sunny, Solarpedia's solar assistant. Ask me anything about solar for your home — costs, savings, payback, batteries — and I'll help you work out what it's worth.";

const greetingFor = (partner: Partner | null) =>
  partner
    ? partner.greeting ||
      `Hi, I'm ${partner.name}'s local solar assistant, powered by Sunny. Ask me anything about solar in your area.`
    : GENERIC_GREETING;

const SunnyWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [partner, setPartner] = useState<Partner | null>(null);
  const [resolved, setResolved] = useState(false);
  const [area, setArea] = useState<string | null>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [lead, setLead] = useState({ name: '', email: '', phone: '', postcode: '' });
  const [leadState, setLeadState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const [teaser, setTeaser] = useState(false);
  const teaserSpent = useRef(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  const accent = partner?.accent_colour || '#1E3A5F';

  // Nudge the visitor once per page load: the welcome bubble rises shortly
  // after load, then fades out — or goes immediately if the panel is opened.
  useEffect(() => {
    if (open) {
      teaserSpent.current = true;
      setTeaser(false);
      return;
    }
    if (teaserSpent.current) return;

    const show = setTimeout(() => setTeaser(true), 700);
    const hide = setTimeout(() => {
      setTeaser(false);
      teaserSpent.current = true;
    }, 5700);

    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [open]);

  // Resolve the visitor's partner the first time the panel is opened, so
  // ordinary pageviews cost nothing.
  useEffect(() => {
    if (!open || resolved) return;
    let cancelled = false;

    fetch('/api/resolve-partner')
      .then((res) => (res.ok ? res.json() : { partner: null, area: null }))
      .then((data: { partner?: Partner | null; area?: string | null }) => {
        if (cancelled) return;
        const found = data.partner ?? null;
        setPartner(found);
        setArea(data.area ?? null);
        setMessages([{ role: 'assistant', content: greetingFor(found) }]);
        setResolved(true);
      })
      .catch(() => {
        if (cancelled) return;
        setMessages([{ role: 'assistant', content: GENERIC_GREETING }]);
        setResolved(true);
      });

    return () => {
      cancelled = true;
    };
  }, [open, resolved]);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, sending, showForm]);

  const send = async (event: React.FormEvent) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || sending) return;

    const history: Message[] = [...messages, { role: 'user', content: text }];
    setMessages(history);
    setInput('');
    setSending(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history, partnerSlug: partner?.slug ?? null }),
      });
      const data = (await res.json()) as { reply?: string };
      setMessages([
        ...history,
        {
          role: 'assistant',
          content: data.reply || "Sorry, I couldn't answer that one. Try rephrasing, or leave your details below.",
        },
      ]);
    } catch {
      setMessages([
        ...history,
        { role: 'assistant', content: 'Sorry, I lost connection for a moment. Please try again.' },
      ]);
    } finally {
      setSending(false);
    }
  };

  const submitLead = async (event: React.FormEvent) => {
    event.preventDefault();
    if (leadState === 'sending') return;
    setLeadState('sending');

    const transcript = messages
      .map((m) => `${m.role === 'user' ? 'Visitor' : 'Sunny'}: ${m.content}`)
      .join('\n');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: partner ? `New ${partner.name} Lead` : 'New Solarpedia Lead',
          from_name: 'Solarpedia — Sunny',
          // Deliberately first so the partner sits at the top of the email body.
          Partner: partner ? partner.name : 'None — generic Sunny lead',
          Name: lead.name,
          Email: lead.email,
          Phone: lead.phone,
          Postcode: lead.postcode,
          'Postcode area': area || 'unknown',
          'Source page': window.location.pathname,
          Conversation: transcript || 'No conversation before submitting details.',
        }),
      });

      setLeadState(res.ok ? 'sent' : 'error');
    } catch {
      setLeadState('error');
    }
  };

  const onChange = (key: keyof typeof lead) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setLead((current) => ({ ...current, [key]: event.target.value }));

  const title = partner ? partner.name : 'Sunny';
  const subtitle = partner ? 'Your local solar partner' : 'Solarpedia solar assistant';
  const initials = title
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label={`${title} chat`}
          className="fixed bottom-24 right-4 sm:right-6 z-50 w-[min(24rem,calc(100vw-2rem))] h-[min(34rem,calc(100vh-8rem))] bg-white rounded-3xl shadow-2xl border border-brand-accent overflow-hidden flex flex-col"
        >
          <header className="flex items-center gap-3 px-4 py-3 text-white" style={{ backgroundColor: accent }}>
            {partner?.logo_url ? (
              <img
                src={partner.logo_url}
                alt={partner.name}
                className="h-9 w-9 rounded-full bg-white object-contain p-1"
              />
            ) : (
              <span className="h-9 w-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
                {partner ? initials : <Sun className="h-5 w-5" />}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="font-bold leading-tight truncate">{title}</p>
              <p className="text-[11px] text-white/80 leading-tight truncate">{subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="p-1.5 rounded-full hover:bg-white/20 transition"
            >
              <X className="h-5 w-5" />
            </button>
          </header>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-brand-white">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <p
                  className={`max-w-[85%] text-sm leading-relaxed rounded-2xl px-3.5 py-2.5 whitespace-pre-wrap ${
                    message.role === 'user'
                      ? 'bg-brand-navy text-white rounded-br-sm'
                      : 'bg-white text-brand-navy border border-brand-accent rounded-bl-sm'
                  }`}
                >
                  {message.content}
                </p>
              </div>
            ))}

            {sending && (
              <div className="flex justify-start">
                <p className="bg-white border border-brand-accent rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-brand-navy">
                  <Loader2 className="h-4 w-4 animate-spin" />
                </p>
              </div>
            )}

            {showForm && leadState !== 'sent' && (
              <form onSubmit={submitLead} className="bg-white border border-brand-accent rounded-2xl p-3.5 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-navy/60">
                  Get your free solar quote
                </p>
                <input
                  required
                  value={lead.name}
                  onChange={onChange('name')}
                  placeholder="Your name"
                  autoComplete="name"
                  className="w-full rounded-xl border border-brand-accent px-3 py-2 text-sm text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                />
                <input
                  required
                  type="email"
                  value={lead.email}
                  onChange={onChange('email')}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full rounded-xl border border-brand-accent px-3 py-2 text-sm text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                />
                <input
                  required
                  value={lead.phone}
                  onChange={onChange('phone')}
                  placeholder="Phone"
                  autoComplete="tel"
                  className="w-full rounded-xl border border-brand-accent px-3 py-2 text-sm text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                />
                <input
                  required
                  value={lead.postcode}
                  onChange={onChange('postcode')}
                  placeholder="Postcode"
                  autoComplete="postal-code"
                  className="w-full rounded-xl border border-brand-accent px-3 py-2 text-sm text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                />
                {leadState === 'error' && (
                  <p className="text-xs font-semibold text-red-600">
                    Something went wrong. Please try again or use the quote form on the page.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={leadState === 'sending'}
                  className="w-full rounded-xl bg-brand-yellow text-brand-navy font-bold text-sm py-2.5 disabled:opacity-60"
                >
                  {leadState === 'sending' ? 'Sending…' : 'Send my details'}
                </button>
              </form>
            )}

            {leadState === 'sent' && (
              <p className="bg-brand-green/10 border border-brand-green/30 text-brand-navy text-sm rounded-2xl px-3.5 py-3">
                Thanks — your details are with us. {partner ? partner.name : 'The Solarpedia team'} will be in touch
                shortly.
              </p>
            )}
          </div>

          <div className="border-t border-brand-accent px-3 py-3 bg-white">
            {!showForm && leadState !== 'sent' && (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="mb-2 w-full rounded-xl border border-brand-accent text-brand-navy text-xs font-bold uppercase tracking-wider py-2 hover:bg-brand-white transition"
              >
                Get a free quote
              </button>
            )}
            <form onSubmit={send} className="flex items-center gap-2">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about solar…"
                aria-label="Your message"
                className="flex-1 rounded-xl border border-brand-accent px-3 py-2.5 text-sm text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-yellow"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                aria-label="Send message"
                className="h-10 w-10 shrink-0 rounded-xl text-white flex items-center justify-center disabled:opacity-50"
                style={{ backgroundColor: accent }}
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open Sunny chat"
        className={`fixed bottom-24 right-4 sm:right-6 z-40 max-w-[16rem] text-left bg-white text-brand-navy border border-brand-accent rounded-2xl rounded-br-sm shadow-xl px-4 py-3 text-sm font-medium transition-all duration-500 ease-out motion-reduce:transition-none ${
          teaser ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-3 scale-95 pointer-events-none'
        }`}
      >
        Hi, I'm Sunny — ask me anything about solar.
        <span className="absolute -bottom-1 right-6 h-3 w-3 rotate-45 bg-white border-b border-r border-brand-accent rounded-br-[2px]" />
      </button>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close Sunny chat' : 'Open Sunny chat'}
        className="fixed bottom-6 right-4 sm:right-6 z-50 h-14 w-14 rounded-full shadow-2xl flex items-center justify-center text-white transition hover:-translate-y-0.5"
        style={{ backgroundColor: open ? '#1E3A5F' : accent }}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </>
  );
};

export default SunnyWidget;
