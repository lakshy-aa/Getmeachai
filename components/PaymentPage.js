"use client";
import React, { useEffect } from "react";
import Script from "next/script";
import { initiate } from "@/actions/useractions";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { fetchUser, fetchPayments } from "@/actions/useractions";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

const PaymentPage = ({ username }) => {
  // const { data: session } = useSession();
  const SearchParams = useSearchParams();
  const router = useRouter();

  const [paymentform, setPaymentform] = useState({
    name: "",
    message: "",
    amount: "",
  });
  const [currentUser, setCurrentUser] = useState({});
  const [payments, setPayments] = useState([]);

  const handleChange = (e) => {
    setPaymentform({
      ...paymentform,
      [e.target.name]: e.target.value,
    });
  };

  useEffect(() => {
    getInfo();
  }, []);

  useEffect(() => {
    if (SearchParams.get("paymentdone") === "true") {
      toast("✅ Payment successful", {
        position: "top-right",
        autoClose: 2000,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: true,
        theme: "dark",
      });
    }
    router.push(`/${username}`);
  }, []);

  const getInfo = async () => {
    let u = await fetchUser(username);
    setCurrentUser(u);
    let dbpayments = await fetchPayments(username);
    setPayments(dbpayments);
  };

  const pay = async (amount) => {
    // get the order ID
    let a = await initiate(amount, username, paymentform);
    let orderId = a.id;
    console.log(process.env.NEXT_PUBLIC_KEY_ID);
    var options = {
      key: process.env.NEXT_PUBLIC_KEY_ID, // Enter the Key ID generated from the Dashboard

      amount: amount, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
      currency: "INR",
      name: "Get me a Chai",
      description: "Test Transaction",
      image: "https://example.com/your_logo",
      order_id: orderId, //This is a sample Order ID. Pass the `id` obtained in the response of Step 1
      callback_url: `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
      prefill: {
        name: "Gaurav Kumar",
        email: "gaurav.kumar@example.com",
        contact: "9000090000",
      },
      notes: {
        address: "Razorpay Corporate Office",
      },
      theme: {
        color: "#3399cc",
      },
    };
    var rzp1 = new Razorpay(options);

    rzp1.open();
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={true}
        pauseOnFocusLoss={false}
        draggable
        pauseOnHover={false}
        theme="dark"
      />

      <div className="bg-black text-white min-h-screen">
        {/* Background Image Section */}
        <div className="relative w-full h-[400px]">
          <img
            src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3IjoxOTIwLCJ3ZSI6MX0%3D/18.gif?token-hash=2XoNFaHKobezslMvn4tj7xA6qgIPOBaiMNFvHpZ859g%3D&amp;token-time=1754265600"
            alt="bg"
            className="w-full h-full object-cover"
          />

          {/* Profile Image - bottom center */}
          <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 z-20">
            <img
              src="https://plus.unsplash.com/premium_photo-1667030474693-6d0632f97029?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2F0fGVufDB8fDB8fHww"
              alt="profile"
              className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
            />
          </div>
        </div>

        {/* Username and Intro */}
        <div className="mt-20 text-center px-4">
          <h1 className="text-2xl font-bold">{username}</h1>
          <p className="mt-2 max-w-xl mx-auto text-gray-300">
            Welcome to my page! Here you can support me by buying a chai or
            making a donation. Your support helps me create more content and
            keep this page running. Thank you for being here!
          </p>
        </div>

        {/* Payment Sections */}
        <div className="mt-12 flex flex-col md:flex-row justify-center gap-8 px-4 md:px-12 pb-20">
          {/* Supporters List */}
          <div className="w-full md:w-1/2 bg-white/5 p-6 rounded-lg shadow-lg backdrop-blur-md">
            <h2 className="text-xl font-semibold mb-4 text-center">
              Supporters
            </h2>
            <ul className="space-y-3">
              {payments.length === 0 ? (
                <p className="text-gray-400 text-center">
                  No payments yet. Be the first to support!
                </p>
              ) : (
                payments.map((p, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 bg-white/10 p-3 rounded-md hover:bg-white/20"
                  >
                    <img
                      src="/user.gif"
                      alt="user"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <span>
                      <strong>{p.name}</strong> donated ₹{p.amount} — "
                      {p.message}"
                    </span>
                  </li>
                ))
              )}
            </ul>
          </div>

          {/* Make Payment Section */}
          <div className="w-full md:w-1/2 bg-white/5 p-6 rounded-lg shadow-lg backdrop-blur-md">
            <h2 className="text-xl font-semibold mb-4 text-center">
              Make a Payment
            </h2>
            <div className="space-y-4">
              <input
                type="text"
                value={paymentform.name}
                onChange={handleChange}
                placeholder="Enter Name"
                name="name"
                className="w-full px-4 py-2 rounded-md bg-black border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="text"
                value={paymentform.message}
                onChange={handleChange}
                placeholder="Message"
                name="message"
                className="w-full px-4 py-2 rounded-md bg-black border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="text"
                value={paymentform.amount}
                onChange={handleChange}
                placeholder="₹ Enter Amount"
                name="amount"
                className="w-full px-4 py-2 rounded-md bg-black border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                onClick={() => pay(Number.parseInt(paymentform.amount) * 100)}
                type="button"
                className="w-full bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-white font-semibold py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!paymentform.name || !paymentform.amount}
              >
                Pay
              </button>
              <div className="flex gap-3 justify-center">
                {[10, 20, 30].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => pay(amount * 100)}
                    type="button"
                    className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-white font-semibold py-2 px-4 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={!paymentform.name || !paymentform.amount}
                  >
                    Pay ₹{amount}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentPage;
