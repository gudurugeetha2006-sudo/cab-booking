'use client';
import { Users, Car, Map, DollarSign, Activity, Settings, LogOut } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-neutral-100 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-black text-white flex flex-col hidden md:flex">
        <div className="p-6">
          <h1 className="text-2xl font-bold tracking-tight">RideFlow Admin</h1>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-2">
          <a href="#" className="flex items-center gap-3 bg-neutral-800 px-4 py-3 rounded-xl font-medium">
            <Activity className="w-5 h-5" /> Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 hover:bg-neutral-900 px-4 py-3 rounded-xl font-medium transition-colors text-neutral-400 hover:text-white">
            <Users className="w-5 h-5" /> Users
          </a>
          <a href="#" className="flex items-center gap-3 hover:bg-neutral-900 px-4 py-3 rounded-xl font-medium transition-colors text-neutral-400 hover:text-white">
            <Car className="w-5 h-5" /> Drivers
          </a>
          <a href="#" className="flex items-center gap-3 hover:bg-neutral-900 px-4 py-3 rounded-xl font-medium transition-colors text-neutral-400 hover:text-white">
            <Map className="w-5 h-5" /> Rides
          </a>
          <a href="#" className="flex items-center gap-3 hover:bg-neutral-900 px-4 py-3 rounded-xl font-medium transition-colors text-neutral-400 hover:text-white">
            <Settings className="w-5 h-5" /> Settings
          </a>
        </nav>
        <div className="p-4 border-t border-neutral-800">
          <Link href="/" className="flex items-center gap-3 hover:bg-neutral-900 px-4 py-3 rounded-xl font-medium transition-colors text-neutral-400 hover:text-white">
            <LogOut className="w-5 h-5" /> Exit Portal
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="bg-white px-8 py-6 flex justify-between items-center border-b border-neutral-200">
          <h2 className="text-2xl font-bold">Overview</h2>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-bold">
              A
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8 overflow-y-auto flex-1">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                  <DollarSign className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-neutral-500 font-medium mb-1">Today&apos;s Revenue</h3>
              <p className="text-3xl font-bold">₹32,489</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                  <Map className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-neutral-500 font-medium mb-1">Today&apos;s Rides</h3>
              <p className="text-3xl font-bold">342</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                  <Car className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-neutral-500 font-medium mb-1">Active Drivers</h3>
              <p className="text-3xl font-bold">89</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                  <Users className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-neutral-500 font-medium mb-1">Total Users</h3>
              <p className="text-3xl font-bold">12,403</p>
            </div>
          </div>

          {/* Recent Rides Table */}
          <div className="bg-white border border-neutral-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-neutral-200 flex justify-between items-center">
              <h3 className="text-lg font-bold">Recent Live Rides</h3>
              <button className="text-sm font-medium hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 text-sm uppercase tracking-wider">
                    <th className="px-6 py-4 font-medium">Ride ID</th>
                    <th className="px-6 py-4 font-medium">Passenger</th>
                    <th className="px-6 py-4 font-medium">Driver</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  <tr className="hover:bg-neutral-50 transition-colors">
                    <td className="px-6 py-4 font-medium">#RF-8921</td>
                    <td className="px-6 py-4">Sarah Jenkins</td>
                    <td className="px-6 py-4">Michael Chen</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse"></span>
                        In Progress
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium">₹450</td>
                  </tr>
                  <tr className="hover:bg-neutral-50 transition-colors">
                    <td className="px-6 py-4 font-medium">#RF-8920</td>
                    <td className="px-6 py-4">David Smith</td>
                    <td className="px-6 py-4">Searching...</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-600 animate-pulse"></span>
                        Requested
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium">₹280</td>
                  </tr>
                  <tr className="hover:bg-neutral-50 transition-colors">
                    <td className="px-6 py-4 font-medium">#RF-8919</td>
                    <td className="px-6 py-4">Emily Davis</td>
                    <td className="px-6 py-4">Robert Wilson</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 text-neutral-600">
                        Completed
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium">₹650</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
