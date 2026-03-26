import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Calendar, CreditCard, ChevronRight, Info } from 'lucide-react';
import { useAuth } from '../lib/auth';
import { toast } from 'sonner';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

export function BookingPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [dates, setDates] = useState({ start: '', end: '' });
  const [insurance, setInsurance] = useState('premium');

  // Mock vehicle data for the demo
  const vehicle = {
    name: 'Lamborghini Urus',
    price: 1200,
    img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800'
  };

  const handleBooking = async () => {
    if (!user) {
      toast.error('Please login to complete your booking');
      return;
    }

    try {
      await addDoc(collection(db, 'bookings'), {
        userId: user.uid,
        vehicleId: id,
        startDate: dates.start,
        endDate: dates.end,
        totalPrice: vehicle.price * 3, // Mock 3 days
        status: 'pending',
        insurance,
        createdAt: serverTimestamp()
      });
      toast.success('Booking request sent successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Failed to create booking');
      console.error(error);
    }
  };

  return (
    <div className="pt-32 pb-24 px-4 max-w-5xl mx-auto min-h-screen">
      <div className="flex items-center gap-4 mb-12">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-orange-500 text-black' : 'bg-zinc-800'}`}>1</div>
        <div className="h-px w-12 bg-zinc-800" />
        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-orange-500 text-black' : 'bg-zinc-800'}`}>2</div>
        <div className="h-px w-12 bg-zinc-800" />
        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 3 ? 'bg-orange-500 text-black' : 'bg-zinc-800'}`}>3</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-3xl font-bold mb-8">SELECT DATES</h2>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">PICKUP DATE</label>
                  <input 
                    type="date" 
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl p-4 text-white focus:border-orange-500 outline-none"
                    value={dates.start}
                    onChange={(e) => setDates({ ...dates, start: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">RETURN DATE</label>
                  <input 
                    type="date" 
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl p-4 text-white focus:border-orange-500 outline-none"
                    value={dates.end}
                    onChange={(e) => setDates({ ...dates, end: e.target.value })}
                  />
                </div>
              </div>
              <button onClick={() => setStep(2)} className="w-full bg-orange-500 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2">
                CONTINUE TO PROTECTION <ChevronRight size={20} />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-3xl font-bold mb-8">PROTECTION PLANS</h2>
              <div className="space-y-4 mb-8">
                {[
                  { id: 'basic', name: 'Basic Coverage', price: 50, desc: 'Standard liability with $5,000 deductible.' },
                  { id: 'premium', name: 'Premium Protection', price: 150, desc: 'Zero deductible and roadside assistance.' },
                  { id: 'vip', name: 'VIP Total Shield', price: 300, desc: 'Full coverage including personal effects.' }
                ].map((plan) => (
                  <div 
                    key={plan.id}
                    onClick={() => setInsurance(plan.id)}
                    className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${insurance === plan.id ? 'border-orange-500 bg-orange-500/5' : 'border-white/5 bg-zinc-900'}`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-bold text-lg">{plan.name}</h3>
                      <span className="font-bold text-orange-500">+${plan.price}/day</span>
                    </div>
                    <p className="text-gray-400 text-sm">{plan.desc}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                <button onClick={() => setStep(1)} className="flex-1 border border-white/10 py-4 rounded-xl font-bold">BACK</button>
                <button onClick={() => setStep(3)} className="flex-[2] bg-orange-500 text-black font-bold py-4 rounded-xl">REVIEW & PAY</button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-3xl font-bold mb-8">FINAL REVIEW</h2>
              <div className="bg-zinc-900 p-8 rounded-3xl border border-white/5 mb-8">
                <div className="flex justify-between mb-4">
                  <span className="text-gray-400">Rental Duration</span>
                  <span className="font-bold">3 Days</span>
                </div>
                <div className="flex justify-between mb-4">
                  <span className="text-gray-400">Daily Rate</span>
                  <span className="font-bold">${vehicle.price}</span>
                </div>
                <div className="flex justify-between mb-4">
                  <span className="text-gray-400">Protection Plan</span>
                  <span className="font-bold capitalize">{insurance}</span>
                </div>
                <div className="h-px bg-white/5 my-6" />
                <div className="flex justify-between text-2xl font-bold">
                  <span>TOTAL</span>
                  <span className="text-orange-500">$4,050</span>
                </div>
              </div>
              <button onClick={handleBooking} className="w-full bg-orange-500 text-black font-bold py-5 rounded-2xl text-xl flex items-center justify-center gap-3">
                <CreditCard /> CONFIRM & PAY
              </button>
            </motion.div>
          )}
        </div>

        <div className="md:col-span-1">
          <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-white/5 sticky top-32">
            <img src={vehicle.img} alt={vehicle.name} className="w-full h-48 object-cover" referrerPolicy="no-referrer" />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{vehicle.name}</h3>
              <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
                <Shield size={16} /> Fully Insured & Inspected
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Calendar size={16} className="text-orange-500" />
                  <span>{dates.start || 'Select Start'} - {dates.end || 'Select End'}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Info size={16} className="text-orange-500" />
                  <span>Unlimited Mileage Included</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
