import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

interface VehicleCardProps {
  key?: string | number;
  id: string;
  name: string;
  category: string;
  price: number;
  img: string;
  index: number;
}

export function VehicleCard({ id, name, category, price, img, index }: VehicleCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-zinc-900 rounded-2xl overflow-hidden border border-white/5 hover:border-orange-500/50 transition-all group"
    >
      <div className="h-64 overflow-hidden relative">
        <img 
          src={img} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          referrerPolicy="no-referrer" 
        />
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border border-white/10">
          AVAILABLE
        </div>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-orange-500 text-[10px] font-black tracking-widest uppercase mb-1">{category}</p>
            <h3 className="text-xl font-bold tracking-tight">{name}</h3>
          </div>
          <div className="text-right">
            <p className="text-2xl font-black tracking-tighter">${price}</p>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-tighter">PER DAY</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest border-r border-white/5">
            0-60 MPH <span className="block text-white text-sm mt-1">2.8s</span>
          </div>
          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
            TOP SPEED <span className="block text-white text-sm mt-1">205 MPH</span>
          </div>
        </div>
        <Link to={`/booking/${id}`} className="w-full bg-white text-black font-black py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-orange-500 transition-colors uppercase text-xs tracking-widest">
          RESERVE NOW <ChevronRight size={16} />
        </Link>
      </div>
    </motion.div>
  );
}
