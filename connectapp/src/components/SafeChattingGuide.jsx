import React from "react";

export default function SafeChattingGuide() {
  return (
    <div className="content-text" style={{padding: "20px", margin: "20px", background: "white"}}>
      
      <section>
        <h3>Introduction</h3>
        <p>
          Engaging in conversations with new people online can be exciting and enriching.
          However, it's important to stay safe while chatting with strangers. Our guide provides
          essential tips to help you navigate online chats safely and responsibly. Whether you're
          a regular user or new to online chatting, these guidelines will help ensure a secure and
          enjoyable experience.
        </p>
      </section>

      <section>
        <h4>Tips for Safe Chatting</h4>
        <ol>
          <li><strong>Personal Information:</strong> Never share personal information like your real name, address, phone number, or financial details with strangers.</li>
          <li><strong>Photos and Videos:</strong> Be cautious about sharing photos or videos. Remember that once something is shared online, it's difficult to control where it might end up.</li>
          <li><strong>Meeting in Person:</strong> Avoid agreeing to meet someone in person whom you've only spoken to online. If you decide to meet, choose a public place and inform a friend or family member of your plans.</li>
          <li><strong>Suspicious Behavior:</strong> Be alert to suspicious behavior, such as someone insisting on personal information, being overly aggressive, or trying to manipulate you.</li>
          <li><strong>Report and Block:</strong> Use the platform's features to report any inappropriate behavior and block users who make you uncomfortable.</li>
          <li><strong>Scams and Phishing:</strong> Be wary of scams and phishing attempts. Never click on suspicious links or respond to requests for money.</li>
          <li><strong>Privacy Settings:</strong> Familiarize yourself with the site’s privacy settings and use them to control who can see your profile and contact you.</li>
          <li><strong>Trust Your Instincts:</strong> If something feels off, trust your instincts and discontinue the conversation.</li>
          <li><strong>Mental Health:</strong> Be mindful of the impact of online interactions on your mental health. Take breaks if you feel overwhelmed.</li>
        </ol>
      </section>

      <section className="parental-responsibility">
        <h4>Parents' Responsibility</h4>
        <p>Our website is strictly for users over 18. It's crucial for parents to ensure their children do not access it. Here are essential steps:</p>
        <ol>
          <li><strong>Parental Controls:</strong> On Android, set controls in ‘Settings’ under ‘Digital Wellbeing & Parental Controls’. For iPhone, use ‘Screen Time’ in ‘Settings’ for ‘Content & Privacy Restrictions’.</li>
          <li><strong>Discuss Online Safety:</strong> Regularly talk with your children about the importance of respecting age restrictions on websites.</li>
          <li><strong>Monitor Online Activity:</strong> Keep track of the websites and apps your children use and maintain open communication about their online experiences.</li>
        </ol>
        <p>By actively participating in your children’s online life, you can prevent their access to sites meant for adults.</p>
      </section>

      <section>
        <p>
          Most people you'll encounter here are friendly, enhancing the chat experience. While we strive to make this website a safe place for everyone, it's important to remember that unexpected situations can occur. We encourage you to remain alert and use our reporting tools or contact form if you come across anything concerning. Together, we're working towards creating a welcoming and secure community for all our users.
        </p>
      </section>

    </div>
  );
}
