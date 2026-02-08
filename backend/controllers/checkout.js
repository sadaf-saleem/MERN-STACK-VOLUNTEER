import crypto from "crypto";
import { Volunteer } from "../models/volunteer.js";

export const checkout = async (req, res) => {
  try {
    const { name, email, amount } = req.body;

    // 🔹 Fake invoice (demo purpose)
    const fakeInvoice = {
      result: {
        order_id: crypto.randomBytes(12).toString("hex"),
        status: "paid",
      },
    };

    // 🔹 Save to database
    await Volunteer.create({
      name,
      email,
      amount,
      orderId: fakeInvoice.result.order_id,
      paymentStatus: fakeInvoice.result.status,
    });

    res.status(200).json({
      success: true,
      message: "Donation successful",
      invoice: fakeInvoice,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
