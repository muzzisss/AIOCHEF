"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { countries } from "@/data/countries";

const continents = ["All", "Asia", "Europe", "Africa", "North America", "South America", "Oceania"];

export default function AtlasPage() {
  const [selectedContinent, setSelectedContinent] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCountries = useMemo(() => {
    return countries.filter((country) => {
      const matchesContinent = selectedContinent === "All" || country.continent === selectedContinent;
      const matchesSearch = country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        country.famousDishes.some(d => d.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesContinent && matchesSearch;
    });
  }, [selectedContinent, searchQuery]);

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16">
        {/* Hero */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl font-display font-bold mb-4">Global Cuisine Atlas</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              Explore the culinary traditions of {countries.length} countries across every continent.
              Click any country to discover its unique dishes, techniques, and food culture.
            </p>
            <input
              type="text"
              placeholder="Search countries or dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full max-w-lg px-6 py-3 rounded-xl text-gray-900 bg-white shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
        </div>

        {/* Continent Filters */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {continents.map((cont) => (
              <button
                key={cont}
                onClick={() => setSelectedContinent(cont)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  selectedContinent === cont
                    ? "bg-primary-600 text-white shadow-md"
                    : "bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-700 border border-gray-200"
                }`}
              >
                {cont} {cont !== "All" && `(${countries.filter(c => c.continent === cont).length})`}
              </button>
            ))}
          </div>

          {/* Results */}
          <p className="text-gray-500 text-sm mb-6">{filteredCountries.length} countries found</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCountries.map((country) => (
              <Link
                key={country.id}
                href={`/atlas/${country.id}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100"
              >
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl">{country.flag}</span>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                        {country.name}
                      </h3>
                      <p className="text-sm text-gray-500">{country.region} • {country.continent}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{country.cuisineDescription}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {country.famousDishes.slice(0, 5).map((dish) => (
                      <span key={dish} className="text-xs px-2 py-0.5 bg-orange-50 text-orange-700 rounded-full">
                        {dish}
                      </span>
                    ))}
                    {country.famousDishes.length > 5 && (
                      <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">
                        +{country.famousDishes.length - 5} more
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{country.dishCount} dishes documented</span>
                    <span className="text-primary-600 font-semibold group-hover:translate-x-1 transition-transform">
                      Explore →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
