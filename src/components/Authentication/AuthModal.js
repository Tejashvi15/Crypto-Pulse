import React, { useState } from "react";
import { Dialog } from "./ui/dialog"; 
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import Login from "./Login";
import Signup from "./Signup";
import GoogleButton from "react-google-button";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../firebase";
import { CryptoState } from "../../context/CryptoContext";

export default function AuthModal() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("login");
  const { setAlert } = CryptoState();

  const googleProvider = new GoogleAuthProvider();
  const signInWithGoogle = async () => {
    try {
      const res = await signInWithPopup(auth, googleProvider);
      setAlert({
        open: true,
        message: `Sign In Successful. Welcome ${res.user.email}`,
        type: "success",
      });
      setOpen(false);
    } catch (error) {
      setAlert({
        open: true,
        message: error.message,
        type: "error",
      });
    }
  };

  return (
    <div>
      <button
        onClick={() => setOpen(true)}
        className="px-5 py-2 rounded-xl font-semibold bg-yellow-400 text-black hover:bg-yellow-500 transition"
      >
        Login
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <div className="w-full max-w-md p-6 bg-zinc-900 rounded-2xl text-white shadow-xl">
          <Tabs value={value} onValueChange={setValue} className="w-full text-white">
            <TabsList className="w-full grid grid-cols-2 rounded-xl bg-zinc-800 border border-white/20 overflow-hidden shadow-lg">
              <TabsTrigger
                value="login"
                className={`
                  relative py-3 font-semibold text-lg text-center transition-all duration-500
                  ${value === "login"
                    ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg scale-105"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                  }
                `}
              >
                Login
              </TabsTrigger>

              <TabsTrigger
                value="signup"
                className={`
                  relative py-3 font-semibold text-lg text-center transition-all duration-500
                  ${value === "signup"
                    ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg scale-105"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                  }
                `}
              >
                Sign Up
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="mt-4">
              <Login handleClose={() => setOpen(false)} />
            </TabsContent>
            <TabsContent value="signup" className="mt-4">
              <Signup handleClose={() => setOpen(false)} />
            </TabsContent>
          </Tabs>

          <div className="flex flex-col items-center gap-3 mt-6">
            <span className="text-gray-400">OR</span>
            <GoogleButton
              style={{ width: "100%", outline: "none", cursor: "pointer" }}
              onClick={signInWithGoogle}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
}
