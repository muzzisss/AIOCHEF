"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ingredients } from "@/data/ingredients";

const categories = ["All", ...new Set(ingredients.map(i => i.category))];

export default function IngredientsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [expandedIngredient, setExpandedIngredient] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return ingredients.filter((ing) => {
      const matchCat = selectedCategory === "All" || ing.category === selectedCategory;
      const matchSearch = search === "" || ing.name.toLowerCase().includes(search.toLowerCase()) ||
        ing.description.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [selectedCategory, search]);

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16">
        <div className="bg-gradient-to-br from-green-600 to-emerald-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl font-display font-bold mb-4">Ingredient Encyclopedia</h1>
            <p className="text-xl text-green-100 max-w-2xl mx-auto mb-8">
              Deep knowledge on {ingredients.length} essential ingredients — flavor profiles, culinary uses, substitutes, pairings, and science.
            </p>
            <input
              type="text"
              placeholder="Search ingredients..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full max-w-lg px-6 py-3 rounded-xl text-gray-900 bg-white shadow-lg focus:outline-none focus:ring-2 focus:ring-green-300"
            />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all capitalize ${
                  selectedCategory === cat
                    ? "bg-green-600 text-white shadow-md"
                    : "bg-white text-gray-700 hover:bg-green-50 hover:text-green-700 border border-gray-200"
                }`}
              >
                {cat === "All" ? "All Categories" : cat}
              </button>
            ))}
          </div>

          <p className="text-gray-500 text-sm mb-6">{filtered.length} ingredients found</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((ingredient) => (
              <div key={ingredient.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <button
                  onClick={() => setExpandedIngredient(expandedIngredient === ingredient.id ? null : ingredient.id)}
                  className="w-full p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{ingredient.name}</h3>
                      <p className="text-sm text-gray-500 italic">{ingredient.scientificName}</p>
                      <span className="text-xs px-2 py-0.5 bg-green-50 text-green-700 rounded-full capitalize mt-1 inline-block">{ingredient.category}</span>
                    </div>
                    <span className="text-gray-400 text-xl">{expandedIngredient === ingredient.id ? "−" : "+"}</span>
                  </div>
                </button>

                {expandedIngredient === ingredient.id && (
                  <div className="px-6 pb-6 border-t border-gray-100 pt-4 space-y-4">
                    <p className="text-gray-700 leading-relaxed">{ingredient.description}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-orange-50 rounded-xl p-4">
                        <h4 className="font-semibold text-gray-900 mb-2">Flavor Profile</h4>
                        <div className="flex flex-wrap gap-1">
                          {ingredient.flavorProfile.map((f) => (
                            <span key={f} className="text-xs px-2 py-1 bg-white text-orange-700 rounded-full">{f}</span>
                          ))}
                        </div>
                      </div>
                      <div className="bg-blue-50 rounded-xl p-4">
                        <h4 className="font-semibold text-gray-900 mb-2">Texture</h4>
                        <p className="text-sm text-gray-700">{ingredient.texture}</p>
                      </div>
                    </div>

                    <div className="bg-green-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Nutrition (per 100g)</h4>
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                        <div className="text-center">
                          <div className="text-sm font-bold text-gray-900">{ingredient.nutrition.calories}</div>
                          <div className="text-xs text-gray-500">Calories</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-bold text-gray-900">{ingredient.nutrition.protein}g</div>
                          <div className="text-xs text-gray-500">Protein</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-bold text-gray-900">{ingredient.nutrition.carbs}g</div>
                          <div className="text-xs text-gray-500">Carbs</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-bold text-gray-900">{ingredient.nutrition.fat}g</div>
                          <div className="text-xs text-gray-500">Fat</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-bold text-gray-900">{ingredient.nutrition.fiber}g</div>
                          <div className="text-xs text-gray-500">Fiber</div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Culinary Uses</h4>
                      <div className="flex flex-wrap gap-1">
                        {ingredient.culinaryUses.map((use) => (
                          <span key={use} className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full">{use}</span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Cultural Significance</h4>
                      <p className="text-sm text-gray-700">{ingredient.culturalUses}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Storage</h4>
                        <p className="text-sm text-gray-700">{ingredient.storage}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Seasonality</h4>
                        <p className="text-sm text-gray-700">{ingredient.seasonality}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Substitutes</h4>
                        <div className="flex flex-wrap gap-1">
                          {ingredient.substitutes.map((sub) => (
                            <span key={sub} className="text-xs px-2 py-1 bg-yellow-50 text-yellow-700 rounded-full">{sub}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Pairs Well With</h4>
                        <div className="flex flex-wrap gap-1">
                          {ingredient.pairings.map((pair) => (
                            <span key={pair} className="text-xs px-2 py-1 bg-purple-50 text-purple-700 rounded-full">{pair}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Used In Regions</h4>
                      <div className="flex flex-wrap gap-1">
                        {ingredient.regions.map((region) => (
                          <span key={region} className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full">{region}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
