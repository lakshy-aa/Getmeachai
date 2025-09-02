"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

const Dashboard = () => {
  const router = useRouter();
  const { data: session } = useSession();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    username: "",
    razorpayId: "",
    razorpaySecret: "",
  });

  useEffect(() => {
    if (!session) {
      router.push("/login");
    } else {
      setFormData({
        ...formData,
        name: session?.user?.name || "",
        email: session?.user?.email || "",
      });
    }
  }, [router, session]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    // API logic yahan implement karo
  };

  return (
    <div className="min-h-screen w-full bg-black text-white flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl bg-[#111111] border border-gray-800 rounded-2xl shadow-xl p-8 backdrop-blur-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">
          👋 Welcome {session?.user?.name?.split(" ")[0] || "User"}
        </h1>
        <p className="text-gray-400 mb-8 text-center text-sm">
          Update your profile and Razorpay credentials to start receiving chai support.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {[
            { label: "Name", name: "name", type: "text", placeholder: "Enter your name" },
            { label: "Email", name: "email", type: "email", placeholder: "Enter your email" },
            { label: "Username", name: "username", type: "text", placeholder: "Choose a username" },
            { label: "Razorpay ID", name: "razorpayId", type: "text", placeholder: "Enter Razorpay ID" },
            { label: "Razorpay Secret", name: "razorpaySecret", type: "password", placeholder: "Enter Razorpay Secret" },
          ].map((field) => (
            <div key={field.name}>
              <label className="block mb-1 text-sm font-medium text-gray-300">
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-xl bg-[#1a1a1a] border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-600"
                placeholder={field.placeholder}
              />
            </div>
          ))}

          <button
            type="submit"
            className="w-full text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-800 font-medium rounded-xl text-sm px-5 py-2.5 text-center mt-2 transition"
          >
            Save Details
          </button>
        </form>
      </div>
    </div>
  );
};

export default Dashboard;
