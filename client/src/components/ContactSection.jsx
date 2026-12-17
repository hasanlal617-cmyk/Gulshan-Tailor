import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import toast from 'react-hot-toast';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import api from '../api/axios';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_OPTIONS = [
  'Kurta & Paijama Suit',
  'Kurta & Salwar Suit',
  'Kurta Embroidery',
  'Kurta & Pant',
  'Pathani Suit',
  'Aligadh Suit',
  'Chudidar Suit',
  'Lungies - Rumal - Topi',
  'Show Button & Attar',
  'Suiting, Shirting Material',
];

export const ContactSection = () => {
  const sectionRef = useRef(null);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Kurta & Paijama Suit',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      toast.error('Please enter your name, phone number, and requirement.');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/enquiries', form);
      toast.success('Enquiry sent! We will contact you shortly.');
      setSubmitted(true);
      setForm({
        name: '',
        phone: '',
        email: '',
        service: 'Kurta & Paijama Suit',
        message: '',
      });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not send enquiry. Please call us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#174B35] py-14 text-white sm:py-20 lg:py-24"
    >
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#087A45]/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#E87932]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Business Contact Details */}
          <div className="contact-reveal flex min-w-0 flex-col justify-between rounded-3xl border border-white/15 bg-[#087A45]/35 p-5 backdrop-blur-sm sm:p-8 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#F4A16B]">
                <span className="h-2 w-2 rounded-full bg-[#E87932]" />
                Get In Touch
              </span>

              <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-4xl">
                Book Your Stitching Consultation
              </h2>
              <div className="mt-3 h-1 w-16 rounded-full bg-[#E87932]" />

              <p className="mt-4 text-sm leading-relaxed text-white/85">
                Have fabric ready or need quick alterations? Call us directly, message us on
                WhatsApp, or drop your requirement in the form.
              </p>

              {/* Master Contacts */}
              <div className="mt-8 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-[#174B35]/70 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F4A16B]">
                    Direct Phone Numbers
                  </p>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                    <a
                      href="tel:9820108474"
                      className="group flex items-center gap-2.5 rounded-xl bg-white/10 p-3 transition-colors hover:bg-[#E87932]"
                    >
                      <Phone className="h-4 w-4 text-[#F4A16B] group-hover:text-white" />
                      <div>
                        <p className="text-[11px] font-medium text-white/80">Juned U. Lal</p>
                        <p className="text-sm font-extrabold text-white">9820108474</p>
                      </div>
                    </a>

                    <a
                      href="tel:9820104696"
                      className="group flex items-center gap-2.5 rounded-xl bg-white/10 p-3 transition-colors hover:bg-[#E87932]"
                    >
                      <Phone className="h-4 w-4 text-[#F4A16B] group-hover:text-white" />
                      <div>
                        <p className="text-[11px] font-medium text-white/80">Zaid U. Lal</p>
                        <p className="text-sm font-extrabold text-white">9820104696</p>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#174B35]/70 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E87932]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#F4A16B]">
                      Shop Address
                    </p>
                    <p className="mt-1 text-sm font-medium text-white/90">
                      Habib Park Shop No.1, Opp. Jogeshwari Rly Stn. (W), Mumbai - 400 102.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#174B35]/70 p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#E87932]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#F4A16B]">
                      Working Hours
                    </p>
                    <p className="mt-1 text-sm font-medium text-white/90">
                      11:00 a.m. to 8:00 p.m. &bull;{' '}
                      <span className="font-bold text-[#F4A16B]">THURSDAY CLOSED</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Green WhatsApp Button */}
            <div className="mt-8">
              <a
                href="https://wa.me/919820108474?text=Hello%20Gulshan%20Tailor%2C%20I%20would%20like%20to%20enquire%20about%20tailoring."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#087A45] px-6 py-4 text-sm font-bold text-white shadow-lg ring-1 ring-white/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E87932] hover:ring-[#E87932]"
              >
                <MessageCircle className="h-5 w-5" />
                Chat on WhatsApp (9820108474)
              </a>
            </div>
          </div>

          {/* Right White Customer Enquiry Form */}
          <div className="contact-reveal min-w-0 rounded-3xl bg-white p-5 text-[#252525] shadow-2xl sm:p-10 lg:col-span-7">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-extrabold text-[#174B35] sm:text-2xl">
                  Send an Enquiry
                </h3>
                <p className="mt-1 text-sm text-[#252525]/70">
                  Tell us what garment you need stitched or altered.
                </p>
              </div>
              <span className="hidden rounded-full bg-[#F8F7F2] px-3.5 py-1.5 text-xs font-bold text-[#E87932] sm:inline-block">
                Quick Response
              </span>
            </div>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#087A45]/20 bg-[#F8F7F2] p-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#087A45]" />
                <h4 className="mt-4 text-xl font-bold text-[#174B35]">
                  Thank You! Enquiry Received
                </h4>
                <p className="mt-2 text-sm text-[#252525]/75">
                  Juned U. Lal or Zaid U. Lal will reach out to you soon. You can also visit
                  us directly opposite Jogeshwari Rly Stn (W).
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-brand-primary mt-6 rounded-xl px-6 py-2.5 text-sm font-bold"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#174B35]">
                      Your Name <span className="text-[#E87932]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Imran Khan"
                      className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] px-4 py-3 text-base text-[#252525] outline-none transition-colors focus:border-[#087A45] focus:bg-white sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#174B35]">
                      Phone Number <span className="text-[#E87932]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g. 98XXXXXXXX"
                      className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] px-4 py-3 text-base text-[#252525] outline-none transition-colors focus:border-[#087A45] focus:bg-white sm:text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#174B35]">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] px-4 py-3 text-base text-[#252525] outline-none transition-colors focus:border-[#087A45] focus:bg-white sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#174B35]">
                      Service Required
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] px-4 py-3 text-base font-medium text-[#252525] outline-none transition-colors focus:border-[#087A45] focus:bg-white sm:text-sm"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#174B35]">
                    Stitching / Alteration Details <span className="text-[#E87932]">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share fabric type, number of garments, preferred delivery date, or alteration details..."
                    className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] px-4 py-3 text-base text-[#252525] outline-none transition-colors focus:border-[#087A45] focus:bg-white sm:text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-brand-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-bold shadow-md disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Enquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Tailoring Enquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
