import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Info,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCars } from '../context/CarContext';
import { showroomInfo } from '../data/testimonials';
import { validateContactForm } from '../utils/validation';
import Button from '../components/common/Button';
import { usePageMeta } from '../utils/usePageMeta';

export default function Contact() {
  usePageMeta(
    'Contact Showroom',
    'Get in touch with Aurelia Motors in Mumbai to schedule a private showroom appointment or inquire about our certified vehicle inventory.'
  );

  const location = useLocation();
  const { currentUser } = useAuth();
  const { inquiries, submitInquiry } = useCars();

  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    mobile: currentUser?.mobile || '',
    subject: location.state?.subject || '',
    message: location.state?.message || '',
  });

  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState(null);

  useEffect(() => {
    if (location.state?.subject || location.state?.message) {
      setFormData((prev) => ({
        ...prev,
        subject: location.state.subject || prev.subject,
        message: location.state.message || prev.message,
      }));
    }
  }, [location.state]);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (statusMessage?.type === 'error') {
      setStatusMessage(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateContactForm(formData);

    if (!isValid) {
      setErrors(validationErrors);
      setStatusMessage({
        type: 'error',
        text: 'Please correct the highlighted fields before submitting your inquiry.',
      });
      return;
    }

    const saved = submitInquiry({
      name: formData.name.trim(),
      email: formData.email.trim(),
      mobile: formData.mobile.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    });

    setErrors({});
    setStatusMessage({
      type: 'success',
      text: `Demo inquiry recorded in memory (Reference #${saved.referenceId}). Because this is a static frontend demonstration, no external email was sent.`,
    });

    setFormData((prev) => ({
      ...prev,
      subject: '',
      message: '',
    }));
  };

  const inputClass = (hasError) =>
    `mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-[#111827] transition-colors focus:outline-none ${
      hasError
        ? 'border-red-400 bg-red-50/40 focus:border-red-500'
        : 'border-gray-200 bg-[#F3F4F6]/60 focus:border-[#C5A46D] focus:bg-white'
    }`;

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-[#09090B] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
            Concierge &amp; Appointments
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
            Contact Our Showroom
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Arrange a private vehicle inspection, request specification dossiers, or visit our
            Worli Sea Face gallery in person.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-[#111827]">
              Send an Inquiry
            </h2>
            <p className="mt-1.5 text-sm text-gray-600">
              Complete the form below to log a demonstration inquiry during this session.
            </p>

            {/* Demo Notice */}
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B39058]" aria-hidden="true" />
              <span>
                Frontend Demonstration Notice: Form submissions are stored purely in JavaScript
                memory for preview purposes and reset on page refresh. No actual emails are sent.
              </span>
            </div>

            {statusMessage && (
              <div
                role="alert"
                className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                  statusMessage.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-red-200 bg-red-50 text-red-800'
                }`}
              >
                {statusMessage.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-gray-700 uppercase">
                    Customer Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange('name')}
                    placeholder="e.g., Aarav Sharma"
                    aria-invalid={Boolean(errors.name)}
                    className={inputClass(errors.name)}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-gray-700 uppercase">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange('email')}
                    placeholder="name@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={inputClass(errors.email)}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-mobile" className="block text-xs font-semibold text-gray-700 uppercase">
                    Mobile Number *
                  </label>
                  <input
                    id="contact-mobile"
                    type="tel"
                    value={formData.mobile}
                    onChange={handleChange('mobile')}
                    placeholder="+91 98200 11223"
                    aria-invalid={Boolean(errors.mobile)}
                    className={inputClass(errors.mobile)}
                  />
                  {errors.mobile && <p className="mt-1.5 text-xs text-red-600">{errors.mobile}</p>}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-gray-700 uppercase">
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange('subject')}
                    placeholder="Private viewing / Vehicle inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    className={inputClass(errors.subject)}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.subject}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-gray-700 uppercase">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange('message')}
                  placeholder="Share preferred appointment timing or specific vehicle questions..."
                  aria-invalid={Boolean(errors.message)}
                  className={inputClass(errors.message)}
                />
                {errors.message && <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>}
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                <Send className="h-4 w-4" aria-hidden="true" />
                Submit Inquiry
              </Button>
            </form>

            {/* Session Recorded Inquiries */}
            {inquiries.length > 0 && (
              <div className="mt-8 border-t border-gray-200 pt-6">
                <h3 className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
                  Session In-Memory Inquiries ({inquiries.length})
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {inquiries.slice(0, 3).map((item) => (
                    <li
                      key={item.id}
                      className="rounded-xl border border-gray-100 bg-[#F3F4F6]/70 px-4 py-3 text-xs"
                    >
                      <div className="flex items-center justify-between font-semibold text-[#111827]">
                        <span>{item.subject}</span>
                        <span className="text-[#9A7A44]">{item.referenceId}</span>
                      </div>
                      <p className="mt-1 text-gray-600">
                        {item.name} ({item.email}) &bull; Recorded at {item.submittedAt}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Showroom Information Sidebar */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl bg-[#111827] p-7 text-white shadow-sm sm:p-8">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
                Flagship Showroom
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold">
                {showroomInfo.name} Mumbai
              </h2>

              <ul className="mt-6 space-y-5 text-sm text-gray-300">
                <li className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Showroom Address</p>
                    <p className="mt-0.5 text-gray-400">{showroomInfo.address}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Direct Concierge</p>
                    <p className="mt-0.5 text-gray-400">
                      {showroomInfo.phone} &bull; {showroomInfo.conciergeMobile}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Email Desk</p>
                    <p className="mt-0.5 text-gray-400">{showroomInfo.email}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Business Hours</p>
                    <div className="mt-1 space-y-1 text-gray-400">
                      {showroomInfo.hours.map((slot) => (
                        <p key={slot.days}>
                          <span className="text-gray-200">{slot.days}:</span> {slot.time}
                        </p>
                      ))}
                    </div>
                  </div>
                </li>
              </ul>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                  Connect With Us
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <a
                    href="#instagram"
                    onClick={(e) => e.preventDefault()}
                    aria-label="Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-gray-300 transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a
                    href="#linkedin"
                    onClick={(e) => e.preventDefault()}
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-gray-300 transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href="#youtube"
                    onClick={(e) => e.preventDefault()}
                    aria-label="YouTube"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-gray-300 transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
                  >
                    <Youtube className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-[#F3F4F6] p-6">
              <h3 className="font-display text-lg font-semibold text-[#111827]">
                Private Test Drive Protocol
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-gray-600">
                Visitors arriving for scheduled test drives enjoy dedicated valet parking at our
                Worli Promenade entrance, followed by a curated route briefing with a brand
                specialist.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

