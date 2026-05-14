import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const mockData = [
  {
    id: 1,
    name: "Ahmed Ali",
    specialization: "Corporate Lawyer",
    experience_years: 8,
    rating: 4.8,
    bio: "Ahmed Ali is a leading corporate lawyer specializing in mergers and acquisitions, intellectual property, and international business law. He has successfully represented Fortune 500 companies in complex litigations.",
    pricePerHour: 200,
    email: "ahmed.ali@example.com",
    phone: "+20 10 1234 5678"
  },
  {
    id: 2,
    name: "Sara Mohamed",
    specialization: "Family Lawyer",
    experience_years: 5,
    rating: 4.5,
    bio: "Sara Mohamed is a compassionate family lawyer dedicated to resolving disputes amicably. She handles divorce proceedings, child custody battles, and prenuptial agreements with utmost care.",
    pricePerHour: 150,
    email: "sara.mohamed@example.com",
    phone: "+20 11 9876 5432"
  },
  {
    id: 3,
    name: "Omar Hassan",
    specialization: "Criminal Lawyer",
    experience_years: 10,
    rating: 4.9,
    bio: "Omar Hassan is an aggressive criminal defense attorney who has won numerous high-profile cases. He specializes in white-collar crimes, fraud, and federal offenses.",
    pricePerHour: 250,
    email: "omar.hassan@example.com",
    phone: "+20 12 5555 1234"
  },
  {
    id: 4,
    name: "Mona Adel",
    specialization: "Real Estate Lawyer",
    experience_years: 6,
    rating: 4.6,
    bio: "Mona Adel provides expert legal advice on real estate transactions, property disputes, and zoning laws. She works closely with developers and investors to ensure smooth deals.",
    pricePerHour: 180,
    email: "mona.adel@example.com",
    phone: "+20 15 4444 9876"
  }
];

const mockConsultantsPlugin = () => ({
  name: 'mock-consultants-api',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      // Get all consultants
      if (req.url === '/api/consultants' && req.method === 'GET') {
        setTimeout(() => {
          res.setHeader('Content-Type', 'application/json');
          // Return list without full bio for brevity, but it's fine to return all
          res.end(JSON.stringify(mockData));
        }, 1000);
      } 
      // Get single consultant by ID
      else if (req.url.match(/^\/api\/consultants\/(\d+)$/) && req.method === 'GET') {
        const id = parseInt(req.url.match(/^\/api\/consultants\/(\d+)$/)[1], 10);
        setTimeout(() => {
          const consultant = mockData.find(c => c.id === id);
          res.setHeader('Content-Type', 'application/json');
          if (consultant) {
            res.end(JSON.stringify(consultant));
          } else {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: 'Consultant not found' }));
          }
        }, 1000);
      } else {
        next();
      }
    });
  }
});

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), mockConsultantsPlugin()],
});
