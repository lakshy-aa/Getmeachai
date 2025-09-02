import React from "react";
import Link from "next/link";

const Home = () => {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-12 flex flex-col items-center justify-center gap-20">
      {/* Hero Section */}
      <section className="w-full max-w-5xl text-center flex flex-col items-center gap-6">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight text-yellow-400 flex items-center justify-center gap-3">
          Welcome to Get me a Chai
          <img src="/tea.gif" alt="tea" className="w-14 h-14" />
        </h1>
        <p className="text-lg text-gray-300">
          Order your favorite chai online and enjoy it at home!
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-6">
          <Link href="/login">
            <button className="bg-gradient-to-br from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-black font-semibold px-6 py-2 rounded-full shadow-md transition duration-300">
              Start Here
            </button>
          </Link>
          <Link href="/dashboard">
            <button className="bg-gradient-to-br from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-semibold px-6 py-2 rounded-full shadow-md transition duration-300">
              Get Started
            </button>
          </Link>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-white/10"></div>

      {/* Features Section */}
      <section className="w-full max-w-6xl">
        <h2 className="text-3xl font-semibold text-center mb-10">
          Your fans can buy you a chai
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 - Teamwork */}
          <div className="bg-zinc-900 p-6 rounded-xl shadow-md border border-zinc-700 hover:scale-105 transition">
            <img src="/teamwork.gif" alt="teamwork" className="w-16 h-16 mb-4" />
            <h3 className="text-xl font-bold text-yellow-400 mb-2">
              Team Support
            </h3>
            <p className="text-gray-400">
              Let your team or followers support you with love and appreciation.
            </p>
          </div>

          {/* Card 2 - Rupee */}
          <div className="bg-zinc-900 p-6 rounded-xl shadow-md border border-zinc-700 hover:scale-105 transition">
            <img src="/rupee.gif" alt="fund" className="w-16 h-16 mb-4" />
            <h3 className="text-xl font-bold text-yellow-400 mb-2">
              Get Funded
            </h3>
            <p className="text-gray-400">
              Receive rupees directly from fans as donation or chai gifts.
            </p>
          </div>

          {/* Card 3 - Custom Page (absolute link) */}
          <div className="bg-zinc-900 p-6 rounded-xl shadow-md border border-zinc-700 hover:scale-105 transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="custom"
              className="w-16 h-16 mb-4 rounded-md bg-white p-1"
            />
            <h3 className="text-xl font-bold text-yellow-400 mb-2">
              Custom Page
            </h3>
            <p className="text-gray-400">
              Build your own donation page where fans can connect and support you.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
