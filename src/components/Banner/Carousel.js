// Carousel.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { TrendingCoins } from '../../config/Api';
import { CryptoState } from '../../context/CryptoContext';

// TO DISPLAY PRICE AND CAP ( FORMAT )
export function numberWithCommas(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

const Carousel = () => {
  const [trending, setTrending] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const { currency, symbol } = CryptoState();

  useEffect(() => {
    const fetchTrendingCoins = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(TrendingCoins(currency));
        setTrending(data);
        setIsLoading(false);
      } catch (error) {
        console.error('Could not fetch trending coins:', error);
        setIsLoading(false);
      }
    };
    fetchTrendingCoins();
  }, [currency]);

  // Auto-scroll carousel
  useEffect(() => {
    if (trending.length > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => 
          prev >= trending.length - 4 ? 0 : prev + 1
        );
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [trending.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev >= trending.length - 4 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev <= 0 ? Math.max(0, trending.length - 4) : prev - 1
    );
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-6xl mx-auto">
        <div className="bg-black/30 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex flex-col items-center p-6 bg-white/5 rounded-2xl animate-pulse">
                <div className="w-16 h-16 bg-gray-600 rounded-full mb-4"></div>
                <div className="w-12 h-4 bg-gray-600 rounded mb-2"></div>
                <div className="w-8 h-3 bg-gray-600 rounded mb-2"></div>
                <div className="w-20 h-4 bg-gray-600 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const visibleCoins = trending.slice(currentIndex, currentIndex + 4);

  return (
    <div className="w-full max-w-6xl mx-auto relative">
      {/* Main Carousel Container */}
      <div className="relative overflow-hidden bg-black/30 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-blue-500/10 rounded-3xl"></div>
        
        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110 group"
        >
          <svg className="w-6 h-6 text-white group-hover:text-purple-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110 group"
        >
          <svg className="w-6 h-6 text-white group-hover:text-purple-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Carousel Items */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {visibleCoins.map((coin, index) => {
            const profit = coin.price_change_percentage_24h >= 0;
            
            return (
              <Link
                key={coin.id}
                to={`/coins/${coin.id}`}
                className="group relative"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 
                             border border-white/20 hover:border-purple-500/50 
                             transition-all duration-500 hover:scale-105 hover:bg-white/15
                             backdrop-blur-sm overflow-hidden">
                  
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 
                               opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                  
                  {/* Coin Image */}
                  <div className="relative mb-4 flex justify-center">
                    <div className="relative">
                      <img
                        src={coin?.image}
                        alt={coin.name}
                        className="w-16 h-16 rounded-full group-hover:scale-110 transition-all duration-500 
                                 shadow-lg group-hover:shadow-purple-500/30"
                      />
                      {/* Image glow */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/30 to-blue-500/30 
                                   opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500"></div>
                    </div>
                  </div>
                  
                  {/* Coin Info */}
                  <div className="text-center space-y-2 relative z-10">
                    {/* Symbol */}
                    <div className="text-white font-bold text-lg uppercase tracking-wider 
                                  group-hover:text-transparent group-hover:bg-clip-text 
                                  group-hover:bg-gradient-to-r group-hover:from-purple-300 
                                  group-hover:to-blue-300 transition-all duration-300">
                      {coin?.symbol}
                    </div>
                    
                    {/* Price Change */}
                    <div className={`text-sm font-semibold flex items-center justify-center space-x-1 
                                   ${profit ? 'text-green-400' : 'text-red-400'}`}>
                      <span className={`inline-block w-0 h-0 border-l-2 border-r-2 border-transparent 
                                      ${profit ? 'border-b-4 border-b-green-400' : 'border-t-4 border-t-red-400'}`}>
                      </span>
                      <span>
                        {profit && '+'}
                        {coin?.price_change_percentage_24h?.toFixed(2)}%
                      </span>
                    </div>
                    
                    {/* Current Price */}
                    <div className="text-white text-xl font-bold bg-gradient-to-r from-white to-gray-300 
                                  bg-clip-text group-hover:from-purple-300 group-hover:to-blue-300 
                                  transition-all duration-300">
                      {symbol} {numberWithCommas(coin?.current_price.toFixed(2))}
                    </div>
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute top-2 right-2 w-2 h-2 bg-purple-400 rounded-full 
                               opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300"></div>
                  <div className="absolute bottom-2 left-2 w-1 h-1 bg-blue-400 rounded-full 
                               opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-300 delay-200"></div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Progress Indicators */}
        <div className="flex justify-center space-x-3 mt-8">
          {Array.from({ length: Math.max(1, trending.length - 3) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-gradient-to-r from-purple-400 to-blue-400 w-8' 
                  : 'bg-white/30 hover:bg-white/50 w-2'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Side decorations */}
      <div className="absolute -top-4 -left-4 w-8 h-8 bg-purple-500/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-blue-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
    </div>
  );
};

export default Carousel;