import { Reveal } from '../components/Reveal';
import React, { useState } from 'react';
import { MessageCircle, Mail, MapPin, Clock, ChevronDown, ChevronUp } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "How much does it cost?",
      a: "Your first audit is completely free. Paid plans start based on business size and audit frequency. Contact us for a custom quote based on your requirements."
    },
    {
      q: "Will my staff know about the audit?",
      a: "Never. Our auditors are trained professionals who visit as completely normal customers. They interact naturally, and results are 100% unbiased. Your staff will think they served a regular customer."
    },
    {
      q: "How long does an audit take?",
      a: "The visit typically takes 30-60 minutes depending on your business type. A car showroom visit might take longer than a coffee shop. Your visual report is delivered within 48 hours of the visit."
    },
    {
      q: "How many times should I audit?",
      a: "We recommend monthly audits to effectively track improvements over time. Most clients see significant positive changes within just 3 months of regular auditing."
    },
    {
      q: "Is this legal?",
      a: "Yes, completely. Mystery shopping and customer experience auditing is a globally accepted and legal business practice used by thousands of top companies worldwide to maintain standards."
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mb-16">
          <Reveal width="100%">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Start Your <span className="text-accent underline decoration-4">Free Audit</span> Today.</h1>
            <p className="text-xl text-primary/60 leading-relaxed">
              Tell us about your business and we'll get back to you within 2 hours with an audit proposal. No strings attached.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Contact Form */}
          <Reveal width="100%">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-primary/5 border border-primary/5">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto mb-6">
                    <MessageCircle size={40} />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">Request Sent!</h3>
                  <p className="text-primary/60">Thank you for reaching out. We will contact you within 2 hours on your provided phone number.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-accent font-bold hover:underline"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-primary/40">Your Name*</label>
                      <input required type="text" className="w-full bg-bg-light border-0 rounded-xl px-5 py-4 focus:ring-2 focus:ring-accent outline-none font-medium" placeholder="Ex: Rahul Malhotra" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-primary/40">Business Name*</label>
                      <input required type="text" className="w-full bg-bg-light border-0 rounded-xl px-5 py-4 focus:ring-2 focus:ring-accent outline-none font-medium" placeholder="Ex: Café Delight" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-primary/40">Industry</label>
                      <select className="w-full bg-bg-light border-0 rounded-xl px-5 py-4 focus:ring-2 focus:ring-accent outline-none font-medium appearance-none">
                        <option>Restaurants & Cafes</option>
                        <option>Retail Stores</option>
                        <option>Car Showrooms</option>
                        <option>Clinics & Hospitals</option>
                        <option>Banks & Finance</option>
                        <option>Hotels & Resorts</option>
                        <option>Salons & Spas</option>
                        <option>Education Centres</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-primary/40">City</label>
                      <select className="w-full bg-bg-light border-0 rounded-xl px-5 py-4 focus:ring-2 focus:ring-accent outline-none font-medium appearance-none">
                        <option>Chandigarh</option>
                        <option>Mohali</option>
                        <option>Panchkula</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-primary/40">Phone Number*</label>
                    <input required type="tel" className="w-full bg-bg-light border-0 rounded-xl px-5 py-4 focus:ring-2 focus:ring-accent outline-none font-medium" placeholder="+91 9XXXX XXXXX" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-primary/40">What do you want to measure?</label>
                    <textarea rows={4} className="w-full bg-bg-light border-0 rounded-xl px-5 py-4 focus:ring-2 focus:ring-accent outline-none font-medium" placeholder="Staff behavior, wait times, cleanliness issues, etc."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-accent text-white py-5 rounded-xl font-bold text-lg hover:bg-accent/90 transition-all shadow-xl shadow-accent/20">
                    Request Free Audit
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Contact Details */}
          <div className="space-y-12">
            <div>
              <Reveal>
                <div className="space-y-8">
                  <div className="flex gap-6 items-start">
                    <div className="w-14 h-14 bg-accent/10 text-accent rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-accent/5">
                      <MessageCircle size={28} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">Chat with us directly</h4>
                      <p className="text-primary/60 mb-4 font-medium">Instant answers via WhatsApp</p>
                      <a href="https://wa.me/917986625492" className="inline-block bg-accent/10 text-accent px-6 py-2 rounded-full font-bold hover:bg-accent hover:text-white transition-all text-sm">Open WhatsApp</a>
                    </div>
                  </div>

                  <div className="flex gap-6 items-start">
                    <div className="w-14 h-14 bg-accent/10 text-accent rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-accent/5">
                      <Mail size={28} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">Email Address</h4>
                      <p className="text-primary/60 font-medium">hello@secretaudit.in</p>
                    </div>
                  </div>

                  <div className="flex gap-6 items-start">
                    <div className="w-14 h-14 bg-accent/10 text-accent rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-accent/5">
                      <MapPin size={28} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">Based in Chandigarh</h4>
                      <p className="text-primary/60 font-medium">Serving the Tricity: Chandigarh, Mohali, Panchkula</p>
                    </div>
                  </div>

                  <div className="flex gap-6 items-start">
                    <div className="w-14 h-14 bg-success/10 text-success rounded-2xl flex items-center justify-center shrink-0">
                      <Clock size={28} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">Fast Response</h4>
                      <p className="text-primary/60 font-medium italic underline decoration-success/30 decoration-2">Guaranteed within 2 hours on working days</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <section className="pt-24 border-t border-primary/5">
          <div className="max-w-4xl mx-auto">
            <Reveal width="100%">
              <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
            </Reveal>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i}>
                  <Reveal width="100%">
                    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-primary/5">
                      <button 
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        className="w-full flex items-center justify-between p-6 md:p-8 text-left hover:bg-bg-light transition-colors"
                      >
                        <span className="font-bold text-lg pr-8">{faq.q}</span>
                        {openFaq === i ? <ChevronUp size={24} className="text-accent" /> : <ChevronDown size={24} className="text-accent" />}
                      </button>
                      {openFaq === i && (
                        <div className="px-6 md:px-8 pb-8 animate-in fade-in slide-in-from-top-2 duration-300">
                          <p className="text-primary/60 leading-relaxed font-medium">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
