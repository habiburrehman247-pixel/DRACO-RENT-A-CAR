import { motion } from 'framer-motion';
import { Gem, Star, Zap, Shield, ChevronRight } from 'lucide-react';

export default function Membership() {
  return (
    <div className="bg-black text-white min-h-screen pt-32 pb-24">
      <section className="max-w-7xl mx-auto px-4 mb-24 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 px-6 py-2 rounded-full text-orange-500 font-black tracking-widest uppercase text-xs mb-8">
            <Gem size={16} /> EXCLUSIVE ACCESS
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter">DRACO <span className="text-orange-500">BLACK</span></h1>
          <p className="text-xl text-gray-400 leading-relaxed font-light mb-12">
            The world's most exclusive automotive loyalty program. Designed for those who live life in the fast lane.
          </p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
        {[
          { tier: 'GOLD', price: '$5,000/yr', icon: <Star />, benefits: ['10% Discount on all rentals', 'Priority Booking', 'Free Airport Delivery', 'Standard Concierge'] },
          { tier: 'PLATINUM', price: '$15,000/yr', icon: <Zap />, benefits: ['25% Discount on all rentals', 'Guaranteed Availability', 'Complimentary Chauffeur (12h/mo)', 'VIP Event Access'] },
          { tier: 'BLACK', price: 'INVITATION ONLY', icon: <Gem />, benefits: ['50% Discount on all rentals', 'First Access to New Fleet', 'Unlimited Chauffeur Service', 'Personal Lifestyle Manager'] }
        ].map((plan, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`p-12 rounded-[3rem] border flex flex-col items-center text-center ${plan.tier === 'BLACK' ? 'bg-orange-500 text-black border-orange-500' : 'bg-zinc-900 border-white/5'}`}
          >
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-8 ${plan.tier === 'BLACK' ? 'bg-black text-orange-500' : 'bg-orange-500/10 text-orange-500'}`}>
              {plan.icon}
            </div>
            <h3 className="text-3xl font-bold mb-2 tracking-widest uppercase">{plan.tier}</h3>
            <p className={`font-black tracking-widest mb-12 ${plan.tier === 'BLACK' ? 'text-black/60' : 'text-gray-500'}`}>{plan.price}</p>
            <ul className="space-y-6 mb-12 flex-1">
              {plan.benefits.map((benefit, j) => (
                <li key={j} className="font-bold text-sm tracking-tight flex items-center gap-2 justify-center">
                  <Shield size={16} /> {benefit}
                </li>
              ))}
            </ul>
            <button className={`w-full py-4 rounded-2xl font-black tracking-widest uppercase text-xs transition-all ${plan.tier === 'BLACK' ? 'bg-black text-white hover:bg-zinc-900' : 'bg-white text-black hover:bg-orange-500'}`}>
              {plan.tier === 'BLACK' ? 'REQUEST INVITE' : 'JOIN NOW'}
            </button>
          </motion.div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-zinc-900 rounded-[3rem] p-12 md:p-24 border border-white/5 relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl font-bold mb-8 tracking-tight">LIFESTYLE MANAGEMENT</h2>
            <p className="text-gray-400 mb-12 leading-relaxed">
              DRACO BLACK members don't just get cars. They get a dedicated concierge team that handles everything from restaurant reservations at Michelin-starred venues to booking private jets and luxury villas.
            </p>
            <button className="bg-orange-500 text-black font-black py-4 px-10 rounded-full flex items-center gap-2 hover:bg-orange-600 transition-all uppercase text-xs tracking-widest">
              EXPLORE CONCIERGE <ChevronRight size={20} />
            </button>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 hidden md:block">
            <img 
              src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800" 
              alt="Lifestyle" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
