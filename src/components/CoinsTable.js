//DISPLAY ALL COINS IN TABLE FORMAT

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CryptoState } from "../context/CryptoContext";

export function numberWithCommas(x) {
  return x?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Enhanced Loading Component
const TableSkeleton = () => (
  <div className="space-y-4">
    {[...Array(10)].map((_, i) => (
      <div key={i} className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl animate-pulse">
        <div className="w-12 h-12 bg-gray-600 rounded-full"></div>
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gray-600 rounded w-24"></div>
          <div className="h-3 bg-gray-500 rounded w-16"></div>
        </div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-600 rounded w-20"></div>
          <div className="h-3 bg-gray-500 rounded w-16"></div>
        </div>
        <div className="h-4 bg-gray-600 rounded w-16"></div>
        <div className="h-4 bg-gray-600 rounded w-24"></div>
      </div>
    ))}
  </div>
);

// Custom Pagination Component
const CustomPagination = ({ currentPage, totalPages, onPageChange }) => {
  const getPageNumbers = () => {
    const pages = [];
    const showPages = 5; // Number of visible page buttons
    
    let startPage = Math.max(1, currentPage - Math.floor(showPages / 2));
    let endPage = Math.min(totalPages, startPage + showPages - 1);
    
    if (endPage - startPage + 1 < showPages) {
      startPage = Math.max(1, endPage - showPages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  };

  return (
    <div className="flex items-center justify-center space-x-2 mt-8 pb-8">
      {/* Previous Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white 
                 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed 
                 transition-all duration-300 hover:scale-105 flex items-center space-x-1"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <span>Previous</span>
      </button>

      {/* Page Numbers */}
      <div className="flex space-x-1">
        {getPageNumbers().map((pageNum) => (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            className={`w-10 h-10 rounded-lg transition-all duration-300 font-medium
              ${pageNum === currentPage
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg scale-110'
                : 'bg-white/10 border border-white/20 text-gray-300 hover:bg-white/20 hover:text-white hover:scale-105'
              }`}
          >
            {pageNum}
          </button>
        ))}
      </div>

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white 
                 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed 
                 transition-all duration-300 hover:scale-105 flex items-center space-x-1"
      >
        <span>Next</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
};

const CoinsTable = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { currency, symbol, coins, loading, fetchCoins } = CryptoState();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCoins();
    // eslint-disable-next-line   
  }, [currency]);

  const handleSearch = () => {
    return coins.filter(
      (coin) =>
        coin.name.toLowerCase().includes(search.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(search.toLowerCase())
    );
  };

  const filteredCoins = handleSearch();
  const totalPages = Math.ceil(filteredCoins.length / 10);
  const startIndex = (page - 1) * 10;
  const endIndex = startIndex + 10;
  const currentCoins = filteredCoins.slice(startIndex, endIndex);

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scroll({ top: 450, behavior: 'smooth' });
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      {/* Header Section */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text 
                     bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 
                     mb-4 font-mono tracking-tight">
          Cryptocurrency Prices
        </h1>
        <p className="text-gray-400 text-lg mb-6">by Market Cap</p>
        
        {/* Decorative line */}
        <div className="flex items-center justify-center space-x-4 mb-8">
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-purple-400"></div>
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
          <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-purple-400"></div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative mb-8 max-w-md mx-auto">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search For a Crypto Currency..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 
                   rounded-2xl text-white placeholder-gray-400 focus:outline-none 
                   focus:ring-2 focus:ring-purple-500 focus:border-transparent
                   transition-all duration-300 hover:bg-white/15"
        />
        {/* Search glow effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/20 to-blue-500/20 
                      opacity-0 focus-within:opacity-100 transition-opacity duration-300 -z-10 blur"></div>
      </div>

      {/* Table Container */}
      <div className="bg-black/30 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
        {/* Loading State */}
        {loading ? (
          <div className="p-6">
            {/* Loading bar */}
            <div className="w-full bg-gray-700 rounded-full h-1 mb-6 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full 
                            animate-pulse" style={{ width: '70%' }}></div>
            </div>
            <TableSkeleton />
          </div>
        ) : (
          <>
            {/* Table Header */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4">
              <div className="grid grid-cols-4 gap-4 items-center">
                <div className="text-left">
                  <span className="text-white font-bold text-lg">Coin</span>
                </div>
                <div className="text-right">
                  <span className="text-white font-bold text-lg">Price</span>
                </div>
                <div className="text-right">
                  <span className="text-white font-bold text-lg">24h Change</span>
                </div>
                <div className="text-right">
                  <span className="text-white font-bold text-lg">Market Cap</span>
                </div>
              </div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-white/10">
              {currentCoins.map((coin, index) => {
                const profit = coin.price_change_percentage_24h > 0;

                return (
                  <div
                    key={coin.id}
                    onClick={() => navigate(`/coins/${coin.id}`)}
                    className="grid grid-cols-4 gap-4 items-center p-4 hover:bg-white/10 
                             cursor-pointer transition-all duration-300 group hover:scale-[1.02]
                             bg-gradient-to-r hover:from-purple-500/10 hover:to-blue-500/10"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {/* Coin Info */}
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <img
                          src={coin?.image}
                          alt={coin.name}
                          className="w-12 h-12 rounded-full group-hover:scale-110 transition-transform duration-300"
                        />
                        {/* Image glow on hover */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/30 to-blue-500/30 
                                      opacity-0 group-hover:opacity-100 blur transition-opacity duration-300"></div>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-white font-semibold text-lg uppercase group-hover:text-purple-300 
                                       transition-colors duration-300">
                          {coin.symbol}
                        </span>
                        <span className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">
                          {coin.name}
                        </span>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <span className="text-white text-lg font-semibold group-hover:text-purple-300 
                                     transition-colors duration-300">
                        {symbol} {numberWithCommas(coin.current_price.toFixed(2))}
                      </span>
                    </div>

                    {/* 24h Change */}
                    <div className="text-right">
                      <span className={`text-lg font-semibold flex items-center justify-end space-x-1
                                     ${profit ? 'text-green-400' : 'text-red-400'}`}>
                        {/* Trend icon */}
                        <svg className={`w-4 h-4 ${profit ? 'rotate-0' : 'rotate-180'}`} 
                             fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" 
                                d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z" 
                                clipRule="evenodd" />
                        </svg>
                        <span>
                          {profit && "+"}
                          {coin.price_change_percentage_24h.toFixed(2)}%
                        </span>
                      </span>
                    </div>

                    {/* Market Cap */}
                    <div className="text-right">
                      <span className="text-white text-lg font-semibold group-hover:text-blue-300 
                                     transition-colors duration-300">
                        {symbol} {numberWithCommas(coin.market_cap.toString().slice(0, -6))}M
                      </span>
                    </div>

                    {/* Hover indicator */}
                    <div className="absolute right-2 top-1/2 transform -translate-y-1/2 opacity-0 
                                  group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Pagination */}
      {!loading && filteredCoins.length > 10 && (
        <CustomPagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}

      {/* No Results */}
      {!loading && filteredCoins.length === 0 && (
        <div className="text-center py-12">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-blue-500 
                        rounded-full flex items-center justify-center opacity-50">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-xl text-gray-400 mb-2">No cryptocurrencies found</h3>
          <p className="text-gray-500">Try adjusting your search criteria</p>
        </div>
      )}

      {/* Stats Footer */}
      {!loading && filteredCoins.length > 0 && (
        <div className="mt-6 text-center">
          <p className="text-gray-400 text-sm">
            Showing {startIndex + 1}-{Math.min(endIndex, filteredCoins.length)} of{' '}
            <span className="text-purple-400 font-semibold">{filteredCoins.length}</span> cryptocurrencies
          </p>
        </div>
      )}
    </div>
  );
};

export default CoinsTable;