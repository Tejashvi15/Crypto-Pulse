// CryptoContext.js
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import axios from "axios";
import { CoinList } from "../config/Api";
import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "../firebase";

const Crypto = createContext();

// Global Alert Component
export const AlertComponent = () => {
  const { alert, setAlert } = CryptoState();

  useEffect(() => {
    if (alert.open) {
      const timer = setTimeout(() => setAlert({ ...alert, open: false }), 3000);
      return () => clearTimeout(timer);
    }
  }, [alert, setAlert]);

  if (!alert.open) return null;

  const getAlertStyles = () => {
    switch (alert.type) {
      case "success": return "bg-green-500/90 border-green-400 text-white";
      case "error": return "bg-red-500/90 border-red-400 text-white";
      case "warning": return "bg-yellow-500/90 border-yellow-400 text-gray-900";
      case "info": return "bg-blue-500/90 border-blue-400 text-white";
      default: return "bg-gray-500/90 border-gray-400 text-white";
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
      <div className={`flex items-center space-x-3 p-4 rounded-2xl border backdrop-blur-sm shadow-2xl min-w-[300px] max-w-[400px] ${getAlertStyles()}`}>
        <div className="flex-1 font-medium">{alert.message}</div>
        <button
          onClick={() => setAlert({ ...alert, open: false })}
          className="flex-shrink-0 ml-2 hover:bg-black/20 rounded-full p-1 transition-colors duration-200"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
};

// Loading Spinner
export const LoadingSpinner = ({ size = "md", color = "purple" }) => {
  const sizeClasses = { sm: "w-4 h-4", md: "w-8 h-8", lg: "w-12 h-12", xl: "w-16 h-16" };
  const colorClasses = { purple: "border-purple-500", blue: "border-blue-500", green: "border-green-500", red: "border-red-500" };

  return (
    <div className="flex items-center justify-center">
      <div className="relative">
        <div className={`${sizeClasses[size]} border-2 border-gray-300 border-t-transparent rounded-full animate-spin`}></div>
        <div className={`absolute inset-0 ${sizeClasses[size]} border-2 border-transparent ${colorClasses[color]} border-t-current rounded-full animate-spin`} style={{ animationDirection: "reverse", animationDuration: "0.8s" }}></div>
      </div>
    </div>
  );
};

// Main Context Provider
const CryptoContext = ({ children }) => {
  const [currency, setCurrency] = useState("INR");
  const [symbol, setSymbol] = useState("₹");
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [alert, setAlert] = useState({ open: false, message: "", type: "success" });
  const [watchlist, setWatchlist] = useState([]);

  // Alert helper functions
  const showAlert = useCallback((message, type = "success") => setAlert({ open: true, message, type }), []);
  const showSuccess = useCallback((msg) => showAlert(msg, "success"), [showAlert]);
  const showError = useCallback((msg) => showAlert(msg, "error"), [showAlert]);
  const showWarning = useCallback((msg) => showAlert(msg, "warning"), [showAlert]);
  const showInfo = useCallback((msg) => showAlert(msg, "info"), [showAlert]);

  // Fetch coins
  const fetchCoins = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(CoinList(currency));
      setCoins(data);
    } catch (error) {
      console.error(error);
      showError("Failed to fetch coins.");
    } finally {
      setLoading(false);
    }
  }, [currency, showError]);

  // User authentication
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser || null);
      if (currentUser) showSuccess(`Welcome back, ${currentUser.displayName || "User"}!`);
      else showInfo("You have been signed out.");
    });
    return () => unsubscribe();
  }, [showSuccess, showInfo]);

  // Watchlist subscription
  useEffect(() => {
    if (!user) return setWatchlist([]);
    const coinRef = doc(db, "watchlist", user.uid);
    const unsubscribe = onSnapshot(
      coinRef,
      (docSnap) => {
        setWatchlist(docSnap.exists() ? docSnap.data().coins || [] : []);
      },
      (error) => showError("Failed to sync watchlist.")
    );
    return () => unsubscribe();
  }, [user, showError]);

  // Update currency symbol
  useEffect(() => {
    setSymbol(currency === "INR" ? "₹" : "$");
  }, [currency]);

  return (
    <Crypto.Provider value={{
      currency, symbol, setCurrency,
      coins, loading, fetchCoins,
      alert, setAlert, showAlert, showSuccess, showError, showWarning, showInfo,
      user, watchlist
    }}>
      {children}
      <AlertComponent />
    </Crypto.Provider>
  );
};

export default CryptoContext;

// Hook to consume context
export const CryptoState = () => {
  const context = useContext(Crypto);
  if (!context) throw new Error("CryptoState must be used within a CryptoContext provider");
  return context;
};
