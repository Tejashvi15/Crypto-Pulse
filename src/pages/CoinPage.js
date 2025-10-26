import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import parse from "html-react-parser";
import { CryptoState } from "../context/CryptoContext";
import { SingleCoin } from "../config/Api";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import CoinInfo from "../components/CoinInfo";

export function numberWithCommas(x) {
  return x?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const CoinPage = () => {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const { currency, symbol, user, watchlist, setAlert } = CryptoState();

  useEffect(() => {
    const fetchCoin = async () => {
      try {
        const { data } = await axios.get(SingleCoin(id));
        setCoin(data);
      } catch (error) {
        console.error("Error fetching coin data:", error);
      }
    };
    fetchCoin();
  }, [id, currency]);

  const inWatchlist = watchlist.includes(coin?.id);

  const addToWatchlist = async () => {
    const coinRef = doc(db, "watchlist", user.uid);
    try {
      await setDoc(coinRef, {
        coins: watchlist ? [...watchlist, coin.id] : [coin?.id],
      });
      setAlert({
        open: true,
        message: `${coin.name} added to Watchlist!`,
        type: "success",
      });
    } catch (error) {
      setAlert({ open: true, message: error.message, type: "error" });
    }
  };

  const removeFromWatchlist = async () => {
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
      setAlert({ open: true, message: error.message, type: "error" });
    }
  };

  if (!coin) return <div className="w-full h-2 bg-yellow-400 animate-pulse"></div>;

  return (
    <div className="flex flex-col md:flex-row p-6 gap-8 text-gray-200">
      {/* Sidebar */}
      <div className="md:w-1/3 flex flex-col items-center border-b md:border-r md:border-b-0 border-gray-600 pb-6 md:pb-0">
        <img src={coin?.image?.large} alt={coin?.name} className="w-48 mb-6" />
        <h1 className="text-3xl font-bold mb-4">{coin?.name}</h1>
        <p className="text-justify px-4 mb-6">
          {parse((coin?.description?.en?.split(". ")[0] || "") + ".")}
        </p>

        <div className="w-full space-y-3 px-4">
          <p className="text-lg"><span className="font-bold">Rank:</span> {coin?.market_cap_rank}</p>
          <p className="text-lg"><span className="font-bold">Current Price:</span> {symbol}{" "}
            {numberWithCommas(coin?.market_data?.current_price?.[currency.toLowerCase()])}
          </p>
          <p className="text-lg"><span className="font-bold">Market Cap:</span> {symbol}{" "}
            {numberWithCommas(coin?.market_data?.market_cap?.[currency.toLowerCase()]?.toString().slice(0, -6))}M
          </p>
          {user && (
            <button
              onClick={inWatchlist ? removeFromWatchlist : addToWatchlist}
              className={`w-full py-2 rounded font-semibold transition ${
                inWatchlist ? "bg-red-600 hover:bg-red-700" : "bg-yellow-400 text-black hover:bg-yellow-500"
              }`}
            >
              {inWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
            </button>
          )}
        </div>
      </div>

      {/* Coin Info */}
      <div className="flex-1">
        <CoinInfo coin={coin} />
      </div>
    </div>
  );
};

export default CoinPage;
