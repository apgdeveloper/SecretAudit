import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Building, BarChart3, MapPin, CheckCircle2, Quote, ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';

export default function Home() {
  const statDetails = [
    { icon: <Search className="text-accent" />, val: "500+", label: "Audits Completed" },
    { icon: <Building className="text-accent" />, val: "50+", label: "Businesses Served" },
    { icon: <BarChart3 className="text-accent" />, val: "15+", label: "Industries Covered" },
    { icon: <MapPin className="text-accent" />, val: "Tricity", label: "Coverage" },
  ];

  const features = [
    { title: "Data-Driven Reports", desc: "Not just written feedback. Interactive charts and scores." },
    { title: "Actionable Insights", desc: "Exactly what to fix and how to fix it." },
    { title: "100% Confidential", desc: "Your staff never knows. Results are unbiased." },
    { title: "48 Hour Delivery", desc: "Fast turnaround so you can act quickly." },
  ];

  const testimonials = [
    {
      text: "SecretAudit showed us exactly where we were losing customers. The report was so detailed and visual — our entire management team could understand it instantly.",
      author: "Rajiv Sharma",
      role: "Owner, Café Ambrosia, Sector 17"
    },
    {
      text: "We had no idea our staff was behaving differently when managers weren't around. SecretAudit caught issues we never would have found ourselves.",
      author: "Priya Mehta",
      role: "GM, AutoEdge Showroom, Mohali"
    },
    {
      text: "The monthly tracking report helps us see improvement over time. Best investment we made for our customer experience.",
      author: "Harpreet Singh",
      role: "Director, MedPlus Clinic, Panchkula"
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 bg-bg-dark">
        {/* Pattern Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <Reveal>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
                Do You Really Know What Your Customers Experience <span className="text-accent underline decoration-4 underline-offset-8">When You're Not Watching?</span>
              </h1>
            </Reveal>
            <Reveal>
              <p className="text-lg md:text-xl text-white/70 max-w-2xl mb-10 leading-relaxed">
                SecretAudit sends trained undercover visitors to your business and delivers a detailed analytics report — so you can fix problems before they cost you customers.
              </p>
            </Reveal>
            <Reveal>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://wa.me/917986625492" 
                  className="bg-accent text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-accent/90 transition-all shadow-xl hover:shadow-accent/20 text-center"
                >
                  Get Your Free Audit
                </a>
                <Link 
                  to="/sample-report" 
                  className="bg-white/10 text-white backdrop-blur-md border border-white/20 px-8 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all text-center"
                >
                  See Sample Report
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
        
        {/* Floating Accent */}
        <div className="absolute bottom-20 right-10 lg:right-20 hidden lg:block opacity-50">
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Search size={200} className="text-accent/20" />
          </motion.div>
        </div>
      </section>

      {/* Trust Bar Section */}
      <section className="py-12 bg-white relative">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {statDetails.map((stat, i) => (
              <div key={i} className="w-full">
                <Reveal width="100%">
                  <div className="flex flex-col items-center text-center p-6 border-r last:border-0 border-primary/5">
                    <div className="mb-4">{stat.icon}</div>
                    <div className="text-3xl font-bold text-primary mb-1">{stat.val}</div>
                    <div className="text-sm text-primary/60 font-medium uppercase tracking-wider">{stat.label}</div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Process Section */}
      <section className="py-24 bg-bg-light">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal width="100%">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">How SecretAudit Works</h2>
              <div className="h-1.5 w-24 bg-accent mx-auto rounded-full"></div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connector Line */}
            <div className="hidden md:block absolute top-1/3 left-0 w-full h-0.5 bg-accent/10 -z-10"></div>
            
            {[
              { 
                step: "01", 
                title: "We Visit", 
                desc: "Our trained auditor visits your outlet as a regular customer. You never know we're there." 
              },
              { 
                step: "02", 
                title: "We Observe", 
                desc: "We evaluate every touchpoint — staff, ambience, service speed, billing, and more." 
              },
              { 
                step: "03", 
                title: "You Get Data", 
                desc: "You receive a visual analytics report within 48 hours with clear findings and action points." 
              },
            ].map((item, i) => (
              <div key={i}>
                <Reveal>
                  <div className="relative group">
                    <div className="bg-white p-10 rounded-3xl shadow-sm border border-primary/5 hover:shadow-xl hover:border-accent/20 transition-all duration-300">
                      <span className="text-6xl font-black text-accent/10 absolute top-4 right-8 group-hover:text-accent/20 transition-colors">
                        {item.step}
                      </span>
                      <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                      <p className="text-primary/70 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              to="/how-it-works" 
              className="inline-flex items-center gap-2 text-accent font-bold hover:gap-4 transition-all"
            >
              See detailed process <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why SecretAudit Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <Reveal>
                <h2 className="text-3xl md:text-5xl font-bold mb-8">Why Chandigarh Businesses Choose SecretAudit</h2>
              </Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {features.map((feature, i) => (
                  <div key={i}>
                    <Reveal>
                      <div className="flex gap-4">
                        <div className="mt-1">
                          <CheckCircle2 className="text-success" size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg mb-2">{feature.title}</h4>
                          <p className="text-sm text-primary/60">{feature.desc}</p>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <Reveal>
                <div className="bg-primary/5 rounded-3xl p-8 transform rotate-3">
                  <div className="bg-white rounded-2xl shadow-2xl p-6 transform -rotate-3 overflow-hidden border border-primary/10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white">
                        <BarChart3 size={24} />
                      </div>
                      <div>
                        <div className="font-bold">Café Delight</div>
                        <div className="text-xs text-primary/40">Audit Score: 78%</div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="h-3 w-full bg-primary/5 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-accent" 
                          initial={{ width: 0 }}
                          whileInView={{ width: '78%' }}
                          transition={{ duration: 1.5 }}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="h-20 bg-primary/5 rounded-xl"></div>
                        <div className="h-20 bg-primary/5 rounded-xl"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 bg-bg-light">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal width="100%">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">What Our Clients Say</h2>
              <div className="h-1.5 w-24 bg-accent mx-auto rounded-full"></div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i}>
                <Reveal>
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-primary/5 flex flex-col h-full hover:-translate-y-2 transition-transform">
                    <Quote className="text-accent/20 mb-6" size={40} />
                    <p className="text-primary/80 italic mb-8 flex-grow leading-relaxed">"{t.text}"</p>
                    <div>
                      <div className="font-bold text-primary">{t.author}</div>
                      <div className="text-sm text-primary/40">{t.role}</div>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-bg-dark -z-20"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/10 blur-[120px] -z-10 translate-x-1/2"></div>
        
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <Reveal width="100%">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Ready to Know Your Customer's Truth?</h2>
            <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto">First audit is completely FREE. No commitment. No hidden charges.</p>
            <a 
              href="https://wa.me/917986625492" 
              className="bg-accent text-white px-12 py-5 rounded-full text-xl font-bold hover:bg-accent/90 transition-all shadow-2xl hover:shadow-accent/40 inline-block"
            >
              Start Your Free Audit Today
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
