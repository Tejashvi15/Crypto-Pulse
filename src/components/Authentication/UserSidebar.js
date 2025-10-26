import React, { useState, useEffect, useRef } from "react";
import { CryptoState } from "../../context/CryptoContext";
import { auth, db } from "../../firebase";
import { signOut } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { numberWithCommas } from "../../pages/CoinPage";
import { AiFillDelete } from "react-icons/ai";

export default function UserSidebar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { user, setAlert, watchlist, coins, symbol } = CryptoState();
  const drawerRef = useRef();

  // Get first initial
  const getInitial = () => {
    if (user?.displayName) return user.displayName[0].toUpperCase();
    if (user?.email) return user.email[0].toUpperCase();
    return "?";
  };

  // Handle image load error
  const handleImageError = () => {
    console.log("Profile image failed to load:", user?.photoURL);
    setImageError(true);
  };

  // Reset image error when user changes
  useEffect(() => {
    setImageError(false);
  }, [user?.photoURL]);

  // Remove from Watchlist
  const removeFromWatchlist = async (coin) => {
    const coinRef = doc(db, "watchlist", user.uid);
    try {
      await setDoc(
        coinRef,
        { coins: watchlist.filter((watch) => watch !== coin?.id) },
        { merge: true }
      );
      setAlert({
        open: true,
        message: `${coin.name} removed from Watchlist!`,
        type: "success",
      });
    } catch (error) {
      setAlert({
        open: true,
        message: error.message,
        type: "error",
      });
    }
  };

  const logOut = () => {
    signOut(auth);
    setAlert({
      open: true,
      type: "success",
      message: "Logout successful!",
    });
    setDrawerOpen(false);
  };

  // Close drawer if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        setDrawerOpen(false);
      }
    };

    if (drawerOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [drawerOpen]);

  // Debug logging
  useEffect(() => {
    console.log("User object:", user);
    console.log("User photoURL:", user?.photoURL);
  }, [user]);

  return (
    <div>
      {/* Avatar trigger */}
      {user?.photoURL && !imageError ? (
        <img
          src={user.photoURL}
          alt={user.displayName || user.email}
          className="h-10 w-10 rounded-full ml-2 cursor-pointer border-2 border-yellow-400 object-cover"
          onClick={() => setDrawerOpen(true)}
          onError={handleImageError}
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      ) : (
        <div
          className="h-10 w-10 rounded-full ml-2 cursor-pointer border-2 border-yellow-400 flex items-center justify-center bg-yellow-400 text-black font-bold text-lg"
          onClick={() => setDrawerOpen(true)}
        >
          {getInitial()}
        </div>
      )}

      {/* Drawer */}
      {drawerOpen && (
        <div
          ref={drawerRef}
          className="fixed top-0 right-0 w-80 h-screen bg-zinc-900 text-white shadow-xl flex flex-col p-5 z-50"
        >
          {/* Profile */}
          <div className="flex flex-col items-center gap-3 flex-1">
            {user?.photoURL && !imageError ? (
              <img
                src={user.photoURL}
                alt={user.displayName || user.email}
                className="w-40 h-40 rounded-full border-4 border-yellow-400 object-cover"
                onError={handleImageError}
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-40 h-40 rounded-full border-4 border-yellow-400 flex items-center justify-center bg-yellow-400 text-black font-bold text-6xl">
                {getInitial()}
              </div>
            )}
            <h2 className="text-xl font-bold text-center break-words">
              {user?.displayName || user?.email}
            </h2>

            {/* Watchlist */}
            <div className="w-full bg-zinc-800 rounded-lg p-3 flex-1 overflow-y-auto">
              <h3 className="text-sm text-gray-400 mb-3 text-center">
                Watchlist
              </h3>
              {coins.map((coin) =>
                watchlist.includes(coin.id) ? (
                  <div
                    key={coin.id}
                    className="flex justify-between items-center bg-yellow-400 text-black p-2 rounded-lg mb-2 shadow"
                  >
                    <span>{coin.name}</span>
                    <span className="flex gap-2 items-center">
                      {symbol}
                      {numberWithCommas(coin.current_price.toFixed(2))}
                      <AiFillDelete
                        className="cursor-pointer text-red-600 hover:text-red-800"
                        onClick={() => removeFromWatchlist(coin)}
                      />
                    </span>
                  </div>
                ) : null
              )}
            </div>
          </div>

          {/* Logout */}
          <button
            className="w-full py-2 mt-4 rounded-lg bg-yellow-400 text-black font-bold hover:bg-yellow-500 transition"
            onClick={logOut}
          >
            Log Out
          </button>
        </div>
      )}
    </div>
  );
}