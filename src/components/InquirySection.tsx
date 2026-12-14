import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  note: string;
}

export function InquirySection() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', note: '' });
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!emailValid) {
      setError('Please provide a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: '', email: '', note: '' });
    setError('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="bg-[#1C1B19] py-20 text-[#F7F3EC] md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A88B5A]">
              Private Commission
            </p>
            <h2
              data-reveal-up
              className="mt-4 font-serif text-[clamp(2.25rem,4.8vw,4rem)] font-light leading-[1.06] tracking-[-0.02em] text-[#F7F3EC] text-balance"
            >
              Begin a quiet <em className="font-light italic text-[#D9CFC0]">dialogue</em>
            </h2>
            <p
              data-reveal-up
              className="mt-6 max-w-[40ch] text-[16px] leading-[1.65] text-[#D9CFC0]/80"
            >
              Studio appointments are scheduled by private inquiry. Share your
              site location and timeline to arrange an introductory review.
            </p>

            <div className="mt-12 space-y-4 border-t border-[#F7F3EC]/12 pt-8 text-sm text-[#D9CFC0]/85">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#8C7F70]">
                  Studio
                </span>
                <span>14 Mercer Courtyard, Suite 3B</span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#8C7F70]">
                  Hours
                </span>
                <span>Mon–Fri · 09:30–18:00</span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#8C7F70]">
                  Telephone
                </span>
                <a
                  href="tel:+12125550148"
                  className="editorial-underline tabular-nums text-[#F7F3EC]"
                >
                  +1 (212) 555-0148
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {submitted ? (
              <div className="flex min-h-[320px] flex-col justify-between border border-[#F7F3EC]/15 bg-[#0F0E0D]/40 p-8 md:p-10">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center border border-[#A88B5A]/40 text-[#A88B5A]">
                    <Check className="h-4 w-4" strokeWidth={1.25} />
                  </div>
                  <h3 className="mt-6 font-serif text-3xl font-light text-[#F7F3EC]">
                    Inquiry received
                  </h3>
                  <p className="mt-3 max-w-[42ch] text-[16px] leading-[1.65] text-[#D9CFC0]/80">
                    Thank you, {form.name}. Our studio director will reply to{' '}
                    <span className="text-[#F7F3EC]">{form.email}</span> within
                    two business days.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-8 inline-flex min-h-[44px] w-fit cursor-pointer items-center border border-[#F7F3EC]/25 px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7F3EC] transition-colors hover:bg-[#F7F3EC] hover:text-[#1C1B19]"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-7 border-t border-[#F7F3EC]/15 pt-8 lg:border-t-0 lg:pt-0"
              >
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#D9CFC0]/75"
                  >
                    Full Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Clara Lindqvist"
                    className="mt-2.5 min-h-[44px] w-full border-b border-[#F7F3EC]/20 bg-transparent py-2.5 text-[16px] text-[#F7F3EC] placeholder:text-[#8C7F70]/60 focus:border-[#A88B5A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#D9CFC0]/75"
                  >
                    Email Address
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="clara@domain.com"
                    className="mt-2.5 min-h-[44px] w-full border-b border-[#F7F3EC]/20 bg-transparent py-2.5 text-[16px] text-[#F7F3EC] placeholder:text-[#8C7F70]/60 focus:border-[#A88B5A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-note"
                    className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#D9CFC0]/75"
                  >
                    Project Context (Optional)
                  </label>
                  <textarea
                    id="inquiry-note"
                    rows={3}
                    value={form.note}
                    onChange={(e) => setForm({ ...form, note: e.target.value })}
                    placeholder="Location, architectural scope, or anticipated schedule"
                    className="mt-2.5 w-full resize-none border-b border-[#F7F3EC]/20 bg-transparent py-2.5 text-[16px] text-[#F7F3EC] placeholder:text-[#8C7F70]/60 focus:border-[#A88B5A] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm text-[#D9CFC0]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-3 rounded-[2px] bg-[#F7F3EC] px-8 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#1C1B19] transition-colors duration-300 hover:bg-[#EFE9DF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A88B5A]"
                >
                  <span>Request Consultation</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8C7F70]" strokeWidth={1.25} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
