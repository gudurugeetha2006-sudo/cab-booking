'use client';
import { useState, useEffect } from 'react';
import { Car, MapPin, Search, ChevronRight, Menu, Wallet, History, Star, Phone } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function PassengerDashboard() {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [rideState, setRideState] = useState<'initial' | 'searching' | 'driver_found' | 'in_progress'>('initial');

  useEffect(() => {
    if (rideState === 'searching') {
      const timer = setTimeout(() => {
        setRideState('driver_found');
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [rideState]);

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col font-sans h-screen overflow-hidden">
      {/* Header */}
      <header className="bg-black text-white py-4 px-6 flex justify-between items-center shadow-md z-20">
        <div className="flex items-center gap-4">
          <Menu className="w-6 h-6 cursor-pointer md:hidden" />
          <Link href="/" className="flex items-center gap-2">
            <Car className="w-8 h-8" />
            <h1 className="text-2xl font-bold tracking-tight hidden sm:block">RideFlow</h1>
          </Link>
        </div>
        <nav className="hidden md:flex gap-6 font-medium items-center">
          <button className="flex items-center gap-2 hover:text-neutral-300 transition-colors"><Wallet className="w-4 h-4"/> Wallet</button>
          <button className="flex items-center gap-2 hover:text-neutral-300 transition-colors"><History className="w-4 h-4"/> History</button>
          <div className="w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center font-bold">
            P
          </div>
        </nav>
      </header>

      {/* Main Content: Map + Side Panel */}
      <main className="flex-1 flex flex-col md:flex-row relative">
        {/* Ride Booking Panel */}
        <div className="w-full md:w-[400px] bg-white shadow-xl z-10 flex flex-col h-[50vh] md:h-full shrink-0">
          <div className="p-6 flex-1 overflow-y-auto">
            {rideState === 'initial' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <h2 className="text-3xl font-bold mb-6">Get a ride</h2>
                <div className="space-y-4 relative">
                  <div className="absolute left-4 top-5 bottom-8 w-0.5 bg-neutral-200 z-0"></div>
                  
                  <div className="relative z-10 flex items-center gap-4 bg-neutral-100 p-4 rounded-xl">
                    <div className="w-3 h-3 bg-black rounded-full shrink-0"></div>
                    <input 
                      type="text" 
                      placeholder="Pickup location" 
                      className="bg-transparent border-none outline-none w-full text-lg font-medium"
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                    />
                  </div>
                  
                  <div className="relative z-10 flex items-center gap-4 bg-neutral-100 p-4 rounded-xl">
                    <div className="w-3 h-3 border-2 border-black rounded-sm bg-white shrink-0"></div>
                    <input 
                      type="text" 
                      placeholder="Dropoff location" 
                      className="bg-transparent border-none outline-none w-full text-lg font-medium"
                      value={dropoff}
                      onChange={(e) => setDropoff(e.target.value)}
                    />
                  </div>
                </div>

                {pickup && dropoff && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }} 
                    animate={{ opacity: 1, height: 'auto' }} 
                    className="mt-8"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-neutral-500 uppercase tracking-wider text-sm">Available Rides</h3>
                      <p className="text-sm font-medium bg-neutral-100 px-3 py-1 rounded-full text-neutral-600">
                        12.5 km • 24 mins
                      </p>
                    </div>
                    <div className="space-y-4">
                      {/* Cab Option 1 */}
                      <button 
                        onClick={() => setRideState('searching')}
                        className="w-full flex items-center justify-between p-4 border border-neutral-200 rounded-xl hover:border-black hover:bg-neutral-50 transition-all text-left group"
                      >
                        <div className="flex items-center gap-4">
                          <img src="https://images.unsplash.com/photo-1549317336-206569e8475c?w=100&h=60&fit=crop" alt="Mini" className="w-16 h-10 object-cover rounded group-hover:scale-105 transition-transform" />
                          <div>
                            <h4 className="font-bold text-lg">RideFlow Mini</h4>
                            <p className="text-neutral-500 text-sm">3 mins away • 4 seats</p>
                          </div>
                        </div>
                        <div className="font-bold text-xl">
                          ₹250.00
                        </div>
                      </button>

                      {/* Cab Option 2 */}
                      <button 
                        onClick={() => setRideState('searching')}
                        className="w-full flex items-center justify-between p-4 border border-neutral-200 rounded-xl hover:border-black hover:bg-neutral-50 transition-all text-left group"
                      >
                        <div className="flex items-center gap-4">
                          <img src="https://images.unsplash.com/photo-1549317336-206569e8475c?w=100&h=60&fit=crop" alt="Premium" className="w-16 h-10 object-cover rounded group-hover:scale-105 transition-transform" />
                          <div>
                            <h4 className="font-bold text-lg">RideFlow Premium</h4>
                            <p className="text-neutral-500 text-sm">5 mins away • 4 seats</p>
                          </div>
                        </div>
                        <div className="font-bold text-xl">
                          ₹400.00
                        </div>
                      </button>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {rideState === 'searching' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="h-full flex flex-col items-center justify-center text-center"
              >
                <div className="w-16 h-16 border-4 border-neutral-200 border-t-black rounded-full animate-spin mb-6"></div>
                <h2 className="text-2xl font-bold mb-2">Finding your ride...</h2>
                <p className="text-neutral-500">Connecting you to nearby drivers</p>
                <button 
                  onClick={() => setRideState('initial')}
                  className="mt-8 text-red-600 font-bold hover:bg-red-50 px-6 py-3 rounded-full transition-colors"
                >
                  Cancel Request
                </button>
              </motion.div>
            )}

            {rideState === 'driver_found' && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="h-full flex flex-col"
              >
                <div className="bg-black text-white p-6 rounded-2xl mb-6">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="text-green-400 font-bold text-sm uppercase tracking-wider">Driver Found</span>
                      <h3 className="text-2xl font-bold mt-1">Arriving in 3 mins</h3>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 bg-neutral-800 p-4 rounded-xl">
                    <img src="https://images.unsplash.com/photo-1549317336-206569e8475c?w=100&h=100&fit=crop" alt="Driver" className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <h4 className="font-bold">Rahul Sharma</h4>
                      <p className="text-neutral-400 text-sm flex items-center gap-1"><Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /> 4.9 • White Swift (TS09 EK 1234)</p>
                    </div>
                    <button className="ml-auto w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:bg-neutral-200 transition-colors">
                      <Phone className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-4 relative mb-8">
                  <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-neutral-200 z-0"></div>
                  <div className="relative z-10 flex items-center gap-4">
                    <div className="w-3 h-3 bg-black rounded-full"></div>
                    <p className="font-medium text-lg">{pickup || 'Pickup'}</p>
                  </div>
                  <div className="relative z-10 flex items-center gap-4">
                    <div className="w-3 h-3 border-2 border-black rounded-sm bg-white"></div>
                    <p className="font-medium text-lg">{dropoff || 'Dropoff'}</p>
                  </div>
                </div>

                <div className="mt-auto">
                  <button 
                    onClick={() => setRideState('initial')}
                    className="w-full text-red-600 font-bold hover:bg-red-50 py-4 rounded-xl transition-colors"
                  >
                    Cancel Ride
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Map Area */}
        <div className="flex-1 bg-neutral-200 relative">
          <div className="absolute inset-0 bg-[#e5e3df] flex items-center justify-center">
            {/* Minimal Map Aesthetic Placeholder */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
            <div className="text-center relative z-10">
              <MapPin className="w-12 h-12 text-black mx-auto mb-4 drop-shadow-md" />
              <p className="text-black font-medium text-lg">Interactive Map Canvas</p>
              <p className="text-neutral-600 text-sm max-w-sm mt-2">Ready for Google Maps SDK Integration.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
