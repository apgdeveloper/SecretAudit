import { NavLink } from 'react-router-dom';
import { Mail, MapPin, Phone, Instagram, Facebook, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg-dark text-white/80 pt-16 pb-8 border-t border-white/5">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <svg width="32" height="32" viewBox="0 0 40 40" fill="none" className="text-accent">
                <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2.5"/>
                <circle cx="20" cy="20" r="3" fill="currentColor"/>
                <path d="M28 28L36 36" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
              </svg>
              <span className="text-2xl font-bold text-white tracking-tight">
                Secret<span className="text-accent">Audit</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              Chandigarh's premier mystery shopping agency. We help businesses transform customer experiences through objective, data-driven visual analytics reports.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-accent transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-accent transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-accent transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4">
              <li><NavLink to="/" className="hover:text-accent transition-colors text-sm">Home</NavLink></li>
              <li><NavLink to="/how-it-works" className="hover:text-accent transition-colors text-sm">How It Works</NavLink></li>
              <li><NavLink to="/sample-report" className="hover:text-accent transition-colors text-sm">Sample Report</NavLink></li>
              <li><NavLink to="/industries" className="hover:text-accent transition-colors text-sm">Industries We Serve</NavLink></li>
              <li><NavLink to="/contact" className="hover:text-accent transition-colors text-sm">Request Free Audit</NavLink></li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Industries</h4>
            <ul className="space-y-4 text-sm">
              <li className="text-white/60">Restaurants & Cafes</li>
              <li className="text-white/60">Retail & Showrooms</li>
              <li className="text-white/60">Healthcare & Clinics</li>
              <li className="text-white/60">Banks & Finance</li>
              <li className="text-white/60">Hotels & Resorts</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin size={18} className="text-accent shrink-0" />
                <span>Chandigarh, India<br/><span className="text-white/40">Serving Chandigarh, Mohali, Panchkula</span></span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail size={18} className="text-accent shrink-0" />
                <span>hello@secretaudit.in</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone size={18} className="text-accent shrink-0" />
                <span>+91 79866 25492</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>© {currentYear} SecretAudit (A unit of TrueInsight Analytics). All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
