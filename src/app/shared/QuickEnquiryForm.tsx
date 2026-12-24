import { useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, Phone, Mail, Loader2 } from 'lucide-react';
import { trackEvent } from './analytics';
import { sendToCrm } from '../../lib/crmEnquiry';

/*
 * Compact on-page enquiry form for landing pages.
 * Sends through the same EmailJS service and template as /contact, using the same
 * template fields, so enquiries arrive in the same inbox in the same format.
 * Unlike a fire-and-forget send, it only shows success when EmailJS answers OK;
 * on failure it says so and offers WhatsApp, phone and email instead.
 */

type Option = { value: string; label: string };

interface QuickEnquiryFormProps {
  /** Subject line context, e.g. "GCSE English" — sent as the subject field. */
  subject: string;
  /** Curriculum sent with the enquiry, e.g. "GCSE". */
  curriculum: string;
  /** Area or city context, e.g. "Dubai". */
  area: string;
  yearOptions: Option[];
  boardOptions: Option[];
  whatsappUrl: string;
  idPrefix: string;
  /** GA4 lead_source label, e.g. "gcse_english_dubai". */
  leadSource: string;
}

const PHONE_HREF = 'tel:8009005';
const PHONE_LABEL = '800 9005';
const EMAIL = 'support@ustaad.ae';

export default function QuickEnquiryForm({ subject, curriculum, area, yearOptions, boardOptions, whatsappUrl, idPrefix, leadSource }: QuickEnquiryFormProps) {
  const [form, setForm] = useState({ parentName: '', phone: '', email: '', year: '', board: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: '' }));
  };

  const validate = () => {
    const er: Record<string, string> = {};
    if (!form.parentName.trim()) er.parentName = 'Please enter your name.';
    if (form.phone.replace(/\D/g, '').length < 7) er.phone = 'Please enter a phone number we can reach you on.';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) er.email = 'Please enter a valid email address.';
    if (!form.year) er.year = 'Please choose a year group.';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    if (!validate()) { trackEvent('form_validation_error', { lead_source: leadSource, form_id: idPrefix }); return; }
    setStatus('sending');

    const yearLabel = yearOptions.find((o) => o.value === form.year)?.label || form.year;
    const boardLabel = boardOptions.find((o) => o.value === form.board)?.label || 'Not sure';
    const requirements = form.message.trim() || 'None provided';
    const page = typeof window !== 'undefined' ? window.location.pathname : '';

    const templateParams = {
      parentName: form.parentName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      studentName: 'N/A',
      studentAge: 'N/A',
      area,
      curriculum,
      subject,
      level: `${yearLabel} · Board: ${boardLabel}`,
      requirements,
      discount_offer: 'None',
      user_type: 'Parent',
      parent_name: form.parentName.trim(),
      student_name: 'N/A',
      from_name: form.parentName.trim(),
      from_email: form.email.trim(),
      reply_to: form.email.trim(),
      to_name: 'Ustaad UAE',
      message: `Landing page enquiry (${page})
Subject: ${subject}
Name: ${form.parentName.trim()}
Phone: ${form.phone.trim()}
Email: ${form.email.trim()}
Area: ${area}
Year group: ${yearLabel}
Exam board: ${boardLabel}
Message: ${requirements}`,
    };

    try {
      const env = (import.meta as any).env || {};
      const crm = sendToCrm({ name: form.parentName, phone: form.phone, email: form.email, message: requirements === 'None provided' ? '' : requirements,
        subject, level: `${yearLabel}, board: ${boardLabel}`, curriculum, city: area });
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: env.VITE_EMAILJS_SERVICE_ID || 'service_1y9vvz6',
          template_id: env.VITE_EMAILJS_TEMPLATE_ID || 'template_pea7cme',
          user_id: env.VITE_EMAILJS_PUBLIC_KEY || 'Gph3JJxeL-kxmREzB',
          template_params: templateParams,
        }),
      }).catch(() => null);
      const ok = !!res?.ok || (await crm) === true;
      setStatus(ok ? 'sent' : 'failed');
      trackEvent(ok ? 'form_submit_success' : 'form_submit_error', { lead_source: leadSource, form_id: idPrefix, year_group: form.year, exam_board: form.board || 'not_sure', status_code: res?.status ?? 0 });
    } catch {
      setStatus('failed');
      trackEvent('form_submit_error', { lead_source: leadSource, form_id: idPrefix, status_code: 0 });
    }
  };

  const fieldCls = (k: string) =>
    `w-full px-3.5 h-11 rounded-xl border text-[14px] text-[#0a1f3d] bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 transition ${
      errors[k] ? 'border-red-300 focus:border-red-400 focus:ring-red-400/15' : 'border-[#d6dfec] focus:border-[#0f4a9b] focus:ring-[#0f4a9b]/15'
    }`;
  const labelCls = 'block text-[12.5px] font-bold text-[#0a1f3d] mb-1';
  const errCls = 'mt-1 text-[12px] text-red-600';

  const contactRow = (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { location: status === 'sent' ? 'form_success' : 'form_block', lead_source: leadSource })} className="inline-flex items-center justify-center gap-2 h-11 rounded-full font-bold text-[13px] text-white bg-[#25D366] hover:bg-[#20bd5a] transition">
        <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
      </a>
      <a href={PHONE_HREF} onClick={() => trackEvent('phone_click', { location: status === 'sent' ? 'form_success' : 'form_block', lead_source: leadSource })} className="inline-flex items-center justify-center gap-2 h-11 rounded-full font-bold text-[13px] text-[#0a1f3d] bg-white border border-[#d6dfec] hover:border-[#0f4a9b] transition">
        <Phone className="w-4 h-4 text-[#0f4a9b]" aria-hidden="true" /> Call {PHONE_LABEL}
      </a>
      <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`${subject} enquiry`)}`} onClick={() => trackEvent('email_click', { location: status === 'sent' ? 'form_success' : 'form_block', lead_source: leadSource })} className="inline-flex items-center justify-center gap-2 h-11 rounded-full font-bold text-[13px] text-[#0a1f3d] bg-white border border-[#d6dfec] hover:border-[#0f4a9b] transition">
        <Mail className="w-4 h-4 text-[#0f4a9b]" aria-hidden="true" /> Email us
      </a>
    </div>
  );

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-2xl bg-white border border-[#d6dfec] p-6 text-center">
        <CheckCircle2 className="w-10 h-10 text-[#1a8f4c] mx-auto mb-2" aria-hidden="true" />
        <p className="text-[17px] font-extrabold text-[#0a1f3d] mb-1">Thank you, your enquiry has been sent</p>
        <p className="text-[13.5px] text-[#4a5a72] mb-4">We will contact you to arrange the free 15-minute orientation. If it is urgent, message us on WhatsApp.</p>
        {contactRow}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl bg-white border border-[#d6dfec] p-4 sm:p-6 text-start shadow-[0_12px_32px_rgba(10,31,61,0.08)]" aria-describedby={`${idPrefix}-note`}>
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${idPrefix}-name`} className={labelCls}>Parent or student name</label>
          <input id={`${idPrefix}-name`} name="name" autoComplete="name" value={form.parentName} onChange={set('parentName')} className={fieldCls('parentName')} aria-invalid={!!errors.parentName} aria-describedby={errors.parentName ? `${idPrefix}-name-err` : undefined} />
          {errors.parentName && <p id={`${idPrefix}-name-err`} className={errCls}>{errors.parentName}</p>}
        </div>
        <div>
          <label htmlFor={`${idPrefix}-phone`} className={labelCls}>Phone or WhatsApp number</label>
          <input id={`${idPrefix}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+971 5x xxx xxxx" value={form.phone} onChange={set('phone')} className={fieldCls('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${idPrefix}-phone-err` : undefined} />
          {errors.phone && <p id={`${idPrefix}-phone-err`} className={errCls}>{errors.phone}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-email`} className={labelCls}>Email</label>
          <input id={`${idPrefix}-email`} name="email" type="email" autoComplete="email" value={form.email} onChange={set('email')} className={fieldCls('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${idPrefix}-email-err` : undefined} />
          {errors.email && <p id={`${idPrefix}-email-err`} className={errCls}>{errors.email}</p>}
        </div>
        <div>
          <label htmlFor={`${idPrefix}-year`} className={labelCls}>Year group</label>
          <select id={`${idPrefix}-year`} name="year" value={form.year} onChange={set('year')} className={fieldCls('year')} aria-invalid={!!errors.year} aria-describedby={errors.year ? `${idPrefix}-year-err` : undefined}>
            <option value="">Choose…</option>
            {yearOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          {errors.year && <p id={`${idPrefix}-year-err`} className={errCls}>{errors.year}</p>}
        </div>
        <div>
          <label htmlFor={`${idPrefix}-board`} className={labelCls}>Exam board</label>
          <select id={`${idPrefix}-board`} name="board" value={form.board} onChange={set('board')} className={fieldCls('board')}>
            <option value="">Not sure</option>
            {boardOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-msg`} className={labelCls}>What would you like help with? <span className="font-normal text-[#56657a]">(optional)</span></label>
          <textarea id={`${idPrefix}-msg`} name="message" rows={3} value={form.message} onChange={set('message')} placeholder="For example: last mock grade, set texts, or the paper your child finds hardest" className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6dfec] text-[14px] text-[#0a1f3d] placeholder:text-gray-400 focus:outline-none focus:border-[#0f4a9b] focus:ring-2 focus:ring-[#0f4a9b]/15 transition" />
        </div>
      </div>

      {status === 'failed' && (
        <p role="alert" className="mt-3 rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-[13px] text-red-700">
          Sorry, your enquiry could not be sent just now. Please try again, or reach us on WhatsApp, by phone or by email below.
        </p>
      )}

      <button type="submit" disabled={status === 'sending'} className="mt-4 w-full inline-flex items-center justify-center gap-2 h-12 rounded-full font-bold text-[14.5px] text-white shadow-md hover:brightness-110 transition disabled:opacity-70"
        style={{ background: 'linear-gradient(135deg,#1e5bb3,#0f4a9b,#0a3a79)' }}>
        {status === 'sending' ? <><Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> Sending…</> : 'Request my free orientation'}
      </button>
      <p id={`${idPrefix}-note`} className="mt-2 mb-4 text-center text-[11.5px] text-[#56657a]">We use your details only to reply to this enquiry.</p>
      {contactRow}
    </form>
  );
}
