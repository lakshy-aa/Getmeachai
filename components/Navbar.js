"use client";
import Link from "next/link";
import React, { useState } from "react";
import { useSession, signIn, signOut } from "next-auth/react";

const Navbar = () => {
  const { data: session } = useSession();
  const [showdropdown, setShowdropdown] = useState(false);

  return (
    <nav className="bg-black text-white px-8 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">
      {/* Logo Section */}
      <Link
        href="/"
        className="flex items-center gap-3 hover:scale-105 transition-transform duration-200"
      >
        <div className="w-10 h-10 rounded-full overflow-hidden border border-zinc-600 shadow shadow-yellow-500/30 bg-white">
          <img
            src="/tea.gif"
            alt="tea"
            className="object-cover w-full h-full"
          />
        </div>
        <span className="text-xl font-bold font-mono text-yellow-400 tracking-tight">
          ChaiTime
        </span>
      </Link>

      {/* Right Section */}
      {session ? (
        <div className="relative flex items-center gap-4">
          <button
            onClick={() => setShowdropdown(!showdropdown)}
            onBlur={() => {
              setTimeout(() => setShowdropdown(false), 200);
            }}
            className="flex items-center gap-2 text-sm px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition duration-150"
          >
            Welcome {session.user.name}
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Dropdown */}
          {showdropdown && (
            <div className="absolute top-12 left-0 bg-zinc-900 border border-zinc-700 rounded-lg shadow-lg w-48">
              <ul className="py-2 text-sm text-gray-200">
                <li>
                  <Link
                    href="/dashboard"
                    className="block px-4 py-2 hover:bg-zinc-800 transition"
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    href="/settings"
                    className="block px-4 py-2 hover:bg-zinc-800 transition"
                  >
                    Settings
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${session.user.username}`}
                    className="block px-4 py-2 hover:bg-zinc-800 transition"
                  >
                    Your Page
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => signOut()}
                    className="w-full text-left px-4 py-2 hover:bg-zinc-800 transition"
                  >
                    Sign Out
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      ) : (
        <Link href="/login">
          <button className="bg-zinc-800 hover:bg-zinc-700 text-white text-sm px-5 py-2.5 rounded-lg transition">
            Login
          </button>
        </Link>
      )}
    </nav>
  );
};

export default Navbar;
