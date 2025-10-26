import React from "react";

const About = () => {
  return (
    <div className="flex justify-center py-12 px-4 bg-[#14161a] text-gray-200">
      <div className="max-w-5xl w-full bg-[#1f2127] p-8 rounded-2xl shadow-lg">
        {/* Header */}
        <h1 className="text-4xl font-bold text-center text-yellow-400 mb-4">
          About CryptoTracker
        </h1>
        <div className="h-1 bg-yellow-400 w-32 mx-auto mb-8 rounded"></div>

        {/* Introduction */}
        <h2 className="text-2xl font-semibold text-yellow-400 mb-2">Welcome to CryptoTracker</h2>
        <p className="mb-6">
          CryptoTracker is a real-time cryptocurrency tracking platform designed to help users monitor the dynamic world of digital currencies. Stay updated with the latest prices, market trends, and coin information—all in one place.
        </p>

        {/* Mission */}
        <h2 className="text-2xl font-semibold text-yellow-400 mb-2">Our Mission</h2>
        <p className="mb-6">
          Our mission is to make cryptocurrency information accessible and easy to understand for everyone—from beginners to experienced traders. We aim to provide accurate, up-to-date data so you can make informed decisions.
        </p>

        {/* Features */}
        <h2 className="text-2xl font-semibold text-yellow-400 mb-2">Features</h2>
        <ul className="list-disc list-inside space-y-2 mb-6">
          <li>Real-Time Price Tracking for Bitcoin, Ethereum, and thousands of other cryptocurrencies.</li>
          <li>Market Trends & Charts with historical data.</li>
          <li>Portfolio Monitoring to track your holdings.</li>
          <li>Alerts & Notifications for price changes or trends.</li>
        </ul>

        {/* Audience */}
        <h2 className="text-2xl font-semibold text-yellow-400 mb-2">Who It's For</h2>
        <p className="mb-6">
          CryptoTracker is perfect for crypto enthusiasts, traders, investors, and anyone curious about the world of digital currencies.
        </p>

        {/* CTA */}
        <h2 className="text-2xl font-semibold text-yellow-400 mb-2">Get Started</h2>
        <p>
          Start tracking your favorite cryptocurrencies today and stay ahead in the fast-moving crypto market. For feedback or suggestions, feel free to contact us!
        </p>
      </div>
    </div>
  );
};

export default About;
