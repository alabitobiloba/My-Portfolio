import { useState, type FormEvent } from 'react';
import { Check, Copy, Github, Mail, MapPin, Send } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/portfolioData';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Frontend Project Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('Frontend Project Inquiry');
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  return (
    <section id="contact" className="border-t border-[#161A1F] bg-[#080A0C] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#45D645]">Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Let’s build your next web interface together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#9BA3AC]">
              Open to frontend internships, freelance web projects, and collaborative student
              builds. Reach out directly via email or send a message using the form.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1C2228] bg-[#0B0E11] p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-5 w-5 shrink-0 text-[#45D645]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#8D96A0]">Direct Email</p>
                    <a
                      href={`mailto:${DEVELOPER_PROFILE.email}`}
                      className="block truncate text-sm font-semibold text-white hover:text-[#45D645]"
                    >
                      {DEVELOPER_PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#262E37] bg-[#101419] px-3 py-1.5 text-xs font-semibold text-[#D5DCE2] hover:border-[#107C10] hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#45D645]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={DEVELOPER_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[#1C2228] bg-[#0B0E11] p-4 hover:border-[#FF6B1A] transition-colors"
              >
                <Github className="h-5 w-5 shrink-0 text-[#FF7E36]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#8D96A0]">GitHub</p>
                  <p className="text-sm font-semibold text-white">
                    github.com/{DEVELOPER_PROFILE.githubHandle}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-[#1C2228] bg-[#0B0E11] p-4">
                <MapPin className="h-5 w-5 shrink-0 text-[#45D645]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#8D96A0]">Location</p>
                  <p className="text-sm font-semibold text-white">
                    {DEVELOPER_PROFILE.location}
                    <span className="mx-1.5 text-[#4B535D]" aria-hidden="true">·</span>
                    <span className="font-normal text-[#9BA3AC]">Remote friendly</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#1C2228] bg-[#0B0E11] p-6 sm:p-8">
              {submitted ? (
                <div className="py-8">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#107C10]/20 text-[#45D645]">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    Message ready to send
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B0B8C0]">
                    Thank you, <span className="font-semibold text-white">{name}</span>. Your note
                    regarding <span className="text-[#FF8A47]">{subject}</span> has been prepared.
                    You can also open your email client directly to send straight to{' '}
                    {DEVELOPER_PROFILE.email}.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${DEVELOPER_PROFILE.email}?subject=${encodeURIComponent(
                        `[${subject}] from ${name}`
                      )}&body=${encodeURIComponent(`${message}\n\nReply to: ${email}`)}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#107C10] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#169616] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-[#283039] px-5 py-2.5 text-sm font-semibold text-[#C6CDD4] hover:border-white hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-[#D5DCE2]">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-2 block w-full rounded-lg border border-[#232A32] bg-[#060708] px-4 py-3 text-sm text-white placeholder-[#626B75] focus:border-[#107C10] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-[#D5DCE2]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 block w-full rounded-lg border border-[#232A32] bg-[#060708] px-4 py-3 text-sm text-white placeholder-[#626B75] focus:border-[#107C10] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-sm font-medium text-[#D5DCE2]">
                      Inquiry Type
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-2 block w-full rounded-lg border border-[#232A32] bg-[#060708] px-4 py-3 text-sm text-white focus:border-[#107C10] focus:outline-none"
                    >
                      <option value="Frontend Project Inquiry">Frontend Project Inquiry</option>
                      <option value="Internship or Junior Role">Internship or Junior Role</option>
                      <option value="Collaboration">Collaboration</option>
                      <option value="General Question">General Question</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-[#D5DCE2]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project timeline, goals, or role..."
                      className="mt-2 block w-full rounded-lg border border-[#232A32] bg-[#060708] px-4 py-3 text-sm text-white placeholder-[#626B75] focus:border-[#107C10] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm font-medium text-[#FF8A47]">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#8D96A0]">
                      Usually responds within 24 hours.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#107C10] px-6 py-3 text-sm font-semibold text-white hover:bg-[#169616] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
