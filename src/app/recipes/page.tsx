"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { recipes } from "@/data/recipes";
import { countries } from "@/data/countries";

const allCountries = [...new Set(recipes.map(r => r.country))].sort();
const allCourseTypes = [...new Set(recipes.map(r => r.courseType))].sort();
const allDifficulties = ["beginner", "intermediate", "advanced", "professional"];
const allMethods = [...new Set(recipes.flatMap(r => r.cookingMethod))].sort();
const allDietTags = [...new Set(recipes.flatMap(r => r.dietTags))].sort();

export default function RecipesPage() {
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("All");
  const [courseType, setCourseType] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [method, setMethod] = useState("All");
  const [dietTag, setDietTag] = useState("All");
  const [sortBy, setSortBy] = useState("name");

  const filtered = useMemo(() => {
    let result = recipes.filter((r) => {
      const matchSearch = search === "" ||
        r.title.toLowerCase().includes(search.toLowerCase()) ||
        r.description.toLowerCase().includes(search.toLowerCase()) ||
        r.ingredients.some(i => i.name.toLowerCase().includes(search.toLowerCase()));
      const matchCountry = country === "All" || r.country === country;
      const matchCourse = courseType === "All" || r.courseType === courseType;
      const matchDiff = difficulty === "All" || r.difficulty === difficulty;
      const matchMethod = method === "All" || r.cookingMethod.includes(method as never);
      const matchDiet = dietTag === "All" || r.dietTags.includes(dietTag as never);
      return matchSearch && matchCountry && matchCourse && matchDiff && matchMethod && matchDiet;
    });

    if (sortBy === "name") result.sort((a, b) => a.title.localeCompare(b.title));
    else if (sortBy === "time") result.sort((a, b) => (a.prepTime + a.cookTime) - (b.prepTime + b.cookTime));
    else if (sortBy === "calories") result.sort((a, b) => a.nutrition.calories - b.nutrition.calories);
    else if (sortBy === "difficulty") {
      const order = { beginner: 0, intermediate: 1, advanced: 2, professional: 3 };
      result.sort((a, b) => order[a.difficulty] - order[b.difficulty]);
    }

    return result;
  }, [search, country, courseType, difficulty, method, dietTag, sortBy]);

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16">
        <div className="bg-gradient-to-br from-orange-600 to-red-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl font-display font-bold mb-4">Recipe Database</h1>
            <p className="text-xl text-orange-100 max-w-2xl mx-auto mb-8">
              {recipes.length} recipes from {countries.length} countries. Search, filter, and discover your next meal.
            </p>
            <input
              type="text"
              placeholder="Search recipes, ingredients, or descriptions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full max-w-lg px-6 py-3 rounded-xl text-gray-900 bg-white shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Filters */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-3">
              <select value={country} onChange={e => setCountry(e.target.value)} className="px-3 py-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                <option value="All">All Countries</option>
                {allCountries.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={courseType} onChange={e => setCourseType(e.target.value)} className="px-3 py-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                <option value="All">All Courses</option>
                {allCourseTypes.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={difficulty} onChange={e => setDifficulty(e.target.value)} className="px-3 py-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                <option value="All">All Levels</option>
                {allDifficulties.map(d => <option key={d} value={d} className="capitalize">{d}</option>)}
              </select>
              <select value={method} onChange={e => setMethod(e.target.value)} className="px-3 py-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                <option value="All">All Methods</option>
                {allMethods.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
              <select value={dietTag} onChange={e => setDietTag(e.target.value)} className="px-3 py-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                <option value="All">All Diets</option>
                {allDietTags.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="px-3 py-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                <option value="name">Sort: Name</option>
                <option value="time">Sort: Time</option>
                <option value="calories">Sort: Calories</option>
                <option value="difficulty">Sort: Difficulty</option>
              </select>
              <button
                onClick={() => { setSearch(""); setCountry("All"); setCourseType("All"); setDifficulty("All"); setMethod("All"); setDietTag("All"); }}
                className="px-3 py-2 rounded-lg bg-gray-100 text-gray-600 text-sm hover:bg-gray-200 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </div>

          <p className="text-gray-500 text-sm mb-6">{filtered.length} recipes found</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((recipe) => (
              <Link
                key={recipe.id}
                href={`/recipes/${recipe.id}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100"
              >
                <div className="h-44 bg-gradient-to-br from-orange-100 to-amber-50 flex items-center justify-center">
                  <span className="text-7xl group-hover:scale-110 transition-transform">{recipe.imageEmoji}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-2 flex-wrap">
                    <span className="px-2 py-0.5 bg-primary-50 text-primary-700 rounded-full font-medium">{recipe.country}</span>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full capitalize">{recipe.difficulty}</span>
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full capitalize">{recipe.courseType}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">{recipe.title}</h3>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-3">{recipe.description}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span>⏱ {recipe.prepTime + recipe.cookTime}m</span>
                    <span>🔥 {recipe.nutrition.calories} cal</span>
                    <span>👥 {recipe.servings}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <span className="text-6xl block mb-4">🔍</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No recipes found</h3>
              <p className="text-gray-500">Try adjusting your filters or search terms.</p>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}
