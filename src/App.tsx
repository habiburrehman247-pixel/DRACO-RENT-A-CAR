import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Car, 
  User, 
  Calendar, 
  Shield, 
  Phone, 
  Info, 
  Menu, 
  X, 
  ChevronRight, 
  LogOut,
  LayoutDashboard,
  Gem,
  MapPin
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from './lib/auth';
import { auth } from './lib/firebase';
import { signOut, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';

import { VehicleCard } from './components/VehicleCard';
import { BookingPage } from './pages/BookingPage';
import About from './pages/About';
import Legal from './pages/Legal';
import Membership from './pages/Membership';

// Pages (to be implemented)
const Home = () => (
  <div className="min-h-screen bg-black text-white">
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1920" 
          alt="Hero" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
      </div>
      <div className="relative z-10 text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-bold tracking-tighter mb-6"
        >
          DRACO <span className="text-orange-500">RAC</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-8 font-light"
        >
          The ultimate fleet for those who demand excellence. Exotic rentals, executive chauffeur services, and bespoke luxury.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <Link to="/fleet" className="bg-orange-500 hover:bg-orange-600 text-black font-bold py-4 px-10 rounded-full transition-all flex items-center justify-center gap-2">
            EXPLORE FLEET <ChevronRight size={20} />
          </Link>
          <Link to="/services" className="border border-white/20 hover:bg-white/10 text-white font-bold py-4 px-10 rounded-full transition-all">
            VIP SERVICES
          </Link>
        </motion.div>
      </div>
    </section>

    {/* Featured Categories */}
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: 'EXOTIC', img: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=800', path: '/fleet/exotic' },
          { title: 'LUXURY', img: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800', path: '/fleet/luxury' },
          { title: 'CHAUFFEUR', img: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800', path: '/fleet/chauffeur' }
        ].map((cat, i) => (
          <Link key={i} to={cat.path} className="group relative h-[500px] overflow-hidden rounded-2xl">
            <img src={cat.img} alt={cat.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
            <div className="absolute bottom-8 left-8">
              <h3 className="text-3xl font-bold tracking-widest">{cat.title}</h3>
              <p className="text-orange-500 font-bold flex items-center gap-1 mt-2">VIEW CATEGORY <ChevronRight size={16} /></p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  </div>
);

const Fleet = () => (
  <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto min-h-screen">
    <h1 className="text-5xl font-bold mb-12 tracking-tight">THE FLEET</h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        { id: '1', name: 'Lamborghini Urus', category: 'Exotic SUV', price: 1200, img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800' },
        { id: '2', name: 'Rolls-Royce Ghost', category: 'Luxury Sedan', price: 2500, img: 'https://images.unsplash.com/photo-1631214524020-5e18d976517b?auto=format&fit=crop&q=80&w=800' },
        { id: '3', name: 'Ferrari F8 Tributo', category: 'Supercar', price: 3500, img: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=800' },
        { id: '4', name: 'Range Rover Autobiography', category: 'Premium SUV', price: 800, img: 'https://images.unsplash.com/photo-1606611013016-969c19ba27bb?auto=format&fit=crop&q=80&w=800' },
        { id: '5', name: 'Porsche Taycan Turbo S', category: 'Electric', price: 1500, img: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800' },
        { id: '6', name: 'Mercedes-Maybach S680', category: 'Chauffeur', price: 1800, img: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800' }
      ].map((car, i) => (
        <VehicleCard 
          key={car.id} 
          id={car.id}
          name={car.name}
          category={car.category}
          price={car.price}
          img={car.img}
          index={i} 
        />
      ))}
    </div>
  </div>
);

const Services = () => (
  <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto min-h-screen">
    <h1 className="text-5xl font-bold mb-12 tracking-tight">PREMIUM SERVICES</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {[
        { title: 'Private Chauffeur', desc: 'Professional, multilingual drivers available for hourly or daily hire.', icon: <User size={40} /> },
        { title: 'Airport Meet & Greet', desc: 'Seamless VIP terminal transitions with curbside pickup and drop-off.', icon: <MapPin size={40} /> },
        { title: 'VIP Security & Escort', desc: 'Armed or unarmed security transport for high-profile clients.', icon: <Shield size={40} /> },
        { title: 'Corporate Accounts', desc: 'B2B management for enterprise travel and executive logistics.', icon: <LayoutDashboard size={40} /> }
      ].map((service, i) => (
        <div key={i} className="bg-zinc-900 p-10 rounded-3xl border border-white/5 flex gap-8 items-start">
          <div className="text-orange-500">{service.icon}</div>
          <div>
            <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
            <p className="text-gray-400 leading-relaxed mb-6">{service.desc}</p>
            <button className="text-orange-500 font-bold flex items-center gap-2 hover:gap-4 transition-all">
              LEARN MORE <ChevronRight size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Dashboard = () => {
  const { user, profile } = useAuth();
  if (!user) return <div className="pt-32 text-center">Please login to view dashboard</div>;

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto min-h-screen">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-4xl font-bold mb-2">WELCOME, {profile?.displayName || user.email}</h1>
          <p className="text-gray-400">Manage your rentals, documents, and membership.</p>
        </div>
        <div className="bg-orange-500/10 border border-orange-500/20 px-6 py-3 rounded-2xl flex items-center gap-3">
          <Gem className="text-orange-500" />
          <span className="font-bold text-orange-500 uppercase tracking-widest">{profile?.membershipTier || 'NONE'} MEMBER</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-zinc-900 p-8 rounded-3xl border border-white/5">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Calendar className="text-orange-500" /> ACTIVE BOOKINGS</h3>
          <p className="text-gray-500 italic">No active rentals at the moment.</p>
        </div>
        <div className="bg-zinc-900 p-8 rounded-3xl border border-white/5">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Shield className="text-orange-500" /> KYC STATUS</h3>
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${profile?.kycStatus === 'verified' ? 'bg-green-500' : 'bg-orange-500'}`} />
            <span className="capitalize font-medium">{profile?.kycStatus || 'Pending'}</span>
          </div>
          <button className="mt-6 w-full py-3 border border-white/10 rounded-xl hover:bg-white/5 transition-colors">UPLOAD DOCUMENTS</button>
        </div>
        <div className="bg-zinc-900 p-8 rounded-3xl border border-white/5">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Car className="text-orange-500" /> WISHLIST</h3>
          <p className="text-gray-500 italic">Save vehicles for future trips.</p>
        </div>
      </div>
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-black tracking-tighter">
          DRACO <span className="text-orange-500">RAC</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <Link to="/fleet" className="text-sm font-bold tracking-widest hover:text-orange-500 transition-colors">FLEET</Link>
          <Link to="/services" className="text-sm font-bold tracking-widest hover:text-orange-500 transition-colors">SERVICES</Link>
          <Link to="/about" className="text-sm font-bold tracking-widest hover:text-orange-500 transition-colors">ABOUT</Link>
          {user ? (
            <div className="flex items-center gap-6">
              <Link to="/dashboard" className="text-sm font-bold tracking-widest hover:text-orange-500 transition-colors">DASHBOARD</Link>
              <button onClick={() => signOut(auth)} className="text-white/50 hover:text-white transition-colors"><LogOut size={20} /></button>
            </div>
          ) : (
            <button onClick={handleLogin} className="bg-white text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-orange-500 transition-colors">LOGIN</button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-black z-40 flex flex-col items-center justify-center gap-8"
          >
            <Link to="/fleet" onClick={() => setIsOpen(false)} className="text-4xl font-bold">FLEET</Link>
            <Link to="/services" onClick={() => setIsOpen(false)} className="text-4xl font-bold">SERVICES</Link>
            <Link to="/dashboard" onClick={() => setIsOpen(false)} className="text-4xl font-bold">DASHBOARD</Link>
            {user ? (
              <button onClick={() => { signOut(auth); setIsOpen(false); }} className="text-orange-500 font-bold text-xl">LOGOUT</button>
            ) : (
              <button onClick={() => { handleLogin(); setIsOpen(false); }} className="bg-white text-black px-10 py-4 rounded-full font-bold">LOGIN</button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-zinc-950 border-t border-white/5 py-24 px-4">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-1">
        <Link to="/" className="text-3xl font-black tracking-tighter mb-6 block">
          DRACO <span className="text-orange-500">RAC</span>
        </Link>
        <p className="text-gray-500 leading-relaxed">
          The premier luxury car rental service for discerning clients worldwide. Experience the pinnacle of automotive excellence.
        </p>
      </div>
      <div>
        <h4 className="font-bold mb-6 tracking-widest uppercase text-sm">Quick Links</h4>
        <ul className="space-y-4 text-gray-500">
          <li><Link to="/fleet" className="hover:text-white transition-colors">The Fleet</Link></li>
          <li><Link to="/services" className="hover:text-white transition-colors">VIP Services</Link></li>
          <li><Link to="/membership" className="hover:text-white transition-colors">Membership</Link></li>
          <li><Link to="/corporate" className="hover:text-white transition-colors">Corporate Accounts</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-6 tracking-widest uppercase text-sm">Legal</h4>
        <ul className="space-y-4 text-gray-500">
          <li><Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
          <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
          <li><Link to="/refund" className="hover:text-white transition-colors">Refund Policy</Link></li>
          <li><Link to="/insurance" className="hover:text-white transition-colors">Insurance Guide</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-6 tracking-widest uppercase text-sm">Contact</h4>
        <ul className="space-y-4 text-gray-500">
          <li className="flex items-center gap-3"><Phone size={18} /> +1 (800) DRACO-RAC</li>
          <li className="flex items-center gap-3"><Info size={18} /> support@dracorac.com</li>
          <li className="flex items-center gap-3"><MapPin size={18} /> Beverly Hills, CA</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 text-center text-gray-600 text-sm">
      © 2026 DRACO RAC LUXURY RENTALS. ALL RIGHTS RESERVED.
    </div>
  </footer>
);

export default function App() {
  return (
    <Router>
      <div className="bg-black text-white selection:bg-orange-500 selection:text-black">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/services" element={<Services />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/booking/:id" element={<BookingPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/terms" element={<Legal />} />
          <Route path="/privacy" element={<Legal />} />
          <Route path="/refund" element={<Legal />} />
          <Route path="/insurance" element={<Legal />} />
        </Routes>
        <Footer />
        <Toaster position="bottom-right" theme="dark" />
      </div>
    </Router>
  );
}
