import Link from 'next/link';
import { Car, User, Shield, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans">
      <header className="bg-black text-white py-6 px-8 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Car className="w-8 h-8" />
          <h1 className="text-2xl font-bold tracking-tight">RideFlow</h1>
        </div>
        <nav className="hidden md:flex gap-6 font-medium">
          <Link href="/passenger" className="hover:text-neutral-300 transition-colors">Ride</Link>
          <Link href="/driver" className="hover:text-neutral-300 transition-colors">Drive</Link>
          <Link href="/admin" className="hover:text-neutral-300 transition-colors">Business</Link>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center bg-black text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1549317336-206569e8475c?q=80&w=2070&auto=format&fit=crop" 
            alt="Taxi in city" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="relative z-20 container mx-auto px-8">
            <h2 className="text-5xl md:text-7xl font-bold mb-6 max-w-3xl leading-tight">
              Go anywhere with <br/> RideFlow
            </h2>
            <p className="text-xl mb-10 text-neutral-300 max-w-xl">
              Request a ride, hop in, and go. The smartest way to get around the city.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/passenger" className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors w-fit">
                Book a ride <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/driver" className="bg-neutral-800 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-neutral-700 transition-colors w-fit">
                Apply to drive
              </Link>
            </div>
          </div>
        </section>

        {/* Portals Section */}
        <section className="py-24 container mx-auto px-8">
          <h3 className="text-3xl font-bold mb-12 text-center">Access Portals</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/passenger" className="group block h-full">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-xl transition-all duration-300 h-full">
                <div className="bg-black text-white w-12 h-12 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <User className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold mb-3">Passenger Dashboard</h4>
                <p className="text-neutral-600 mb-6">Book rides, track drivers in real-time, manage payments and view history.</p>
                <span className="font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Enter portal <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
            
            <Link href="/driver" className="group block h-full">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-xl transition-all duration-300 h-full">
                <div className="bg-black text-white w-12 h-12 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Car className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold mb-3">Driver Dashboard</h4>
                <p className="text-neutral-600 mb-6">Accept rides, navigate, manage your vehicle, and track earnings.</p>
                <span className="font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Enter portal <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            <Link href="/admin" className="group block h-full">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-xl transition-all duration-300 h-full">
                <div className="bg-black text-white w-12 h-12 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Shield className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold mb-3">Admin Panel</h4>
                <p className="text-neutral-600 mb-6">Manage users, oversee rides, verify documents, and view analytics.</p>
                <span className="font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Enter portal <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
