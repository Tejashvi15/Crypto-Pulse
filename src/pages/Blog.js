import React from "react";

const Blog = () => {
  const blogPosts = [
    {
      title: "The Rise of DeFi: What You Need to Know",
      date: "August 20, 2024",
      excerpt: "Decentralized Finance (DeFi) is revolutionizing the financial world. Learn about the key concepts, popular platforms, and potential risks associated with this rapidly growing sector.",
    },
    {
      title: "Understanding Bitcoin Halving and Its Impact on Price",
      date: "August 15, 2024",
      excerpt: "Bitcoin's halving event is a critical moment in its lifecycle. We break down what it is, why it happens, and how it could affect the cryptocurrency's price in the long run.",
    },
    {
      title: "NFTs Are More Than Just JPEGs: Exploring Utility and the Metaverse",
      date: "August 10, 2024",
      excerpt: "Beyond digital art, Non-Fungible Tokens (NFTs) are finding real-world applications. Discover how NFTs are being used in gaming, ticketing, and within the metaverse.",
    },
  ];

  return (
    <div className="flex justify-center py-12 px-4 bg-[#14161a] text-gray-200">
      <div className="max-w-5xl w-full bg-[#1f2127] p-8 rounded-2xl shadow-lg">
        <h1 className="text-4xl font-bold text-center text-yellow-400 mb-4">CryptoTracker Blog</h1>
        <div className="h-1 bg-yellow-400 w-32 mx-auto mb-8 rounded"></div>

        <div className="space-y-8">
          {blogPosts.map((post, index) => (
            <div key={index} className="pb-6 border-b border-gray-700 last:border-none">
              <h2 className="text-2xl font-semibold text-yellow-400 mb-2">{post.title}</h2>
              <p className="text-sm text-gray-400 mb-3">Published on {post.date}</p>
              <p className="text-gray-200">{post.excerpt}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
