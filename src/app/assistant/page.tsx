"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { recipes } from "@/data/recipes";
import { ingredients as ingredientData } from "@/data/ingredients";
import { techniques } from "@/data/techniques";

type Message = {
  role: "user" | "assistant";
  content: string;
  recipes?: typeof recipes;
};

const quickActions = [
  { label: "What can I cook with chicken?", icon: "🍗" },
  { label: "Suggest a beginner-friendly recipe", icon: "👨‍🍳" },
  { label: "What's a good Italian dinner?", icon: "🇮🇹" },
  { label: "Find me a vegetarian recipe", icon: "🥬" },
  { label: "What cooking technique should I learn first?", icon: "🔥" },
  { label: "Suggest a quick 30-minute meal", icon: "⏱️" },
];

function getResponse(input: string): Message {
  const lower = input.toLowerCase();

  // Ingredient-based search
  const matchedByIngredient = recipes.filter((r) =>
    r.ingredients.some((i) => lower.includes(i.name.toLowerCase()))
  );
  if (matchedByIngredient.length > 0) {
    return {
      role: "assistant",
      content: `I found ${matchedByIngredient.length} recipes that use those ingredients! Here are some great options:`,
      recipes: matchedByIngredient.slice(0, 6),
    };
  }

  // Country-based search
  const matchedByCountry = recipes.filter((r) => lower.includes(r.country.toLowerCase()));
  if (matchedByCountry.length > 0) {
    const country = matchedByCountry[0].country;
    return {
      role: "assistant",
      content: `Here are ${matchedByCountry.length} recipes from ${country}:`,
      recipes: matchedByCountry.slice(0, 6),
    };
  }

  // Difficulty-based
  if (lower.includes("beginner") || lower.includes("easy") || lower.includes("simple")) {
    const beginnerRecipes = recipes.filter((r) => r.difficulty === "beginner");
    return {
      role: "assistant",
      content: `Here are some great beginner-friendly recipes to start with:`,
      recipes: beginnerRecipes.slice(0, 6),
    };
  }

  // Vegetarian/vegan
  if (lower.includes("vegetarian") || lower.includes("vegan") || lower.includes("plant")) {
    const vegRecipes = recipes.filter((r) => r.dietTags.includes("vegetarian") || r.dietTags.includes("vegan"));
    return {
      role: "assistant",
      content: `Here are some delicious vegetarian/vegan options:`,
      recipes: vegRecipes.slice(0, 6),
    };
  }

  // Quick meals
  if (lower.includes("quick") || lower.includes("fast") || lower.includes("30 minute") || lower.includes("30-minute")) {
    const quickRecipes = recipes.filter((r) => r.prepTime + r.cookTime <= 30);
    if (quickRecipes.length > 0) {
      return {
        role: "assistant",
        content: `Here are recipes you can make in 30 minutes or less:`,
        recipes: quickRecipes.slice(0, 6),
      };
    }
  }

  // Technique questions
  if (lower.includes("technique") || lower.includes("skill") || lower.includes("learn")) {
    const techList = techniques.slice(0, 5).map((t) => `**${t.name}** (${t.difficulty}) - ${t.description.slice(0, 80)}...`).join("\n\n");
    return {
      role: "assistant",
      content: `Here are some essential techniques to master:\n\n${techList}\n\nVisit our Techniques Library for detailed tutorials with step-by-step instructions!`,
    };
  }

  // Substitution
  if (lower.includes("substitute") || lower.includes("replace") || lower.includes("instead of")) {
    const matchedIng = ingredientData.find((i) => lower.includes(i.name.toLowerCase()));
    if (matchedIng) {
      return {
        role: "assistant",
        content: `Great question! Here are substitutes for **${matchedIng.name}**:\n\n${matchedIng.substitutes.map((s) => `• ${s}`).join("\n")}\n\n${matchedIng.name} pairs well with: ${matchedIng.pairings.join(", ")}`,
      };
    }
  }

  // Course type
  const courseTypes = ["starter", "main", "dessert", "soup", "salad", "snack", "bread", "sauce"];
  const matchedCourse = courseTypes.find((c) => lower.includes(c));
  if (matchedCourse) {
    const courseRecipes = recipes.filter((r) => r.courseType.toLowerCase().includes(matchedCourse));
    if (courseRecipes.length > 0) {
      return {
        role: "assistant",
        content: `Here are some great ${matchedCourse} recipes:`,
        recipes: courseRecipes.slice(0, 6),
      };
    }
  }

  // Default response
  return {
    role: "assistant",
    content: `I can help you with:\n\n• **Find recipes by ingredient** — "What can I cook with chicken?"\n• **Search by country** — "Show me Italian recipes"\n• **Filter by difficulty** — "Suggest beginner recipes"\n• **Dietary needs** — "Find vegetarian options"\n• **Quick meals** — "30-minute dinner ideas"\n• **Technique help** — "What technique should I learn?"\n• **Substitutions** — "What can I substitute for butter?"\n\nTry asking me something specific!`,
  };
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Welcome to the AI Cooking Assistant! I can help you find recipes, suggest ingredient substitutes, recommend techniques to learn, and plan your meals. What would you like to explore today?",
    },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: "user", content: text };
    const response = getResponse(text);
    setMessages((prev) => [...prev, userMsg, response]);
    setInput("");
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16 flex flex-col" style={{ minHeight: "calc(100vh - 4rem)" }}>
        <div className="bg-gradient-to-br from-violet-600 to-purple-700 text-white py-8">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-3xl font-display font-bold mb-2">AI Cooking Assistant</h1>
            <p className="text-violet-200">Ask me about recipes, techniques, ingredients, substitutions, or meal planning.</p>
          </div>
        </div>

        <div className="flex-1 max-w-4xl mx-auto w-full px-4 py-6">
          {/* Quick Actions */}
          {messages.length <= 1 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  onClick={() => sendMessage(action.label)}
                  className="bg-white rounded-xl p-4 text-left shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <span className="text-2xl block mb-2">{action.icon}</span>
                  <span className="text-sm font-medium text-gray-800">{action.label}</span>
                </button>
              ))}
            </div>
          )}

          {/* Messages */}
          <div className="space-y-4 mb-6">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl p-4 ${
                  msg.role === "user"
                    ? "bg-primary-600 text-white"
                    : "bg-white shadow-sm border border-gray-100"
                }`}>
                  <div className={`text-sm leading-relaxed whitespace-pre-wrap ${msg.role === "user" ? "text-white" : "text-gray-800"}`}>
                    {msg.content}
                  </div>
                  {msg.recipes && msg.recipes.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-4">
                      {msg.recipes.map((recipe) => (
                        <Link
                          key={recipe.id}
                          href={`/recipes/${recipe.id}`}
                          className="bg-orange-50 rounded-lg p-3 hover:bg-orange-100 transition-colors text-center"
                        >
                          <span className="text-3xl block mb-1">{recipe.imageEmoji}</span>
                          <span className="text-xs font-medium text-gray-800 block">{recipe.title}</span>
                          <span className="text-xs text-gray-500">{recipe.country}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="sticky bottom-0 bg-gray-50 pb-4 pt-2">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                placeholder="Ask me about cooking..."
                className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-violet-500 focus:border-transparent shadow-sm"
              />
              <button
                onClick={() => sendMessage(input)}
                className="px-6 py-3 bg-violet-600 text-white rounded-xl font-semibold hover:bg-violet-700 transition-colors shadow-sm"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
