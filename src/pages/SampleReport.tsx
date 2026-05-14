import { Reveal } from '../components/Reveal';
import { 
  Chart as ChartJS, 
  ArcElement, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  PointElement, 
  LineElement, 
  RadialLinearScale,
  Title, 
  Tooltip, 
  Legend, 
  Filler 
} from 'chart.js';
import { Doughnut, Bar, Line, Radar } from 'react-chartjs-2';
import { CheckCircle2, AlertTriangle, Lightbulb, Calendar, MapPin, Building } from 'lucide-react';

ChartJS.register(
  ArcElement, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  PointElement, 
  LineElement, 
  RadialLinearScale,
  Title, 
  Tooltip, 
  Legend, 
  Filler
);

export default function SampleReport() {
  const overallScore = 72;
  const industryAvg = 65;

  // Doughnut Chart
  const doughnutData = {
    datasets: [{
      data: [overallScore, 100 - overallScore],
      backgroundColor: ['#2ECC71', '#E2E8F0'],
      borderWidth: 0,
      circumference: 240,
      rotation: 240,
      cutout: '85%'
    }]
  };

  const doughnutOptions = {
    plugins: { tooltip: { enabled: false }, legend: { display: false } },
    responsive: true,
    maintainAspectRatio: false
  };

  // Bar Chart
  const barData = {
    labels: ['Staff Greeting', 'Wait Time', 'Product Knowledge', 'Cleanliness', 'Communication', 'Billing', 'Complaints', 'Ambience'],
    datasets: [{
      label: 'Score',
      data: [65, 80, 70, 90, 68, 75, 60, 85],
      backgroundColor: (context: any) => {
        const val = context.raw;
        return val < 70 ? '#F5820D' : '#2ECC71';
      },
      borderRadius: 8,
    }]
  };

  const barOptions = {
    indexAxis: 'y' as const,
    plugins: { legend: { display: false } },
    scales: {
      x: { max: 100, grid: { display: false } },
      y: { grid: { display: false } }
    },
    responsive: true,
    maintainAspectRatio: false
  };

  // Line Chart
  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Customer Experience Score',
      data: [58, 61, 63, 67, 70, 72],
      borderColor: '#1B2B4B',
      backgroundColor: 'rgba(27, 43, 75, 0.1)',
      fill: true,
      tension: 0.4,
      pointRadius: 6,
      pointBackgroundColor: '#F5820D',
      borderWidth: 3
    }]
  };

  const lineOptions: any = {
    plugins: { legend: { display: false } },
    scales: {
      y: { min: 40, max: 80, grid: { display: true } },
      x: { grid: { display: false } }
    },
    responsive: true,
    maintainAspectRatio: false
  };

  // Radar Chart
  const radarData = {
    labels: ['Service', 'Cleanliness', 'Speed', 'Knowledge', 'Ambience'],
    datasets: [
      {
        label: 'Café Delight',
        data: [70, 90, 80, 65, 85],
        backgroundColor: 'rgba(27, 43, 75, 0.3)',
        borderColor: '#1B2B4B',
        borderWidth: 2,
      },
      {
        label: 'Competitor A',
        data: [60, 75, 70, 80, 65],
        backgroundColor: 'transparent',
        borderColor: '#F5820D',
        borderDash: [5, 5],
        borderWidth: 2,
      },
      {
        label: 'Competitor B',
        data: [55, 65, 60, 70, 75],
        backgroundColor: 'transparent',
        borderColor: '#E11D48',
        borderDash: [5, 5],
        borderWidth: 2,
      }
    ]
  };

  const radarOptions = {
    scales: {
      r: {
        min: 0,
        max: 100,
        ticks: { display: false },
        angleLines: { color: 'rgba(0,0,0,0.1)' },
        grid: { color: 'rgba(0,0,0,0.1)' }
      }
    },
    plugins: { legend: { position: 'bottom' as const } },
    responsive: true,
    maintainAspectRatio: false
  };

  return (
    <div className="py-20 bg-[#F1F3F6]">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header Banner */}
        <Reveal width="100%">
          <div className="bg-bg-dark text-white rounded-[2rem] p-10 md:p-16 mb-16 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-success to-accent"></div>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">This Is What Your Report Looks Like</h1>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">Every SecretAudit client receives this level of detail, clarity, and actionable intelligence.</p>
          </div>
        </Reveal>

        {/* Report Metadata */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div className="bg-white px-6 py-3 rounded-full flex items-center gap-2 shadow-sm text-sm font-medium">
            <Building size={18} className="text-accent" /> Café Delight
          </div>
          <div className="bg-white px-6 py-3 rounded-full flex items-center gap-2 shadow-sm text-sm font-medium">
            <MapPin size={18} className="text-accent" /> Sector 22, Chandigarh
          </div>
          <div className="bg-white px-6 py-3 rounded-full flex items-center gap-2 shadow-sm text-sm font-medium">
            <Calendar size={18} className="text-accent" /> Audit Date: June 2025
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Overall Score */}
          <div className="bg-white p-10 rounded-[2rem] shadow-sm flex flex-col items-center">
            <h3 className="text-xl font-bold mb-10 text-center">Overall Customer Experience Score</h3>
            <div className="relative w-64 h-48">
              <Doughnut data={doughnutData} options={doughnutOptions} />
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
                <span className="text-6xl font-black text-primary">{overallScore}</span>
                <span className="text-primary/40 font-bold">/ 100</span>
              </div>
            </div>
            <p className="text-primary/40 font-medium text-sm mt-4">Industry Average: {industryAvg}/100</p>
          </div>

          {/* Category Breakdown */}
          <div className="bg-white p-10 rounded-[2rem] shadow-sm">
            <h3 className="text-xl font-bold mb-8">Score by Category</h3>
            <div className="h-[300px]">
              <Bar data={barData} options={barOptions} />
            </div>
          </div>

          {/* Trend Analysis */}
          <div className="bg-white p-10 rounded-[2rem] shadow-sm">
            <h3 className="text-xl font-bold mb-8">Experience Score Trend (6 Months)</h3>
            <div className="h-[300px]">
              <Line data={lineData} options={lineOptions} />
            </div>
            <div className="mt-6 flex items-center gap-2 text-success font-bold text-sm">
              <CheckCircle2 size={16} /> 24% improvement since January
            </div>
          </div>

          {/* Competitor Radar */}
          <div className="bg-white p-10 rounded-[2rem] shadow-sm">
            <h3 className="text-xl font-bold mb-4">Your Business vs Competitors</h3>
            <div className="h-[350px]">
              <Radar data={radarData} options={radarOptions} />
            </div>
          </div>
        </div>

        {/* Key Findings Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* What's Working */}
          <Reveal width="100%">
            <div className="bg-success/10 border-l-4 border-success p-8 rounded-2xl h-full">
              <div className="flex items-center gap-2 mb-6 text-success">
                <CheckCircle2 size={24} />
                <h4 className="font-bold text-lg">What's Working</h4>
              </div>
              <ul className="space-y-4">
                {[
                  "Cleanliness and hygiene maintained excellently",
                  "Billing process smooth and transparent",
                  "Ambience and seating arrangement impressive"
                ].map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm font-medium text-primary/80">
                    <span className="text-success font-bold">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Needs Improvement */}
          <Reveal width="100%">
            <div className="bg-red-50 border-l-4 border-red-500 p-8 rounded-2xl h-full">
              <div className="flex items-center gap-2 mb-6 text-red-500">
                <AlertTriangle size={24} />
                <h4 className="font-bold text-lg">Needs Improvement</h4>
              </div>
              <ul className="space-y-4">
                {[
                  "Staff took 4+ minutes to acknowledge customer",
                  "Product knowledge weak on new menu items",
                  "No complaint resolution process observed"
                ].map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm font-medium text-primary/80">
                    <span className="text-red-500 font-bold">✗</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Recommendations */}
          <Reveal width="100%">
            <div className="bg-blue-50 border-l-4 border-blue-500 p-8 rounded-2xl h-full">
              <div className="flex items-center gap-2 mb-6 text-blue-500">
                <Lightbulb size={24} />
                <h4 className="font-bold text-lg">Recommendations</h4>
              </div>
              <ul className="space-y-4">
                {[
                  "Implement 60-second greeting standard",
                  "Weekly product knowledge training for staff",
                  "Create standard complaint handling script"
                ].map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm font-medium text-primary/80">
                    <span className="text-blue-500 font-bold">💡</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Bottom CTA */}
        <div className="bg-primary text-white rounded-[2.5rem] p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent opacity-20 -translate-y-1/2 translate-x-1/2 rounded-full"></div>
          <Reveal width="100%">
            <h2 className="text-3xl font-bold mb-4">Want This Report For Your Business?</h2>
            <p className="text-white/60 mb-10 max-w-xl mx-auto">Your first audit is completely FREE. Data collected on-site and reports delivered within 48 hours.</p>
            <a 
              href="https://wa.me/917986625492" 
              className="bg-accent text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-accent/90 transition-all shadow-xl hover:shadow-accent/20"
            >
              Start Your Free Audit Today
            </a>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
