import React, { useState } from "react";
import { CryptoState } from "../../context/CryptoContext";
import { auth } from "../../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

const Signup = ({ handleClose }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const { setAlert } = CryptoState();

  const handleSubmit = async () => {
    if (!email || !password || !confirmPassword) {
      setAlert({ open: true, message: "Please fill all the fields", type: "error" });
      return;
    }
    if (password !== confirmPassword) {
      setAlert({ open: true, message: "Passwords do not match", type: "error" });
      return;
    }
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      setAlert({ open: true, message: `Sign Up Successful. Welcome ${result.user.email}`, type: "success" });
      handleClose();
    } catch (error) {
      let message = error.message;
      if (error.code === "auth/email-already-in-use") {
        message = "This email is already registered. Please log in or use a different email.";
      } else if (error.code === "auth/weak-password") {
        message = "Password is too weak. Minimum 6 characters required.";
      }
      setAlert({ open: true, message, type: "error" });
    }
  };

  return (
    <div className="flex flex-col gap-4 bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/20">
      <h2 className="text-2xl font-bold text-white text-center mb-4">Sign Up</h2>
      
      <input
        type="email"
        placeholder="Enter Email"
        className="p-3 rounded-xl bg-zinc-800 border border-gray-600 focus:ring-2 focus:ring-yellow-400 placeholder-gray-400 text-white transition-all duration-300 hover:bg-zinc-700"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Enter Password"
        className="p-3 rounded-xl bg-zinc-800 border border-gray-600 focus:ring-2 focus:ring-yellow-400 placeholder-gray-400 text-white transition-all duration-300 hover:bg-zinc-700"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <input
        type="password"
        placeholder="Confirm Password"
        className="p-3 rounded-xl bg-zinc-800 border border-gray-600 focus:ring-2 focus:ring-yellow-400 placeholder-gray-400 text-white transition-all duration-300 hover:bg-zinc-700"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold py-3 rounded-xl hover:scale-105 transition-transform duration-300 shadow-lg"
      >
        SIGN UP
      </button>

      <p className="text-gray-400 text-sm text-center mt-2">
        Already have an account? <span className="text-yellow-400 font-semibold cursor-pointer" onClick={handleClose}>Login</span>
      </p>
    </div>
  );
};

export default Signup;
