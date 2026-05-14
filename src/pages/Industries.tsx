import { Reveal } from '../components/Reveal';
import { Link } from 'react-router-dom';

export default function Industries() {
  const categories = [
    {
      icon: "🍽️",
      title: "Restaurants & Cafes",
      desc: "Service speed, food quality presentation, staff attitude, hygiene standards."
    },
    {
      icon: "🛍️",
      title: "Retail Stores",
      desc: "Staff helpfulness, product knowledge, billing experience, store layout compliance."
    },
    {
      icon: "🚗",
      title: "Car Showrooms",
      desc: "Sales process, test drive experience, follow-up quality, brand standard compliance."
    },
    {
      icon: "🏥",
      title: "Clinics & Hospitals",
      desc: "Reception behaviour, wait time management, doctor interaction, cleanliness."
    },
    {
      icon: "🏦",
      title: "Banks & Finance",
      desc: "Advisor knowledge, queue management, documentation process, customer handling."
    },
    {
      icon: "🏨",
      title: "Hotels & Resorts",
      desc: "Check-in experience, room standards, F&B service, staff courtesy."
    },
    {
      icon: "💇",
      title: "Salons & Spas",
      desc: "Appointment handling, service quality, hygiene, upselling behaviour."
    },
    {
      icon: "🎓",
      title: "Education Centres",
      desc: "Counsellor behaviour, information accuracy, facilities tour, follow-up process."
    }
  ];

  return (
    <div className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mb-16">
          <Reveal width="100%">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Expertise Across All <span className="text-accent underline decoration-4">Customer-Facing</span> Industries.</h1>
            <p className="text-xl text-primary/60 leading-relaxed">
              Customer experience is the universal currency of business. Whether you're selling coffee or cars, we help you master the moments that matter.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {categories.map((cat, i) => (
            <div key={i}>
              <Reveal>
                <div className="bg-white p-10 rounded-[2rem] border border-primary/5 hover:border-accent/20 hover:shadow-2xl transition-all h-full group flex flex-col">
                  <div className="text-5xl mb-6 group-hover:scale-110 transition-transform origin-left">{cat.icon}</div>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-accent transition-colors">{cat.title}</h3>
                  <p className="text-primary/60 text-sm leading-relaxed flex-grow">{cat.desc}</p>
                </div>
              </Reveal>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <Reveal width="100%">
          <div className="bg-bg-dark text-white rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-accent/5 opacity-50 -z-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent"></div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 italic">"Don't see your industry?"</h2>
            <p className="text-lg text-white/50 mb-10 max-w-2xl mx-auto">We audit ANY customer-facing business where service quality drives revenue. Tell us about your unique needs and we'll design a custom framework just for you.</p>
            <Link 
              to="/contact" 
              className="bg-accent text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-accent/90 transition-all inline-block shadow-xl shadow-accent/20"
            >
              Discuss Your Project
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
