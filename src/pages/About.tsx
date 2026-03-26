import { motion } from 'framer-motion';
import { ChevronRight, Mail, Phone, MapPin } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-black text-white min-h-screen pt-32 pb-24">
      <section className="max-w-7xl mx-auto px-4 mb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-6xl font-bold mb-8 tracking-tighter">THE DRACO STORY</h1>
          <p className="text-xl text-gray-400 leading-relaxed font-light">
            Founded in 2020, DRACO RAC was born from a simple observation: the luxury rental market lacked the precision and exclusivity that true enthusiasts demand. We don't just rent cars; we curate experiences.
          </p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-24 items-center mb-32">
        <div className="relative h-[600px] rounded-3xl overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800" 
            alt="Office" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <h2 className="text-4xl font-bold mb-8 tracking-tight">UNCOMPROMISING STANDARDS</h2>
          <p className="text-gray-400 mb-6 leading-relaxed">
            Every vehicle in our fleet undergoes a rigorous 150-point mechanical inspection before every rental. Our valeting process is exhaustive, ensuring that when you step into a DRACO vehicle, it feels like it just left the showroom floor.
          </p>
          <ul className="space-y-4 mb-12">
            {['Rigorous Safety Checks', '24/7 Concierge Support', 'Global Delivery Network', 'Bespoke Customization'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 font-bold text-sm tracking-widest uppercase">
                <ChevronRight className="text-orange-500" size={20} /> {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-zinc-900 rounded-[3rem] p-12 md:p-24 border border-white/5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold mb-6">CONTACT US</h2>
              <p className="text-gray-400 mb-12">Have a specific request? Our VIP team is ready to assist you 24/7.</p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-500"><Phone /></div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Phone</p>
                    <p className="font-bold">+1 (800) DRACO-RAC</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-500"><Mail /></div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email</p>
                    <p className="font-bold">vip@dracorac.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-500"><MapPin /></div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Location</p>
                    <p className="font-bold">90210 Beverly Hills, CA</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-black/40 p-8 rounded-3xl border border-white/5">
              <h3 className="text-xl font-bold mb-6 uppercase tracking-widest">Vehicle Sourcing Request</h3>
              <form className="space-y-4">
                <input type="text" placeholder="Full Name" className="w-full bg-zinc-800 border border-white/10 rounded-xl p-4 outline-none focus:border-orange-500" />
                <input type="email" placeholder="Email Address" className="w-full bg-zinc-800 border border-white/10 rounded-xl p-4 outline-none focus:border-orange-500" />
                <input type="text" placeholder="Desired Vehicle (Make/Model)" className="w-full bg-zinc-800 border border-white/10 rounded-xl p-4 outline-none focus:border-orange-500" />
                <textarea placeholder="Special Requirements" rows={4} className="w-full bg-zinc-800 border border-white/10 rounded-xl p-4 outline-none focus:border-orange-500"></textarea>
                <button className="w-full bg-orange-500 text-black font-bold py-4 rounded-xl hover:bg-orange-600 transition-colors">SUBMIT REQUEST</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
