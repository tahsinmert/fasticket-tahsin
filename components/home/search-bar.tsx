"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { SearchIcon, MapPinIcon, SparklesIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function HomeSearchBar() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [activeField, setActiveField] = useState<"search" | "location" | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const locationInputRef = useRef<HTMLInputElement>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set("q", searchQuery);
    if (location) params.set("location", location);
    router.push(`/search?${params.toString()}`);
  };

  const placeholders = [
    "Search events, concerts, workshops...",
    "Find music festivals...",
    "Discover workshops near you...",
    "Explore conferences...",
  ];
  const [currentPlaceholder, setCurrentPlaceholder] = useState(placeholders[0]);

  useEffect(() => {
    if (!isFocused) {
      const interval = setInterval(() => {
        setCurrentPlaceholder((prev) => {
          const currentIndex = placeholders.indexOf(prev);
          const nextIndex = (currentIndex + 1) % placeholders.length;
          return placeholders[nextIndex];
        });
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isFocused]);

  return (
    <motion.form
      onSubmit={handleSearch}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="w-full max-w-3xl mx-auto relative"
    >
      {/* Glassmorphism Container */}
      <div className="relative group">
        {/* Animated Background Glow */}
        <motion.div
          className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/20 via-pink-500/20 to-orange-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          animate={{
            opacity: isFocused ? 0.3 : 0,
          }}
        />

        {/* Main Search Container */}
        <div className="relative bg-white/10 dark:bg-gray-900/10 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-white/10 shadow-2xl overflow-hidden">
          {/* Animated Border Gradient */}
          <motion.div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: isFocused
                ? "linear-gradient(135deg, rgba(168, 85, 247, 0.3), rgba(236, 72, 153, 0.3), rgba(249, 115, 22, 0.3))"
                : "transparent",
            }}
            transition={{ duration: 0.3 }}
          />

          <div className="relative flex flex-col md:flex-row items-stretch">
            {/* Search Input */}
            <div className="flex-1 relative">
              <div className="flex items-center gap-3 px-6 py-4">
                <motion.div
                  animate={{
                    scale: isFocused && activeField === "search" ? 1.1 : 1,
                    rotate: isFocused && activeField === "search" ? [0, -10, 10, -10, 0] : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <SearchIcon className="w-5 h-5 text-white/80 flex-shrink-0" />
                </motion.div>
                <div className="flex-1 relative">
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => {
                      setIsFocused(true);
                      setActiveField("search");
                    }}
                    onBlur={() => {
                      setIsFocused(false);
                      setActiveField(null);
                    }}
                    placeholder={currentPlaceholder}
                    className="w-full bg-transparent text-white placeholder:text-white/50 focus:outline-none text-lg font-medium pr-4"
                  />
                  <AnimatePresence>
                    {searchQuery && (
                      <motion.button
                        type="button"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        onClick={() => setSearchQuery("")}
                        className="absolute right-0 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              {/* Divider */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-8 bg-white/10 hidden md:block" />
            </div>

            {/* Location Input */}
            <div className="relative md:w-48 border-t md:border-t-0 md:border-l border-white/10">
              <div className="flex items-center gap-3 px-6 py-4">
                <motion.div
                  animate={{
                    scale: isFocused && activeField === "location" ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <MapPinIcon className="w-5 h-5 text-white/80 flex-shrink-0" />
                </motion.div>
                <input
                  ref={locationInputRef}
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  onFocus={() => {
                    setIsFocused(true);
                    setActiveField("location");
                  }}
                  onBlur={() => {
                    setIsFocused(false);
                    setActiveField(null);
                  }}
                  placeholder="Anywhere"
                  className="flex-1 bg-transparent text-white placeholder:text-white/50 focus:outline-none text-lg font-medium"
                />
                <AnimatePresence>
                  {location && (
                    <motion.button
                      type="button"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      onClick={() => setLocation("")}
                      className="text-white/50 hover:text-white transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Search Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-r-2xl md:rounded-l-none rounded-b-2xl md:rounded-b-2xl overflow-hidden group shadow-lg hover:shadow-purple-500/50 transition-shadow"
            >
              {/* Button Hover Glow */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10 flex items-center gap-2 text-white">
                <SparklesIcon className="w-5 h-5" />
                Search
              </span>
            </motion.button>
          </div>

          {/* Bottom Accent Line */}
          <motion.div
            className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500"
            initial={{ width: "0%" }}
            animate={{ width: isFocused ? "100%" : "0%" }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Quick Suggestions */}
      <AnimatePresence>
        {isFocused && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 left-0 right-0 bg-white/10 dark:bg-gray-900/10 backdrop-blur-xl rounded-xl border border-white/20 p-2 z-50"
          >
            <div className="flex flex-wrap gap-2">
              {["Music", "Workshop", "Conference", "Festival"].map((tag) => (
                <motion.button
                  key={tag}
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSearchQuery(tag);
                    searchInputRef.current?.focus();
                  }}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white/80 hover:text-white rounded-lg text-sm font-medium transition-colors border border-white/10"
                >
                  {tag}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.form>
  );
}


