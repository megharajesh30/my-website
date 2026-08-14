import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { ContactFormData } from '../types';
import { Mail, MapPin, Linkedin, Send, Copy, Check, Sparkles, Phone } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Trigger mailto link for direct sending
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      formData.subject || 'Opportunity Inquiry'
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-20 bg-white border-t border-[#DCE4E8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="font-inter text-xs font-bold uppercase tracking-widest text-[#0D9488] bg-[#F8FAFC] px-3.5 py-1.5 rounded-[20px] border border-[#DCE4E8]">
            Get In Touch
          </span>
          <h2 className="font-poppins text-3xl sm:text-[32px] font-bold text-[#0F172A] mt-3 tracking-tight">
            Let’s Connect
          </h2>
          <p className="font-inter text-[#475569] mt-2 text-base">
            Open for entry-level IT positions, internships, and graduate software opportunities.
          </p>
          <div className="w-16 h-1 bg-[#0D9488] mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Contact Details Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#F8FAFC] rounded-[16px] p-6 border border-[#DCE4E8] flex items-start gap-4 shadow-2xs hover:border-[#14B8A6] transition-colors">
              <div className="w-12 h-12 rounded-[12px] bg-white border border-[#DCE4E8] text-[#0D9488] flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <span className="font-inter text-xs font-bold uppercase text-[#0F172A] tracking-wider">
                  Direct Email
                </span>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="block font-poppins text-[#0F172A] font-bold text-base hover:text-[#0D9488] transition-colors mt-0.5 break-all"
                >
                  {personalInfo.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="mt-2 font-inter text-xs font-semibold text-[#0D9488] hover:text-[#115E59] inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0D9488]" />
                      <span className="text-[#0D9488]">Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="bg-[#F8FAFC] rounded-[16px] p-6 border border-[#DCE4E8] flex items-start gap-4 shadow-2xs hover:border-[#14B8A6] transition-colors">
              <div className="w-12 h-12 rounded-[12px] bg-white border border-[#DCE4E8] text-[#0F172A] flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="font-inter text-xs font-bold uppercase text-[#0F172A] tracking-wider">
                  Phone Number
                </span>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="block font-poppins text-[#0F172A] font-bold text-base hover:text-[#0D9488] transition-colors mt-0.5"
                >
                  +91 {personalInfo.phone}
                </a>
                <span className="font-inter text-xs text-[#475569] mt-1 block">
                  Available for phone calls & WhatsApp
                </span>
              </div>
            </div>

            <div className="bg-[#F8FAFC] rounded-[16px] p-6 border border-[#DCE4E8] flex items-start gap-4 shadow-2xs hover:border-[#14B8A6] transition-colors">
              <div className="w-12 h-12 rounded-[12px] bg-white border border-[#DCE4E8] text-[#0D9488] flex items-center justify-center shrink-0">
                <Linkedin className="w-6 h-6" />
              </div>
              <div>
                <span className="font-inter text-xs font-bold uppercase text-[#0F172A] tracking-wider">
                  LinkedIn Profile
                </span>
                <p className="font-poppins text-[#0F172A] font-bold text-base mt-0.5">
                  {personalInfo.linkedIn}
                </p>
                <span className="font-inter text-xs text-[#475569] mt-1 block">
                  Connect on LinkedIn for networking
                </span>
              </div>
            </div>

            <div className="bg-[#F8FAFC] rounded-[16px] p-6 border border-[#DCE4E8] flex items-start gap-4 shadow-2xs hover:border-[#14B8A6] transition-colors">
              <div className="w-12 h-12 rounded-[12px] bg-white border border-[#DCE4E8] text-[#0F172A] flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="font-inter text-xs font-bold uppercase text-[#0F172A] tracking-wider">
                  Location
                </span>
                <p className="font-poppins text-[#0F172A] font-bold text-base mt-0.5">
                  {personalInfo.location}
                </p>
                <p className="font-inter text-xs text-[#475569] mt-1">
                  Hosakote Taluk, Bengaluru Rural District, Karnataka
                </p>
              </div>
            </div>

            <div className="p-6 rounded-[16px] bg-[#0F172A] text-white space-y-2 border border-[#DCE4E8]/20 relative overflow-hidden shadow-md">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#14B8A6]/15 rounded-full blur-xl pointer-events-none"></div>
              <div className="flex items-center gap-2 text-[#14B8A6] font-inter font-bold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-[#14B8A6]" />
                <span>Fresher Ready</span>
              </div>
              <h4 className="font-poppins font-bold text-lg">Eager to contribute and learn</h4>
              <p className="font-inter text-xs text-slate-200 leading-relaxed">
                Ready to adapt quickly to corporate tech stacks, agile methodology, and software development teams.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F8FAFC] border border-[#DCE4E8] rounded-[16px] p-6 sm:p-8 shadow-xs">
              <h3 className="font-poppins text-xl font-bold text-[#0F172A] mb-6 flex items-center gap-2">
                <Send className="w-5 h-5 text-[#0D9488]" />
                <span>Send a Message</span>
              </h3>

              {submitted && (
                <div className="mb-6 p-4 rounded-[12px] bg-white border border-[#DCE4E8] text-[#0F172A] font-inter text-sm font-medium flex items-center gap-2">
                  <Check className="w-5 h-5 text-[#0D9488]" />
                  <span>Your email client was opened with the message drafted! Thank you.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 font-inter">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#0F172A] mb-1.5">
                      Your Name <span className="text-[#0D9488]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Recruiter / HR Manager"
                      className="w-full px-4 py-3 rounded-[10px] bg-white border border-[#DCE4E8] text-[#475569] text-sm focus:outline-none focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-[#0F172A] mb-1.5">
                      Your Email <span className="text-[#0D9488]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. hr@company.com"
                      className="w-full px-4 py-3 rounded-[10px] bg-white border border-[#DCE4E8] text-[#475569] text-sm focus:outline-none focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#0F172A] mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Interview Opportunity for BCA Graduate"
                    className="w-full px-4 py-3 rounded-[10px] bg-white border border-[#DCE4E8] text-[#475569] text-sm focus:outline-none focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#0F172A] mb-1.5">
                    Message <span className="text-[#0D9488]">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full px-4 py-3 rounded-[10px] bg-white border border-[#DCE4E8] text-[#475569] text-sm focus:outline-none focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488] resize-none transition-all"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-[10px] bg-[#0F766E] hover:bg-[#115E59] text-white font-inter font-semibold text-base transition-all shadow-md shadow-[#0F766E]/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Email Message</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
