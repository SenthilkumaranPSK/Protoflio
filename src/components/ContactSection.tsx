import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { useToast } from '@/hooks/use-toast';
import { fadeInUp, staggerContainer, viewport } from '@/lib/motion';
import { profile } from '@/data/portfolio';

const socials = [
  { icon: Github, label: 'GitHub', href: profile.github },
  { icon: Linkedin, label: 'LinkedIn', href: profile.linkedin },
  { icon: Phone, label: 'Phone', href: profile.phoneHref },
  { icon: Mail, label: 'Email', href: `mailto:${profile.email}` },
];

const Envelope = () => (
  <svg viewBox="0 0 200 150" className="h-full w-full drop-shadow-[0_20px_40px_rgba(90,110,255,0.55)]" aria-hidden="true">
    <defs>
      <linearGradient id="env" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#7aa2ff" />
        <stop offset="1" stopColor="#6a3df0" />
      </linearGradient>
      <linearGradient id="env-flap" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#c3d4ff" />
        <stop offset="1" stopColor="#8b7bff" />
      </linearGradient>
    </defs>
    <g transform="rotate(-14 100 75)">
      <rect x="30" y="30" width="140" height="92" rx="12" fill="url(#env)" />
      <path d="M30 116 L88 72 M170 116 L112 72" stroke="#4e2fc9" strokeOpacity="0.5" strokeWidth="2" />
      <path d="M32 36 L100 86 L168 36" fill="url(#env-flap)" stroke="#dfe6ff" strokeWidth="1.5" />
    </g>
  </svg>
);

const ContactForm = ({ onDone }: { onDone: () => void }) => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if ((e.currentTarget.elements.namedItem('_gotcha') as HTMLInputElement).value) return;
    setSending(true);
    try {
      const res = await fetch('https://formspree.io/f/xwvgvenl', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, _subject: `New portfolio message from ${form.name}` }),
      });
      if (!res.ok) throw new Error('Form submission failed');
      toast({ title: 'Message sent!', description: "Thanks for reaching out — I'll reply within 24 hours." });
      setForm({ name: '', email: '', message: '' });
      onDone();
    } catch {
      toast({
        title: 'Something went wrong',
        description: `Please try again or email me at ${profile.email}.`,
        variant: 'destructive',
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div>
        <Label htmlFor="c-name">Name</Label>
        <Input id="c-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 rounded-xl" />
      </div>
      <div>
        <Label htmlFor="c-email">Email</Label>
        <Input id="c-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5 rounded-xl" />
      </div>
      <div>
        <Label htmlFor="c-msg">Message</Label>
        <Textarea
          id="c-msg"
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Role, project scope, or a question…"
          className="mt-1.5 min-h-[130px] resize-none rounded-xl"
        />
      </div>
      <button type="submit" disabled={sending} className="btn-gradient w-full disabled:opacity-60">
        <Send size={15} /> {sending ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  );
};

const ContactSection = () => {
  const [open, setOpen] = useState(false);

  return (
    <section id="contact" className="relative mt-10 overflow-hidden bg-[hsl(var(--navy))] text-white">
      {/* wave top edge */}
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-20 w-full text-background" aria-hidden="true">
        <path d="M0 0 H1440 V40 C 1200 110, 960 10, 720 60 S 240 110, 0 50 Z" fill="currentColor" />
      </svg>
      {/* glowing light ribbons */}
      <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full opacity-80" aria-hidden="true">
        <defs>
          <linearGradient id="ribbon" x1="0" x2="1">
            <stop offset="0" stopColor="#2f6bff" stopOpacity="0" />
            <stop offset="0.4" stopColor="#3b82ff" />
            <stop offset="0.7" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#c04bff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M0 ${300 + i * 12} C 360 ${220 + i * 18}, 720 ${380 - i * 10}, 1080 ${270 + i * 14} S 1440 ${250 + i * 8}, 1440 ${250 + i * 8}`}
            stroke="url(#ribbon)"
            strokeWidth={i === 2 ? 2.5 : 1}
            fill="none"
            opacity={0.35 + i * 0.12}
          />
        ))}
      </svg>
      <div aria-hidden="true" className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-blue-600/30 blur-3xl" />
      <div aria-hidden="true" className="absolute right-10 top-24 h-64 w-64 rounded-full bg-violet-600/25 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-32 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_auto]">
        <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={staggerContainer(0.1)}>
          <motion.h2 variants={fadeInUp} className="text-3xl font-extrabold leading-tight tracking-tight sm:text-[2.6rem]">
            Let's Build Something
            <br />
            Intelligent Together!
          </motion.h2>
          <motion.p variants={fadeInUp} className="mt-4 max-w-md text-slate-300">
            Open to Applied AI, backend and full-stack roles, and client work. Have a project in mind? I'd love to hear
            from you.
          </motion.p>
          <motion.div variants={fadeInUp} className="mt-7 flex flex-wrap items-center gap-3">
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <button className="btn-gradient px-8">
                  Contact Me <ArrowRight size={16} />
                </button>
              </DialogTrigger>
              <DialogContent className="rounded-3xl sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Send a message</DialogTitle>
                  <DialogDescription>I usually reply within 24 hours.</DialogDescription>
                </DialogHeader>
                <ContactForm onDone={() => setOpen(false)} />
              </DialogContent>
            </Dialog>
            <a href={`mailto:${profile.email}`} className="text-sm font-medium text-slate-300 underline-offset-4 hover:text-white hover:underline">
              {profile.email}
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto hidden w-48 lg:block"
        >
          <Envelope />
        </motion.div>

        <div className="flex justify-start lg:justify-end">
          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1.5 backdrop-blur">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
