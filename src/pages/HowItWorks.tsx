import { Reveal } from '../components/Reveal';
import { CheckCircle2, UserCheck, Search, Database, BarChart3, Mail, MessageSquare } from 'lucide-react';

export default function HowItWorks() {
  const processSteps = [
    { 
      title: "You Contact Us", 
      desc: "Tell us about your business, location, and what you want to measure. We'll set up a quick 10-minute briefing.",
      icon: <MessageSquare size={32} />
    },
    { 
      title: "We Design Your Audit", 
      desc: "We create a custom checklist based on your industry, brand standards, and specific operational concerns.",
      icon: <Database size={32} />
    },
    { 
      title: "We Brief Our Auditor", 
      desc: "A trained, professional evaluator is assigned. They are fully briefed on your specific business profile and scenarios.",
      icon: <UserCheck size={32} />
    },
    { 
      title: "The Secret Visit Happens", 
      desc: "Our auditor visits as a regular customer. Completely undetected. They perform natural interactions and observe every detail.",
      icon: <Search size={32} />
    },
    { 
      title: "Data is Analyzed", 
      desc: "All observations are scored, verified, and processed into our visual analytics engine for maximum clarity.",
      icon: <Database size={32} />
    },
    { 
      title: "You Receive Your Report", 
      desc: "A comprehensive visual dashboard is delivered within 48 hours, highlighting findings and prioritized recommendations.",
      icon: <BarChart3 size={32} />
    }
  ];

  const measurementMetrics = [
    { name: "Staff Greeting & First Impression", icon: "👋" },
    { name: "Wait Time & Responsiveness", icon: "⏱️" },
    { name: "Product/Service Knowledge", icon: "🧠" },
    { name: "Cleanliness & Ambience", icon: "🧹" },
    { name: "Communication & Soft Skills", icon: "💬" },
    { name: "Billing & Payment Experience", icon: "💳" },
    { name: "Complaint Handling", icon: "🔄" },
    { name: "Product Display & Availability", icon: "📦" }
  ];

  return (
    <div className="py-20">
      {/* Header */}
      <section className="container mx-auto px-4 lg:px-8 mb-24">
        <Reveal width="100%">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Process is <span className="text-accent underline decoration-4">Invisible</span> but the Results are Crystal Clear.</h1>
            <p className="text-xl text-primary/60 leading-relaxed">
              We translate real-world customer interactions into actionable business data through a rigorous 6-step methodology.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Timeline Section */}
      <section className="bg-white py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="relative">
            {/* Vertical Line for Tablet/Desktop */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-accent/10 hidden md:block -translate-x-1/2"></div>
            
            <div className="space-y-24">
              {processSteps.map((step, i) => (
                <div key={i} className={`flex flex-col md:flex-row items-center gap-12 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                  {/* Content */}
                  <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <Reveal width="100%">
                      <div className="space-y-4">
                        <span className="text-accent font-black text-xl italic opacity-50">Step 0{i + 1}</span>
                        <h3 className="text-2xl md:text-3xl font-bold">{step.title}</h3>
                        <p className="text-primary/70 text-lg leading-relaxed">{step.desc}</p>
                      </div>
                    </Reveal>
                  </div>

                  {/* Circle Indicator */}
                  <div className="relative z-10 flex items-center justify-center">
                    <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white shadow-xl shadow-accent/20 border-4 border-white">
                      {step.icon}
                    </div>
                  </div>

                  {/* Empty space for alignment */}
                  <div className="md:w-1/2 hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What We Measure */}
      <section className="py-24 bg-bg-light">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <Reveal width="100%">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">What We Measure</h2>
              <p className="text-lg text-primary/40">Every touchpoint that defines your customer's journey</p>
              <div className="h-1 w-20 bg-accent mx-auto mt-6 rounded-full"></div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {measurementMetrics.map((metric, i) => (
              <div key={i}>
                <Reveal width="100%">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-primary/5 hover:border-accent/20 transition-all hover:shadow-md flex items-center gap-4 group">
                    <div className="text-3xl group-hover:scale-125 transition-transform">{metric.icon}</div>
                    <div className="font-bold text-sm text-primary/80">{metric.name}</div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <Reveal width="100%">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">The Final Deliverables</h2>
              <div className="h-1 w-20 bg-accent mx-auto mt-6 rounded-full"></div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Visual Analytics Report",
                desc: "Forget long, boring paragraphs. You get interactive charts, comparison scores, and clear trend lines that you can act on instantly.",
                tags: ["Interactive Dashboard", "Peer Benchmarking"]
              },
              {
                title: "Detailed Written Findings",
                desc: "We supplement the data with specific observations, highlighting 'Moment of Truth' experiences and critical red flags.",
                tags: ["Raw Feedback", "Staff Specifics"]
              },
              {
                title: "Priority Action Plan",
                desc: "A strategic roadmap that tells you exactly what to fix first to ensure the highest ROI on your training efforts.",
                tags: ["Implementation Guide", "Short-term Wins"]
              }
            ].map((card, i) => (
              <div key={i}>
                <Reveal>
                  <div className="bg-bg-dark text-white p-10 rounded-[2.5rem] h-full flex flex-col hover:scale-[1.02] transition-transform">
                    <h3 className="text-2xl font-bold mb-6 text-accent">{card.title}</h3>
                    <p className="text-white/60 mb-8 leading-relaxed flex-grow">{card.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {card.tags.map(tag => (
                        <span key={tag} className="text-[10px] uppercase tracking-widest font-bold px-3 py-1 bg-white/10 rounded-full">{tag}</span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
