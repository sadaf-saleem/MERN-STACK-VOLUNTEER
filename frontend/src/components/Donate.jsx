import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Donate = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [amount, setAmount] = useState("");
  const [disableBtn, setDisableBtn] = useState(false);

  // Backend URL from .env
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (!amount || amount <= 0) {
      toast.error("Enter a valid donation amount");
      return;
    }

    try {
      setDisableBtn(true);

      const res = await axios.post(
        `${BACKEND_URL}/api/v1/checkout`,
        { name, email, message, amount },
        { headers: { "Content-Type": "application/json" } }
      );

      toast.success("Donation Successful");

      setName("");
      setEmail("");
      setMessage("");
      setAmount("");
      setDisableBtn(false);

    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
      setDisableBtn(false);
    }
  };

  return (
    <section className="donate">
      <form onSubmit={handleCheckout}>
        <div>
          <img src="/logo.png" alt="logo" />
        </div>

        <div>
          <label>Show your love for Poors</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter Donation Amount (USD)"
          />
        </div>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name"
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address"
        />

        <input
          type="text"
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button type="submit" className="btn" disabled={disableBtn}>
          {disableBtn ? "Processing..." : `Donate ${amount ? `$${amount}` : "$0"}`}
        </button>
      </form>
    </section>
  );
};

export default Donate;
