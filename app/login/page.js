"use client";
import React from 'react';
import { FaGoogle, FaGithub, FaTwitter, FaFacebook } from 'react-icons/fa';
import { useSession, signIn, signOut } from "next-auth/react";
import { useRouter } from 'next/navigation';

const Login = () => {
  const { data: session } = useSession();
  const router = useRouter();

  if (session) {
    router.push('/');
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-zinc-950 p-8 rounded-xl shadow-lg w-full max-w-md text-center border border-zinc-800">
        <h1 className="text-3xl font-bold text-yellow-400 mb-6">Welcome Back</h1>
        <p className="text-zinc-400 mb-6">Login with your social account</p>

        <div className="space-y-4">
          <button
            className="flex items-center justify-center w-full px-4 py-2 bg-zinc-200 text-black rounded-md font-semibold hover:bg-white transition"
            onClick={() => signIn("google")}
          >
            <FaGoogle className="mr-2" />
            Continue with Google
          </button>

          <button
            className="flex items-center justify-center w-full px-4 py-2 bg-zinc-800 text-white rounded-md font-semibold hover:bg-zinc-700 transition"
            onClick={() => signIn("github")}
          >
            <FaGithub className="mr-2" />
            Continue with GitHub
          </button>

          <button
            className="flex items-center justify-center w-full px-4 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-500 transition"
            onClick={() => signIn("twitter")}
          >
            <FaTwitter className="mr-2" />
            Continue with Twitter
          </button>

          <button
            className="flex items-center justify-center w-full px-4 py-2 bg-blue-800 text-white rounded-md font-semibold hover:bg-blue-700 transition"
            onClick={() => signIn("facebook")}
          >
            <FaFacebook className="mr-2" />
            Continue with Facebook
          </button>
        </div>

        <p className="text-zinc-500 text-sm mt-6">
          By continuing, you agree to our{' '}
          <span className="underline cursor-pointer hover:text-white">Terms</span> &{' '}
          <span className="underline cursor-pointer hover:text-white">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
};

export default Login;
