import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { CryptoState } from '../context/CryptoContext';
import { HistoricalChart } from '../config/Api';
import { chartDays } from '../config/Data';
import SelectButton from './SelectButton';
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon, CalendarIcon, ClockIcon  } from '@heroicons/react/24/outline';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const CoinInfo = ({ coin }) => {
  const [historicalData, setHistoricalData] = useState(null);
  const [days, setDays] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [coinImageError, setCoinImageError] = useState(false);
  const { currency } = CryptoState();

  // Handle coin image error
  const handleCoinImageError = () => {
    console.log("Coin image failed to load:", coin?.image);
    setCoinImageError(true);
  };

  // Reset image error when coin changes
  useEffect(() => {
    setCoinImageError(false);
  }, [coin?.image]);

  // Debug logging for coin data
  useEffect(() => {
    console.log("Coin object:", coin);
    console.log("Coin image URL:", coin?.image);
  }, [coin]);

  useEffect(() => {
    const fetchHistoricalData = async () => {
      try {
        setLoading(true);
        setError(null);
        const { data } = await axios.get(HistoricalChart(coin.id, days, currency));
        setHistoricalData(data.prices);
      } catch (error) {
        console.error('Could not fetch historical data:', error);
        setError('Failed to fetch chart data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (coin?.id) {
      fetchHistoricalData();
    }
  }, [coin?.id, days, currency]);

  const { chartData, priceChange, percentChange } = useMemo(() => {
    if (!historicalData || historicalData.length === 0) {
      return { 
        chartData: { labels: [], datasets: [] }, 
        priceChange: 0, 
        percentChange: 0 
      };
    }

    const prices = historicalData.map(([, price]) => price);
    const firstPrice = prices[0];
    const lastPrice = prices[prices.length - 1];
    const change = lastPrice - firstPrice;
    const percentChange = ((change / firstPrice) * 100);

    const gradient = document.createElement('canvas').getContext('2d');
    const chartGradient = gradient.createLinearGradient(0, 0, 0, 400);
    
    if (change >= 0) {
      chartGradient.addColorStop(0, 'rgba(34, 197, 94, 0.3)');
      chartGradient.addColorStop(1, 'rgba(34, 197, 94, 0.01)');
    } else {
      chartGradient.addColorStop(0, 'rgba(239, 68, 68, 0.3)');
      chartGradient.addColorStop(1, 'rgba(239, 68, 68, 0.01)');
    }

    const data = {
      labels: historicalData.map(([timestamp]) => {
        const date = new Date(timestamp);
        if (days === 1) {
          return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } else if (days <= 7) {
          return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
        } else {
          return date.toLocaleDateString([], { month: 'short', day: 'numeric', year: '2-digit' });
        }
      }),
      datasets: [
        {
          data: prices,
          label: `Price (Past ${days} ${days === 1 ? 'Day' : 'Days'}) in ${currency}`,
          borderColor: change >= 0 ? '#22c55e' : '#ef4444',
          backgroundColor: chartGradient,
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: change >= 0 ? '#22c55e' : '#ef4444',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          pointRadius: days === 1 ? 0 : 3,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: change >= 0 ? '#16a34a' : '#dc2626',
          pointHoverBorderColor: '#ffffff',
          pointHoverBorderWidth: 3,
        },
      ],
    };

    return {
      chartData: data,
      priceChange: change,
      percentChange: percentChange
    };
  }, [historicalData, days, currency]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(17, 24, 39, 0.95)',
        titleColor: '#f9fafb',
        bodyColor: '#f9fafb',
        borderColor: priceChange >= 0 ? '#22c55e' : '#ef4444',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          title: (context) => {
            return `${days === 1 ? 'Time' : 'Date'}: ${context[0].label}`;
          },
          label: (context) => {
            const price = context.parsed.y;
            return `Price: ${currency === 'USD' ? '$' : '₹'}${price.toLocaleString()}`;
          }
        }
      },
    },
    scales: {
      x: {
        display: true,
        grid: {
          display: false,
        },
        ticks: {
          color: '#9ca3af',
          font: {
            family: 'Montserrat',
            size: 12,
          },
          maxTicksLimit: days === 1 ? 12 : 8,
        },
      },
      y: {
        display: true,
        grid: {
          color: 'rgba(156, 163, 175, 0.1)',
        },
        ticks: {
          color: '#9ca3af',
          font: {
            family: 'Montserrat',
            size: 12,
          },
          callback: function(value) {
            return currency === 'USD' ? `$${value.toLocaleString()}` : `₹${value.toLocaleString()}`;
          },
        },
      },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false,
    },
    elements: {
      point: {
        hoverRadius: 8,
      },
    },
  };

  const LoadingSpinner = () => (
    <div className="flex flex-col items-center justify-center h-96 space-y-4">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-gray-700 border-t-yellow-400 rounded-full animate-spin"></div>
        <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-b-yellow-500 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
      </div>
      <p className="text-gray-400 font-montserrat">Loading chart data...</p>
    </div>
  );

  const ErrorDisplay = () => (
    <div className="flex flex-col items-center justify-center h-96 space-y-4">
      <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
        <span className="text-white text-2xl">!</span>
      </div>
      <p className="text-red-400 font-montserrat text-center">{error}</p>
      <button 
        onClick={() => window.location.reload()}
        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-montserrat"
      >
        Retry
      </button>
    </div>
  );

  return (
    <div className="w-full md:w-3/4 flex flex-col items-center mt-0 md:mt-6 p-4 md:p-8">
      {/* Header Section */}
      <div className="w-full mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            {coin?.image && !coinImageError ? (
              <img 
                src={coin.image} 
                alt={coin.name} 
                className="w-10 h-10 rounded-full"
                onError={handleCoinImageError}
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-white font-bold">
                {coin?.symbol?.charAt(0).toUpperCase() || '?'}
              </div>
            )}
            <div>
              <h2 className="text-2xl font-bold text-white font-montserrat">
                {coin?.name} ({coin?.symbol?.toUpperCase()})
              </h2>
              <p className="text-gray-400 text-sm">
                {days === 1 ? 'Past 24 Hours' : `Past ${days} Days`}
              </p>
            </div>
          </div>
          
          {/* Price Change Indicator */}
          {!loading && historicalData && (
            <div className="text-right">
              <div className={`flex items-center space-x-2 ${priceChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {priceChange >= 0 ? (
                  <ArrowTrendingUpIcon className="w-5 h-5 text-green-500" />
                ) : (
                  <ArrowTrendingDownIcon className="w-5 h-5 text-red-500" />
                )}
                <span className="font-bold font-montserrat">
                  {percentChange >= 0 ? '+' : ''}{percentChange.toFixed(2)}%
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                {currency === 'USD' ? '$' : '₹'}{Math.abs(priceChange).toLocaleString()}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Chart Container */}
      <div className="w-full bg-gray-900 rounded-xl p-4 mb-6 shadow-2xl border border-gray-800">
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <ErrorDisplay />
        ) : (
          <div className="h-96 w-full">
            <Line data={chartData} options={chartOptions} />
          </div>
        )}
      </div>

      {/* Time Period Selector */}
      <div className="w-full">
        <div className="flex items-center justify-center mb-4">
          <div className="flex items-center space-x-2 text-gray-400">
            {days === 1 ? (
              <ClockIcon className="w-5 h-5" />
            ) : (
              <CalendarIcon className="w-5 h-5" />
            )}
            <span className="font-montserrat">Select Time Period</span>
          </div>
        </div>
        
        <div className="flex flex-wrap justify-center gap-2 md:gap-3">
          {chartDays.map((day) => (
            <SelectButton
              key={day.value}
              onClick={() => setDays(day.value)}
              selected={day.value === days}
              disabled={loading}
              size="medium"
              variant="primary"
            >
              {day.label}
            </SelectButton>
          ))}
        </div>
      </div>

      {/* Additional Info */}
      {!loading && historicalData && (
        <div className="w-full mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-800 rounded-lg p-4 text-center border border-gray-700">
            <p className="text-gray-400 text-sm mb-1">Highest</p>
            <p className="text-white font-bold font-montserrat">
              {currency === 'USD' ? '$' : '₹'}{Math.max(...historicalData.map(([, price]) => price)).toLocaleString()}
            </p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-4 text-center border border-gray-700">
            <p className="text-gray-400 text-sm mb-1">Lowest</p>
            <p className="text-white font-bold font-montserrat">
              {currency === 'USD' ? '$' : '₹'}{Math.min(...historicalData.map(([, price]) => price)).toLocaleString()}
            </p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-4 text-center border border-gray-700">
            <p className="text-gray-400 text-sm mb-1">Average</p>
            <p className="text-white font-bold font-montserrat">
              {currency === 'USD' ? '$' : '₹'}{(historicalData.reduce((sum, [, price]) => sum + price, 0) / historicalData.length).toLocaleString()}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoinInfo;