import { useState, type FormEvent } from 'react';
import { Mail, Phone, Globe, MapPin, AlertCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CONTACT_INFO } from '../data/sigmasoftData';

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="shrink-0 text-[#527B94]" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

interface FormState {
  fullName: string;
  businessEmail: string;
  company: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  businessEmail?: string;
  company?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    businessEmail: '',
    company: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.fullName.trim()) nextErrors.fullName = 'Full Name is required.';
    if (!values.businessEmail.trim()) {
      nextErrors.businessEmail = 'Business Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.businessEmail.trim())) {
      nextErrors.businessEmail = 'Please enter a valid business email address.';
    }
    if (!values.company.trim()) nextErrors.company = 'Company is required.';
    if (!values.subject.trim()) nextErrors.subject = 'Subject is required.';
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setAttemptedSubmit(true);
    } else {
      setAttemptedSubmit(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Contact"
        title="Let's Talk"
        subtitle="Planning an AI initiative, modernizing enterprise systems, or setting up a Global Capability Center in India? We would be glad to talk it through."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Contact' }]}
      />

      <section className="py-20 bg-white">
        <div className="container-corporate">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Direct Contact Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="p-8 rounded-[4px] bg-[#172A35] text-white space-y-6">
                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#527B94] mb-2">
                    Primary Contact
                  </div>
                  <h2 className="text-2xl font-bold">{CONTACT_INFO.name}</h2>
                  <p className="text-[14.5px] text-white/75 mt-1">{CONTACT_INFO.title}</p>
                </div>

                <div className="space-y-4 pt-5 border-t border-white/15 text-[14.5px]">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="flex items-center gap-3 text-white/85 hover:text-[#527B94] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#527B94] shrink-0" />
                    <span>{CONTACT_INFO.email}</span>
                  </a>

                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="flex items-center gap-3 text-white/85 hover:text-[#527B94] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#527B94] shrink-0" />
                    <span>{CONTACT_INFO.phone}</span>
                  </a>

                  <a
                    href={CONTACT_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-white/85 hover:text-[#527B94] transition-colors"
                  >
                    <LinkedInIcon />
                    <span>{CONTACT_INFO.linkedin}</span>
                  </a>

                  <a
                    href={CONTACT_INFO.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-white/85 hover:text-[#527B94] transition-colors"
                  >
                    <Globe className="w-4 h-4 text-[#527B94] shrink-0" />
                    <span>{CONTACT_INFO.website}</span>
                  </a>
                </div>
              </div>

              <div className="p-6 rounded-[4px] bg-[#F5F7F8] border border-[#172A35]/10 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#253746] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[13px] font-bold text-[#172A35]">India Delivery Center</div>
                  <p className="text-[14px] text-[#687078] mt-1">
                    Global Development and Capability Center, Madhapur, Hyderabad
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="p-8 sm:p-10 rounded-[4px] bg-[#F5F7F8] border border-[#172A35]/10">
                <h2 className="text-2xl font-bold text-[#172A35] mb-2">Send an Inquiry</h2>
                <p className="text-[14px] text-[#687078] mb-6">
                  Complete the form below to prepare your inquiry.
                </p>

                <div className="mb-6 p-4 rounded-[4px] bg-white border border-[#172A35]/15 flex items-start gap-3 text-[13.5px] text-[#252A2E]">
                  <AlertCircle className="w-4 h-4 text-[#253746] shrink-0 mt-0.5" />
                  <span>
                    <strong>Note:</strong> This contact form validates your input locally and
                    requires a backend endpoint integration before production deployment. For
                    immediate inquiries, please email{' '}
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="font-semibold text-[#172A35] underline"
                    >
                      {CONTACT_INFO.email}
                    </a>{' '}
                    directly.
                  </span>
                </div>

                {attemptedSubmit && (
                  <div className="mb-6 p-4 rounded-[4px] bg-[#172A35] text-white text-[14px] space-y-2">
                    <div className="font-semibold text-[#527B94]">
                      Form validation passed — backend not configured
                    </div>
                    <p className="text-white/80">
                      No backend submission endpoint is connected in this environment, so your
                      message was not transmitted. You can send these details directly via your
                      email client:
                    </p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                        `[${form.company}] ${form.subject}`
                      )}&body=${encodeURIComponent(
                        `Name: ${form.fullName}\nBusiness Email: ${form.businessEmail}\nCompany: ${form.company}\n\n${form.message}`
                      )}`}
                      className="inline-flex items-center px-4 py-2 text-[13px] font-semibold rounded-[4px] bg-[#527B94] text-white hover:bg-[#43667c]"
                    >
                      Open in Email Client
                    </a>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[13px] font-semibold text-[#172A35] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#172A35]/20 rounded-[4px] focus:outline-none focus:border-[#172A35]"
                        placeholder="Your full name"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-[12px] text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="businessEmail"
                        className="block text-[13px] font-semibold text-[#172A35] mb-1.5"
                      >
                        Business Email *
                      </label>
                      <input
                        id="businessEmail"
                        type="email"
                        value={form.businessEmail}
                        onChange={(e) => setForm({ ...form, businessEmail: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#172A35]/20 rounded-[4px] focus:outline-none focus:border-[#172A35]"
                        placeholder="name@company.com"
                      />
                      {errors.businessEmail && (
                        <p className="mt-1 text-[12px] text-red-700">{errors.businessEmail}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-[13px] font-semibold text-[#172A35] mb-1.5"
                      >
                        Company *
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#172A35]/20 rounded-[4px] focus:outline-none focus:border-[#172A35]"
                        placeholder="Organization name"
                      />
                      {errors.company && (
                        <p className="mt-1 text-[12px] text-red-700">{errors.company}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-[13px] font-semibold text-[#172A35] mb-1.5"
                      >
                        Subject *
                      </label>
                      <input
                        id="subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#172A35]/20 rounded-[4px] focus:outline-none focus:border-[#172A35]"
                        placeholder="GCC Setup / AI / E-Invoicing"
                      />
                      {errors.subject && (
                        <p className="mt-1 text-[12px] text-red-700">{errors.subject}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[13px] font-semibold text-[#172A35] mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#172A35]/20 rounded-[4px] focus:outline-none focus:border-[#172A35]"
                      placeholder="Tell us about your initiative, timeline or GCC goals..."
                    />
                    {errors.message && (
                      <p className="mt-1 text-[12px] text-red-700">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3.5 text-[14px] font-semibold rounded-[4px] bg-[#172A35] text-white hover:bg-[#253746] transition-colors"
                  >
                    Validate &amp; Prepare Inquiry
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
