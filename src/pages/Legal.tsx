import { motion } from 'framer-motion';

export default function Legal() {
  return (
    <div className="bg-black text-white min-h-screen pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-12 tracking-tighter"
        >
          LEGAL RESOURCES
        </motion.h1>

        <div className="space-y-16">
          <section>
            <h2 className="text-2xl font-bold mb-6 text-orange-500 uppercase tracking-widest">Rental Terms & Conditions</h2>
            <div className="text-gray-400 space-y-4 leading-relaxed">
              <p>By renting a vehicle from DRACO RAC, you agree to the following terms:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Minimum age for exotic rentals is 25 years.</li>
                <li>A valid driver's license and passport are required for all rentals.</li>
                <li>A security deposit will be held on your credit card for the duration of the rental.</li>
                <li>Vehicles must be returned with the same level of fuel as at pickup.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 text-orange-500 uppercase tracking-widest">Privacy Policy</h2>
            <div className="text-gray-400 space-y-4 leading-relaxed">
              <p>We take your data security seriously. All KYC documents are encrypted and stored in secure, SOC2-compliant servers. We do not sell your personal information to third parties.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 text-orange-500 uppercase tracking-widest">Refund & Cancellation</h2>
            <div className="text-gray-400 space-y-4 leading-relaxed">
              <p>Cancellations made 7 days prior to the rental start date are eligible for a full refund. Cancellations within 48 hours are subject to a 50% cancellation fee.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 text-orange-500 uppercase tracking-widest">Damage & Security Deposit</h2>
            <div className="text-gray-400 space-y-4 leading-relaxed">
              <p>Security deposits range from $2,500 to $10,000 depending on the vehicle class. Deposits are released within 3-5 business days after the vehicle is returned in satisfactory condition.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
