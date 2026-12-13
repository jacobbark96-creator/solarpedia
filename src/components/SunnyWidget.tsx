import React, { useEffect, useRef, useState } from 'react';
import { Loader2, Send, Sun, X } from 'lucide-react';

// The Sunny chat widget. It floats bottom-right on every public page.
//
// On mount it asks /api/resolve-partner who the visitor's local partner is, so
// the launcher itself can wear their branding. That single answer drives two
// skins:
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

  // Nudge the visitor once per page load: the welcome bubble rises once the
  // partner is known (so it can carry their own greeting), then fades out — or
  // goes immediately if the panel is opened.
  useEffect(() => {
    if (open) {
      teaserSpent.current = true;
      setTeaser(false);
      return;
    }
    if (teaserSpent.current || !resolved) return;

    const show = setTimeout(() => setTeaser(true), 250);
    const hide = setTimeout(() => {
      setTeaser(false);
      teaserSpent.current = true;
    }, 5250);

    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [open, resolved]);

  // Resolve the visitor's partner on mount: the launcher itself wears the
  // partner's branding, so it has to be known before the panel is opened.
  useEffect(() => {
    if (resolved) return;
    let cancelled = false;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);

    fetch('/api/resolve-partner', { signal: controller.signal })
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
      })
      .finally(() => clearTimeout(timer));

    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timer);
    };
  }, [resolved]);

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

  // The greeting bubble carries the partner's own welcome message when there is
  // one, so the launcher branding and the opening line agree.
  const teaserText = partner ? greetingFor(partner) : "Hi, I'm Sunny — ask me anything about solar.";

  const launcherStyle: React.CSSProperties = open
    ? { backgroundColor: accent }
    : partner
      ? partner.logo_url
        ? { backgroundColor: '#FFFFFF' }
        : { backgroundColor: accent }
      : { backgroundImage: 'linear-gradient(135deg, #FFD700 0%, #FFB800 60%, #F59E0B 100%)' };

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
        aria-label={`Open ${title} chat`}
        className={`fixed bottom-24 right-4 sm:right-6 z-40 w-[16rem] text-left bg-white text-brand-navy border border-brand-accent rounded-2xl rounded-br-sm shadow-xl p-3.5 transition-all duration-500 ease-out motion-reduce:transition-none ${
          teaser ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-3 scale-95 pointer-events-none'
        }`}
      >
        <span className="flex items-center gap-2 mb-1.5">
          {partner?.logo_url ? (
            <img
              src={partner.logo_url}
              alt=""
              className="h-6 w-6 shrink-0 rounded-full bg-brand-white object-contain ring-1 ring-brand-accent"
            />
          ) : (
            <span
              className="h-6 w-6 shrink-0 rounded-full flex items-center justify-center"
              style={{ backgroundColor: partner ? accent : '#0A1B3D' }}
            >
              {partner ? (
                <span className="text-white text-[10px] font-bold">{initials}</span>
              ) : (
                <Sun className="h-3.5 w-3.5 text-brand-yellow" />
              )}
            </span>
          )}
          <span className="text-xs font-bold uppercase tracking-wider text-brand-navy/60 truncate">{title}</span>
        </span>
        <span className="block text-sm font-medium leading-snug">{teaserText}</span>
        <span className="absolute -bottom-1 right-6 h-3 w-3 rotate-45 bg-white border-b border-r border-brand-accent rounded-br-[2px]" />
      </button>

      <div className="fixed bottom-6 right-4 sm:right-6 z-50">
        {!open && !partner && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-full bg-brand-yellow/60 blur-md animate-pulse motion-reduce:hidden"
          />
        )}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close Sunny chat' : `Chat with ${title}`}
          className={`relative h-14 w-14 rounded-full shadow-2xl flex items-center justify-center overflow-hidden transition duration-300 hover:-translate-y-0.5 motion-reduce:transition-none ${
            !open && partner?.logo_url ? 'border border-brand-accent bg-white' : ''
          }`}
          style={launcherStyle}
        >
          {open ? (
            <X className="h-6 w-6 text-white" />
          ) : partner ? (
            partner.logo_url ? (
              <img src={partner.logo_url} alt={partner.name} className="h-full w-full object-contain p-2" />
            ) : (
              <span className="text-white font-bold text-lg">{initials}</span>
            )
          ) : (
            <Sun className="h-7 w-7 text-brand-navy" strokeWidth={2.2} />
          )}
        </button>
      </div>
    </>
  );
};

export default SunnyWidget;
