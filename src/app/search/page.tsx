"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { recipes } from "@/data/recipes";
import { countries } from "@/data/countries";
import { techniques } from "@/data/techniques";
import { ingredients } from "@/data/ingredients";

type ResultType = "recipe" | "country" | "technique" | "ingredient";

interface SearchResult {
  type: ResultType;
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  href: string;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [filterType, setFilterType] = useState<ResultType | "all">("all");

  const results = useMemo((): SearchResult[] => {
    if (query.length < 2) return [];
    const q = query.toLowerCase();
    const all: SearchResult[] = [];

    // Search recipes
    recipes.forEach((r) => {
      if (
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.country.toLowerCase().includes(q) ||
        r.ingredients.some((i) => i.name.toLowerCase().includes(q)) ||
        r.techniques.some((t) => t.toLowerCase().includes(q))
      ) {
        all.push({
          type: "recipe",
          id: r.id,
          title: r.title,
          subtitle: `${r.country} • ${r.courseType} • ${r.difficulty}`,
          emoji: r.imageEmoji,
          href: `/recipes/${r.id}`,
        });
      }
    });

    // Search countries
    countries.forEach((c) => {
      if (
        c.name.toLowerCase().includes(q) ||
        c.cuisineDescription.toLowerCase().includes(q) ||
        c.famousDishes.some((d) => d.toLowerCase().includes(q))
      ) {
        all.push({
          type: "country",
          id: c.id,
          title: c.name,
          subtitle: `${c.continent} • ${c.dishCount} dishes • ${c.famousDishes.slice(0, 3).join(", ")}`,
          emoji: c.flag,
          href: `/atlas/${c.id}`,
        });
      }
    });

    // Search techniques
    techniques.forEach((t) => {
      if (
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      ) {
        all.push({
          type: "technique",
          id: t.id,
          title: t.name,
          subtitle: `${t.category} • ${t.difficulty}`,
          emoji: t.category === "knife_skills" ? "🔪" : t.category === "heat_methods" ? "🔥" : t.category === "baking_pastry" ? "🍞" : "👨‍🍳",
          href: `/techniques`,
        });
      }
    });

    // Search ingredients
    ingredients.forEach((i) => {
      if (
        i.name.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
      ) {
        all.push({
          type: "ingredient",
          id: i.id,
          title: i.name,
          subtitle: `${i.category} • ${i.flavorProfile.join(", ")}`,
          emoji: "🧅",
          href: `/ingredients`,
        });
      }
    });

    return all;
  }, [query]);

  const filtered = filterType === "all" ? results : results.filter((r) => r.type === filterType);

  const typeColors: Record<ResultType, string> = {
    recipe: "bg-orange-50 text-orange-700",
    country: "bg-blue-50 text-blue-700",
    technique: "bg-red-50 text-red-700",
    ingredient: "bg-green-50 text-green-700",
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16">
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 text-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl font-display font-bold mb-4">Search Everything</h1>
            <p className="text-xl text-gray-300 mb-8">
              Search across {recipes.length} recipes, {countries.length} countries, {techniques.length} techniques, and {ingredients.length} ingredients.
            </p>
            <input
              type="text"
              placeholder="Search recipes, countries, techniques, ingredients..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full max-w-2xl px-6 py-4 rounded-xl text-gray-900 bg-white shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-lg"
              autoFocus
            />
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {results.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {(["all", "recipe", "country", "technique", "ingredient"] as const).map((type) => {
                const count = type === "all" ? results.length : results.filter((r) => r.type === type).length;
                return (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all capitalize ${
                      filterType === type
                        ? "bg-gray-900 text-white shadow-md"
                        : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                    }`}
                  >
                    {type === "all" ? "All" : `${type}s`} ({count})
                  </button>
                );
              })}
            </div>
          )}

          <div className="space-y-2">
            {filtered.map((result) => (
              <Link
                key={`${result.type}-${result.id}`}
                href={result.href}
                className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                <span className="text-3xl w-12 text-center">{result.emoji}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900">{result.title}</h3>
                  <p className="text-sm text-gray-500 truncate">{result.subtitle}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${typeColors[result.type]}`}>
                  {result.type}
                </span>
              </Link>
            ))}
          </div>

          {query.length >= 2 && filtered.length === 0 && (
            <div className="text-center py-20">
              <span className="text-6xl block mb-4">🔍</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-500">Try a different search term or browse our categories.</p>
            </div>
          )}

          {query.length < 2 && (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-8">Start typing to search across our entire database.</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Link href="/atlas" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all text-center">
                  <span className="text-3xl block mb-2">🌍</span>
                  <span className="font-semibold text-gray-900 text-sm">Cuisine Atlas</span>
                  <p className="text-xs text-gray-500 mt-1">{countries.length} countries</p>
                </Link>
                <Link href="/recipes" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all text-center">
                  <span className="text-3xl block mb-2">📖</span>
                  <span className="font-semibold text-gray-900 text-sm">Recipes</span>
                  <p className="text-xs text-gray-500 mt-1">{recipes.length} recipes</p>
                </Link>
                <Link href="/techniques" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all text-center">
                  <span className="text-3xl block mb-2">🔥</span>
                  <span className="font-semibold text-gray-900 text-sm">Techniques</span>
                  <p className="text-xs text-gray-500 mt-1">{techniques.length} techniques</p>
                </Link>
                <Link href="/ingredients" className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all text-center">
                  <span className="text-3xl block mb-2">🧅</span>
                  <span className="font-semibold text-gray-900 text-sm">Ingredients</span>
                  <p className="text-xs text-gray-500 mt-1">{ingredients.length} ingredients</p>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}
