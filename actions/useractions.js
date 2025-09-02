"use server";

import Razorpay from "razorpay";
import Payment from "@/models/Payment";
import User from "@/models/User";

import connectDb from "@/db/connectDb";

export const initiate = async (amount, to_username, paymentform) => {
  await connectDb();
  console.log(process.env.NEXT_PUBLIC_KEY_ID);
  var instance = new Razorpay({
    key_id: process.env.NEXT_PUBLIC_KEY_ID,
    key_secret: process.env.KEY_SECRET,
  });
  instance.orders.create({
    amount: 50000,
    currency: "INR",
    receipt: "receipt#1",
    notes: {
      info1: "value3",
      info2: "value2",
    },
  });

  let options = {
    amount: Number.parseInt(amount),
    currency: "INR",
  };
  let x = await instance.orders.create(options);
  await Payment.create({
    oid: x.id,
    amount: amount/100,
    to_username: to_username,
    name: paymentform.name,
    message: paymentform.message,
  });
  return x;
};

export const fetchUser = async (username) => {
  await connectDb();
  let u = await User.findOne({ username: username });
  let user = u.toObject({ flattenObjectIds: true });
  return user;
};
export const fetchPayments = async (username) => {
  await connectDb();

  let p = await Payment.find({ to_username: username , done:true}).sort({ amount: -1 });
  // flatten object ids
  let payments = p.map((doc) => doc.toObject({ flattenObjectIds: true }));
  return payments;
};

export const updateUser = async (username, data) => {
  await connectDb();
  let u = await User.findOneAndUpdate(
    { username: username },
    data,
    { new: true }
  );  
  let user = u.toObject({ flattenObjectIds: true });
  return user;
}
