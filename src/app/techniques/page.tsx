"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { techniques } from "@/data/techniques";

const categories = ["All", ...new Set(techniques.map(t => t.category))];
const difficulties = ["All", "beginner", "intermediate", "advanced", "professional"];

export default function TechniquesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [expandedTechnique, setExpandedTechnique] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return techniques.filter((t) => {
      const matchCat = selectedCategory === "All" || t.category === selectedCategory;
      const matchDiff = selectedDifficulty === "All" || t.difficulty === selectedDifficulty;
      return matchCat && matchDiff;
    });
  }, [selectedCategory, selectedDifficulty]);

  const categoryLabels: Record<string, string> = {
    knife_skills: "Knife Skills",
    heat_methods: "Heat Methods",
    baking_pastry: "Baking & Pastry",
    preservation: "Preservation",
    advanced: "Advanced",
    plating: "Plating",
    fundamental: "Fundamental",
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16">
        <div className="bg-gradient-to-br from-red-600 to-orange-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl font-display font-bold mb-4">Cooking Techniques Library</h1>
            <p className="text-xl text-red-100 max-w-2xl mx-auto">
              Master {techniques.length} essential cooking techniques — from basic knife skills to molecular gastronomy.
              Each technique includes tools, steps, science, and practice recipes.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? "bg-red-600 text-white shadow-md"
                    : "bg-white text-gray-700 hover:bg-red-50 hover:text-red-700 border border-gray-200"
                }`}
              >
                {cat === "All" ? "All Categories" : categoryLabels[cat] || cat}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {difficulties.map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all capitalize ${
                  selectedDifficulty === diff
                    ? "bg-orange-600 text-white shadow-md"
                    : "bg-white text-gray-700 hover:bg-orange-50 hover:text-orange-700 border border-gray-200"
                }`}
              >
                {diff === "All" ? "All Levels" : diff}
              </button>
            ))}
          </div>

          <p className="text-gray-500 text-sm mb-6">{filtered.length} techniques found</p>

          <div className="space-y-4">
            {filtered.map((technique) => (
              <div key={technique.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <button
                  onClick={() => setExpandedTechnique(expandedTechnique === technique.id ? null : technique.id)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-2xl">
                      {technique.category === "knife_skills" ? "🔪" :
                       technique.category === "heat_methods" ? "🔥" :
                       technique.category === "baking_pastry" ? "🍞" :
                       technique.category === "preservation" ? "🫙" :
                       technique.category === "advanced" ? "🧪" :
                       technique.category === "plating" ? "🎨" : "👨‍🍳"}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{technique.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs px-2 py-0.5 bg-gray-100 rounded-full capitalize">{categoryLabels[technique.category] || technique.category}</span>
                        <span className="text-xs px-2 py-0.5 bg-orange-50 text-orange-700 rounded-full capitalize">{technique.difficulty}</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-gray-400 text-2xl">{expandedTechnique === technique.id ? "−" : "+"}</span>
                </button>

                {expandedTechnique === technique.id && (
                  <div className="px-6 pb-6 border-t border-gray-100 pt-6">
                    <p className="text-gray-700 mb-6 leading-relaxed">{technique.description}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Tools Required</h4>
                        <ul className="space-y-1">
                          {technique.tools.map((tool, i) => (
                            <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                              <span className="w-1.5 h-1.5 bg-red-400 rounded-full" />
                              {tool}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Related Recipes</h4>
                        <ul className="space-y-1">
                          {technique.relatedRecipes.map((recipe, i) => (
                            <li key={i} className="text-sm text-primary-600">{recipe}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Step-by-Step Tutorial</h4>
                      <div className="space-y-3">
                        {technique.steps.map((step, i) => (
                          <div key={i} className="flex gap-3">
                            <div className="w-7 h-7 bg-red-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">
                              {i + 1}
                            </div>
                            <p className="text-sm text-gray-700 pt-0.5">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {technique.tips.length > 0 && (
                      <div className="bg-yellow-50 rounded-xl p-4 mb-6">
                        <h4 className="font-semibold text-gray-900 mb-2">Pro Tips</h4>
                        <ul className="space-y-2">
                          {technique.tips.map((tip, i) => (
                            <li key={i} className="text-sm text-gray-700 flex gap-2">
                              <span className="text-yellow-500">💡</span> {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="bg-blue-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 mb-2">The Science Behind It</h4>
                      <p className="text-sm text-gray-700">{technique.scienceExplanation}</p>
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
