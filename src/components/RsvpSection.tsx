import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import {
  buildWhatsAppRsvpUrl,
  formatRsvpMessage,
  validateRsvpForm,
  type AttendanceStatus,
  type RsvpInput,
} from '../utils/scrollMath';
import { OrnamentalDivider } from './OrnamentalDivider';

export function RsvpSection() {
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState(2);
  const [attendance, setAttendance] = useState<AttendanceStatus>('attending');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof RsvpInput, string>>>({});
  const [prepared, setPrepared] = useState<RsvpInput | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const payload: RsvpInput = {
      guestName,
      guestCount: attendance === 'attending' ? guestCount : 0,
      attendance,
      message,
    };

    const result = validateRsvpForm(payload);
    setErrors(result.errors);
    if (!result.valid) {
      setPrepared(null);
      return;
    }

    setPrepared(payload);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!prepared) return;
    const text = formatRsvpMessage(WEDDING_CONFIG.coupleDisplay, prepared);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = prepared
    ? buildWhatsAppRsvpUrl(
        WEDDING_CONFIG.rsvpWhatsAppNumber,
        WEDDING_CONFIG.coupleDisplay,
        prepared,
      )
    : null;

  return (
    <section
      id="rsvp"
      aria-label="RSVP Confirmation"
      className="relative bg-velvet py-24 sm:py-32 px-5 sm:px-8 border-t border-[#C9A45C]/15"
    >
      <div className="mx-auto max-w-2xl">
        <div className="text-center mb-12">
          <p className="text-xs sm:text-sm tracking-[0.26em] text-[#C9A45C] uppercase mb-3">
            Kindly Respond
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[0.03em] text-[#E8D6A3] text-balance">
            RSVP
          </h2>
          <OrnamentalDivider className="my-6" compact />
          <p className="text-sm sm:text-base leading-relaxed text-[#E8D6A3]/80 max-w-lg mx-auto">
            {WEDDING_CONFIG.rsvpNote}
          </p>
        </div>

        <div className="ornate-frame bg-[#180509]/95 p-6 sm:p-10">
          {!prepared ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="block text-xs tracking-[0.2em] text-[#C9A45C] uppercase mb-2"
                >
                  Guest Name
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (errors.guestName) setErrors((prev) => ({ ...prev, guestName: undefined }));
                  }}
                  placeholder="Enter your full name"
                  className="w-full border border-[#C9A45C]/35 bg-[#140609] px-4 py-3 text-base text-[#E8D6A3] placeholder:text-[#E8D6A3]/35 focus:border-[#E8D6A3] focus:outline-none"
                />
                {errors.guestName && (
                  <p role="alert" className="mt-1.5 text-xs text-[#f0a8a8]">
                    {errors.guestName}
                  </p>
                )}
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <fieldset>
                  <legend className="block text-xs tracking-[0.2em] text-[#C9A45C] uppercase mb-2">
                    Attendance
                  </legend>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setAttendance('attending')}
                      aria-pressed={attendance === 'attending'}
                      className={`min-h-[46px] border px-3 py-2 text-xs tracking-[0.12em] uppercase whitespace-nowrap transition-colors ${
                        attendance === 'attending'
                          ? 'border-[#E8D6A3] bg-[#570B19] text-[#E8D6A3]'
                          : 'border-[#C9A45C]/30 bg-[#140609] text-[#E8D6A3]/70 hover:border-[#C9A45C]/65'
                      }`}
                    >
                      Attending
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttendance('declining')}
                      aria-pressed={attendance === 'declining'}
                      className={`min-h-[46px] border px-3 py-2 text-xs tracking-[0.12em] uppercase whitespace-nowrap transition-colors ${
                        attendance === 'declining'
                          ? 'border-[#E8D6A3] bg-[#570B19] text-[#E8D6A3]'
                          : 'border-[#C9A45C]/30 bg-[#140609] text-[#E8D6A3]/70 hover:border-[#C9A45C]/65'
                      }`}
                    >
                      Declining
                    </button>
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="block text-xs tracking-[0.2em] text-[#C9A45C] uppercase mb-2"
                  >
                    Number of Guests
                  </label>
                  <select
                    id="rsvp-guests"
                    disabled={attendance === 'declining'}
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full min-h-[46px] border border-[#C9A45C]/35 bg-[#140609] px-4 py-2.5 text-base text-[#E8D6A3] disabled:opacity-45 focus:border-[#E8D6A3] focus:outline-none tabular-nums"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                  {errors.guestCount && (
                    <p role="alert" className="mt-1.5 text-xs text-[#f0a8a8]">
                      {errors.guestCount}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="rsvp-message"
                  className="block text-xs tracking-[0.2em] text-[#C9A45C] uppercase mb-2"
                >
                  Wishes or Note (Optional)
                </label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  maxLength={500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share blessings, dietary notes, or arrival details..."
                  className="w-full border border-[#C9A45C]/35 bg-[#140609] px-4 py-3 text-base text-[#E8D6A3] placeholder:text-[#E8D6A3]/35 focus:border-[#E8D6A3] focus:outline-none resize-none"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-[#f0a8a8]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] border border-[#C9A45C] bg-[#570B19] px-6 py-3.5 text-sm font-medium tracking-[0.18em] text-[#E8D6A3] uppercase transition-colors hover:border-[#E8D6A3] hover:bg-[#72172A] flex items-center justify-center gap-2.5"
              >
                <MessageCircle className="h-4 w-4" />
                Prepare WhatsApp RSVP
              </button>

              <p className="text-center text-xs text-[#E8D6A3]/55 leading-relaxed">
                This prepares your RSVP message locally to send directly on WhatsApp. Update the family WhatsApp number in the wedding config before sharing.
              </p>
            </form>
          ) : (
            <div className="space-y-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#C9A45C] bg-[#570B19]/60 text-[#E8D6A3]">
                <Check className="h-5 w-5" />
              </div>

              <div>
                <h3 className="font-display text-3xl text-[#E8D6A3]">
                  Your RSVP Is Ready to Send
                </h3>
                <p className="mt-2 text-sm text-[#E8D6A3]/75">
                  Thank you, {prepared.guestName.trim()}. This form does not store submissions online — please tap below to send your response directly via WhatsApp.
                </p>
              </div>

              <pre className="whitespace-pre-wrap border border-[#C9A45C]/25 bg-[#140609] p-4 text-left font-body text-sm leading-relaxed text-[#E8D6A3]/90">
                {formatRsvpMessage(WEDDING_CONFIG.coupleDisplay, prepared)}
              </pre>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#E8D6A3] bg-[#570B19] px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#E8D6A3] uppercase transition-colors hover:bg-[#72172A]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Send on WhatsApp
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full sm:w-auto inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#C9A45C]/55 bg-[#140609] px-6 py-3 text-xs tracking-[0.16em] text-[#E8D6A3] uppercase transition-colors hover:border-[#E8D6A3]"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Message Copied' : 'Copy Message'}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setPrepared(null)}
                className="text-xs tracking-[0.16em] text-[#C9A45C] underline underline-offset-4 hover:text-[#E8D6A3]"
              >
                Edit details
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
