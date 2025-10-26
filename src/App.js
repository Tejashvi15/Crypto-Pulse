import { Route, Routes } from "react-router-dom";
import React, { lazy } from "react";
import Header from "./components/Header";
import Alert from "./components/Alert";

// Lazy-loaded pages
const Homepage = lazy(() => import("./pages/Homepage"));
const CoinPage = lazy(() => import("./pages/CoinPage"));
const About = lazy(() => import("./pages/About"));
const Blog = lazy(() => import("./pages/Blog"));
const Contact = lazy(() => import("./pages/Contact"));

function App() {
  return (
    <div className="bg-[#14161a] text-white min-h-screen flex flex-col">
      {/* Header */}
      <Header />

      {/* Main content with suspense fallback */}
      <React.Suspense
        fallback={
          <div className="flex justify-center items-center min-h-[70vh] text-xl">
            Loading...
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/coins/:id" element={<CoinPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </React.Suspense>

      {/* Alert at bottom */}
      <Alert />
    </div>
  );
}

export default App;
