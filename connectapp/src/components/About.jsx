import React from "react";
import "./About.css"; // optional if you want styles

const About = () => {
  return (
    <div className="about-container">
      <h1>About Us</h1>
      <p>
        Welcome to <strong>Toodle.fun</strong> — a place where real, spontaneous
        conversations happen. Our platform connects you with people from around
        the world in seconds through fast, secure, and anonymous video chat.
      </p>

      <h2>What We Offer</h2>
      <ul>
        <li>⚡ Instant one-click matching</li>
        <li>🌍 A global community available 24/7</li>
        <li>🔒 Privacy-first experience with no data stored</li>
        <li>🛡️ Smart moderation for safe interactions</li>
        <li>📱 Works smoothly on any device</li>
      </ul>

      <h2>Our Vision</h2>
      <p>
        We believe conversations should be natural and barrier-free. Our goal is
        to help people connect, learn, and share moments—one random video chat at
        a time.
      </p>
    </div>
  );
};

export default About;
