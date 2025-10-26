import React from 'react';
import Carousel from './Carousel';

const Banner = () => {
  return (
    <div className="relative min-h-[600px] bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(./banner2.jpg)' }}
      />
      
      {/* Dynamic Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-slate-900/70 to-blue-900/50"></div>

      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-purple-500/5 to-transparent rounded-full"></div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 6}s`
            }}
          />
        ))}
      </div>

      <div className="relative container mx-auto px-6 py-16 flex flex-col justify-around min-h-[600px] z-10">
        {/* Header Section */}
        <div className="text-center space-y-6 py-12">
          {/* Main Title */}
          <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 mb-6 animate-gradient-x font-mono tracking-tight">
            Crypto Pulse
          </h1>
          
          {/* Glowing effect behind title */}
          <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-24 bg-purple-500/20 blur-2xl rounded-full"></div>
          
          {/* Subtitle */}
          <p className="text-gray-300 text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed font-light">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Get all your Info regarding your favourite{' '}
            </span>
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent font-semibold">
              Crypto Currency!
            </span>
          </p>
          
          {/* Decorative elements */}
          <div className="flex justify-center items-center space-x-4 mt-8">
            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-purple-400"></div>
            <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse delay-300"></div>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-700"></div>
            <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-400"></div>
          </div>
        </div>

        {/* Carousel Section */}
        <div className="flex-1 flex items-center justify-center">
          <Carousel />
        </div>
      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-16 text-slate-900" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,60 C200,100 400,20 600,60 C800,100 1000,20 1200,60 L1200,120 L0,120 Z" fill="currentColor" opacity="0.3"></path>
        </svg>
      </div>
    </div>
  );
};

export default Banner;