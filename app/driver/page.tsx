'use client';
import { useState } from 'react';
import { Car, MapPin, Search, ChevronRight, Menu, Wallet, History, Star, Phone, Navigation, Power } from 'lucide-react';
import Link from 'next/link';

export default function DriverDashboard() {
  const [isOnline, setIsOnline] = useState(false);
  const [rideRequest, setRideRequest] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col font-sans h-screen overflow-hidden">
      {/* Header */}
      <header className="bg-black text-white py-4 px-6 flex justify-between items-center shadow-md z-20">
        <div className="flex items-center gap-4">
          <Menu className="w-6 h-6 cursor-pointer md:hidden" />
          <Link href="/" className="flex items-center gap-2">
            <Car className="w-8 h-8" />
            <h1 className="text-2xl font-bold tracking-tight hidden sm:block">RideFlow Driver</h1>
          </Link>
        </div>
        <nav className="hidden md:flex gap-6 font-medium items-center">
          <button className="flex items-center gap-2 hover:text-neutral-300 transition-colors"><Wallet className="w-4 h-4"/> Earnings: ₹2,450</button>
          <div className="w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center font-bold">
            D
          </div>
        </nav>
      </header>

      {/* Main Content: Map + Side Panel */}
      <main className="flex-1 flex flex-col md:flex-row relative">
        {/* Driver Controls Panel */}
        <div className="w-full md:w-[400px] bg-white shadow-xl z-10 flex flex-col h-[40vh] md:h-full shrink-0">
          <div className="p-6 flex-1 overflow-y-auto flex flex-col">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">Status</h2>
              <button 
                onClick={() => {
                  setIsOnline(!isOnline);
                  if (!isOnline) {
                    setTimeout(() => setRideRequest(true), 1000);
                  } else {
                    setRideRequest(false);
                  }
                }}
                className={`px-6 py-2 rounded-full font-bold flex items-center gap-2 transition-colors ${isOnline ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-700 hover:bg-red-200'}`}
              >
                <Power className="w-4 h-4" />
                {isOnline ? 'Online' : 'Offline'}
              </button>
            </div>

            {!isOnline && (
              <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
                <Car className="w-16 h-16 text-neutral-300 mb-4" />
                <h3 className="text-xl font-bold mb-2">You are currently offline</h3>
                <p className="text-neutral-500">Go online to start receiving ride requests and earning money.</p>
              </div>
            )}

            {isOnline && !rideRequest && (
              <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
                <div className="w-16 h-16 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mb-4"></div>
                <h3 className="text-xl font-bold mb-2">Finding rides...</h3>
                <p className="text-neutral-500">Searching for passengers nearby.</p>
              </div>
            )}

            {isOnline && rideRequest && (
              <div className="flex-1 flex flex-col">
                <div className="bg-black text-white p-6 rounded-2xl animate-pulse">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="text-green-400 font-bold text-sm uppercase tracking-wider">New Request</span>
                      <h3 className="text-2xl font-bold mt-1">4 mins away</h3>
                    </div>
                    <div className="text-right">
                      <span className="text-3xl font-bold">₹350</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4 relative mb-8">
                    <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-neutral-700 z-0"></div>
                    <div className="relative z-10 flex items-center gap-4">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                      <p className="text-neutral-300">Gachibowli, Hyderabad</p>
                    </div>
                    <div className="relative z-10 flex items-center gap-4">
                      <div className="w-3 h-3 border-2 border-white rounded-sm bg-black"></div>
                      <p className="text-neutral-300">HITEC City, Hyderabad</p>
                    </div>
                  </div>

                  <div className="flex gap-4 mt-auto">
                    <button 
                      onClick={() => setRideRequest(false)}
                      className="flex-1 bg-neutral-800 hover:bg-neutral-700 py-4 rounded-xl font-bold transition-colors"
                    >
                      Decline
                    </button>
                    <button 
                      onClick={() => alert('Ride Accepted!')}
                      className="flex-1 bg-white text-black hover:bg-neutral-200 py-4 rounded-xl font-bold transition-colors"
                    >
                      Accept
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Map Area */}
        <div className="flex-1 bg-neutral-200 relative">
          <div className="absolute inset-0 bg-neutral-300 flex items-center justify-center">
            {/* Map Placeholder */}
            <div className="text-center">
              <Navigation className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
              <p className="text-neutral-500 font-medium">Driver Navigation Map</p>
              <p className="text-neutral-400 text-sm max-w-sm mt-2">In a real app, this would show turn-by-turn navigation.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
