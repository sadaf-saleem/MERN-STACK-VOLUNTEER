import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [disableBtn, setDisableBtn] = useState(false);

  // Backend URL from .env
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!name || !email || !phone || !message) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      setDisableBtn(true);

      const res = await axios.post(
        `${BACKEND_URL}/api/v1/message/send`,
        { name, email, phone, message },
        { headers: { "Content-Type": "application/json" } }
      );

      // Reset form
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      toast.success(res.data.message);
      setDisableBtn(false);

    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Something went wrong!");
      setDisableBtn(false);
    }
  };

  return (
    <section className="contact">
      <div className="container">
        <div className="banner">
          <form onSubmit={handleSendMessage}>
            <h2>CONTACT US</h2>
            <div>
              <input
                type="text"
                value={name}
                placeholder="Your Name"
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="email"
                value={email}
                placeholder="Your Email"
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="number"
                value={phone}
                placeholder="Phone Number"
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <textarea
              rows="10"
              value={message}
              placeholder="Message"
              onChange={(e) => setMessage(e.target.value)}
            />
            <button className="btn" type="submit" disabled={disableBtn}>
              {disableBtn ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
