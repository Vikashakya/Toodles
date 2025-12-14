import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks! Your message has been sent.");
    // You can add real backend submit logic here
  };

  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p>Have a question or suggestion? We’d love to hear from you.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="your@email.com"
          required
        />

        <label>Message</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Write your message..."
          required
        />

        <button type="submit">Send Message</button>
      </form>

      <div className="contact-details">
        <h2>Other Ways to Reach Us</h2>
        <p><strong>Support:</strong> support@toodlefun.com</p>
        <p><strong>Business:</strong> business@toodlefun.com</p>
        <p><strong>Reports:</strong> report@toodlefun.com</p>
      </div>
    </div>
  );
};

export default Contact;
