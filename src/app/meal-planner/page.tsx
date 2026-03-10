"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { recipes } from "@/data/recipes";

interface MealSlot {
  day: string;
  meal: string;
  recipeId: string | null;
}

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const mealTypes = ["Breakfast", "Lunch", "Dinner", "Snack"];

export default function MealPlannerPage() {
  const [plan, setPlan] = useState<MealSlot[]>(
    days.flatMap((day) => mealTypes.map((meal) => ({ day, meal, recipeId: null })))
  );
  const [selecting, setSelecting] = useState<{ day: string; meal: string } | null>(null);
  const [search, setSearch] = useState("");

  const assignRecipe = (day: string, meal: string, recipeId: string) => {
    setPlan((prev) =>
      prev.map((slot) =>
        slot.day === day && slot.meal === meal ? { ...slot, recipeId } : slot
      )
    );
    setSelecting(null);
    setSearch("");
  };

  const removeRecipe = (day: string, meal: string) => {
    setPlan((prev) =>
      prev.map((slot) =>
        slot.day === day && slot.meal === meal ? { ...slot, recipeId: null } : slot
      )
    );
  };

  const assignedRecipes = plan.filter((s) => s.recipeId).map((s) => recipes.find((r) => r.id === s.recipeId)).filter(Boolean);
  const totalCalories = assignedRecipes.reduce((sum, r) => sum + (r?.nutrition.calories || 0), 0);
  const totalProtein = assignedRecipes.reduce((sum, r) => sum + (r?.nutrition.protein || 0), 0);

  const filteredRecipes = search
    ? recipes.filter((r) => r.title.toLowerCase().includes(search.toLowerCase()) || r.country.toLowerCase().includes(search.toLowerCase()))
    : recipes.slice(0, 12);

  const shoppingList = assignedRecipes.flatMap((r) => r?.ingredients || []);
  const groupedIngredients = shoppingList.reduce<Record<string, string[]>>((acc, ing) => {
    const key = ing.name;
    if (!acc[key]) acc[key] = [];
    acc[key].push(`${ing.amount} ${ing.unit}`);
    return acc;
  }, {});

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16">
        <div className="bg-gradient-to-br from-teal-600 to-cyan-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl font-display font-bold mb-4">Meal Planner</h1>
            <p className="text-xl text-teal-100 max-w-2xl mx-auto">
              Plan your weekly meals, track nutrition, and generate shopping lists automatically.
            </p>
            {assignedRecipes.length > 0 && (
              <div className="flex gap-6 justify-center mt-6">
                <div className="bg-white/10 rounded-xl px-4 py-2">
                  <span className="text-sm text-teal-200">Meals Planned</span>
                  <div className="text-2xl font-bold">{assignedRecipes.length}</div>
                </div>
                <div className="bg-white/10 rounded-xl px-4 py-2">
                  <span className="text-sm text-teal-200">Total Calories</span>
                  <div className="text-2xl font-bold">{totalCalories}</div>
                </div>
                <div className="bg-white/10 rounded-xl px-4 py-2">
                  <span className="text-sm text-teal-200">Total Protein</span>
                  <div className="text-2xl font-bold">{totalProtein}g</div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Weekly Grid */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600 w-24">Meal</th>
                    {days.map((day) => (
                      <th key={day} className="text-center px-2 py-3 text-sm font-semibold text-gray-600">{day}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mealTypes.map((meal) => (
                    <tr key={meal} className="border-t border-gray-100">
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{meal}</td>
                      {days.map((day) => {
                        const slot = plan.find((s) => s.day === day && s.meal === meal);
                        const recipe = slot?.recipeId ? recipes.find((r) => r.id === slot.recipeId) : null;
                        return (
                          <td key={day} className="px-2 py-2 text-center">
                            {recipe ? (
                              <div className="bg-orange-50 rounded-lg p-2 relative group">
                                <span className="text-2xl block">{recipe.imageEmoji}</span>
                                <span className="text-xs font-medium text-gray-800 block truncate">{recipe.title}</span>
                                <span className="text-xs text-gray-500">{recipe.nutrition.calories} cal</span>
                                <button
                                  onClick={() => removeRecipe(day, meal)}
                                  className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  ×
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setSelecting({ day, meal })}
                                className="w-full h-20 border-2 border-dashed border-gray-200 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors text-gray-400 hover:text-primary-600 text-xs"
                              >
                                + Add
                              </button>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recipe Selector Modal */}
          {selecting && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-900">
                      Select Recipe for {selecting.day} {selecting.meal}
                    </h3>
                    <button onClick={() => { setSelecting(null); setSearch(""); }} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
                  </div>
                  <input
                    type="text"
                    placeholder="Search recipes..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    autoFocus
                  />
                </div>
                <div className="overflow-y-auto max-h-[50vh] p-4 space-y-2">
                  {filteredRecipes.map((recipe) => (
                    <button
                      key={recipe.id}
                      onClick={() => assignRecipe(selecting.day, selecting.meal, recipe.id)}
                      className="w-full text-left flex items-center gap-3 p-3 rounded-lg hover:bg-orange-50 transition-colors"
                    >
                      <span className="text-3xl">{recipe.imageEmoji}</span>
                      <div>
                        <div className="font-medium text-gray-900">{recipe.title}</div>
                        <div className="text-xs text-gray-500">{recipe.country} • {recipe.nutrition.calories} cal • {recipe.prepTime + recipe.cookTime}m</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Shopping List */}
          {Object.keys(groupedIngredients).length > 0 && (
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">Shopping List</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {Object.entries(groupedIngredients).sort(([a], [b]) => a.localeCompare(b)).map(([name, amounts]) => (
                  <div key={name} className="flex items-center gap-2 py-1">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary-600" />
                    <span className="text-sm text-gray-800">{name}</span>
                    <span className="text-xs text-gray-400">({amounts.join(", ")})</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}
