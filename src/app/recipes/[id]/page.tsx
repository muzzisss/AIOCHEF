import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { recipes } from "@/data/recipes";

export function generateStaticParams() {
  return recipes.map((recipe) => ({ id: recipe.id }));
}

export default async function RecipeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const recipe = recipes.find((r) => r.id === id);
  if (!recipe) notFound();

  const similar = recipes.filter(r => recipe.similarDishes.some(s => r.title.toLowerCase().includes(s.toLowerCase().split(" ")[0])) && r.id !== recipe.id).slice(0, 4);

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16">
        {/* Hero */}
        <div className="bg-gradient-to-br from-orange-600 to-red-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/recipes" className="text-orange-200 hover:text-white text-sm mb-4 inline-block">← Back to Recipes</Link>
            <div className="flex flex-col md:flex-row items-start gap-8">
              <div className="w-32 h-32 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-7xl">{recipe.imageEmoji}</span>
              </div>
              <div>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">{recipe.country}</span>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium capitalize">{recipe.courseType}</span>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium capitalize">{recipe.difficulty}</span>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium capitalize">{recipe.cookingMethod}</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-display font-bold mb-2">{recipe.title}</h1>
                {recipe.alternativeNames.length > 0 && (
                  <p className="text-orange-200 mb-3">Also known as: {recipe.alternativeNames.join(", ")}</p>
                )}
                <p className="text-xl text-orange-100 max-w-3xl leading-relaxed">{recipe.description}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
              <div className="bg-white/10 rounded-xl p-3 text-center">
                <div className="text-sm text-orange-200">Prep Time</div>
                <div className="text-xl font-bold">{recipe.prepTime}m</div>
              </div>
              <div className="bg-white/10 rounded-xl p-3 text-center">
                <div className="text-sm text-orange-200">Cook Time</div>
                <div className="text-xl font-bold">{recipe.cookTime}m</div>
              </div>
              <div className="bg-white/10 rounded-xl p-3 text-center">
                <div className="text-sm text-orange-200">Servings</div>
                <div className="text-xl font-bold">{recipe.servings}</div>
              </div>
              <div className="bg-white/10 rounded-xl p-3 text-center">
                <div className="text-sm text-orange-200">Calories</div>
                <div className="text-xl font-bold">{recipe.nutrition.calories}</div>
              </div>
              <div className="bg-white/10 rounded-xl p-3 text-center">
                <div className="text-sm text-orange-200">Total Time</div>
                <div className="text-xl font-bold">{recipe.prepTime + recipe.cookTime}m</div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Cultural History */}
              {recipe.culturalHistory && (
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                  <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">Cultural History</h2>
                  <p className="text-gray-700 leading-relaxed">{recipe.culturalHistory}</p>
                </div>
              )}

              {/* Ingredients */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">Ingredients</h2>
                <div className="space-y-3">
                  {recipe.ingredients.map((ing, i) => (
                    <div key={i} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                      <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                      <span className="text-gray-900 font-medium">
                        {ing.amount} {ing.unit} {ing.name}
                      </span>
                      {ing.notes && <span className="text-sm text-gray-500">({ing.notes})</span>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Steps */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">Step-by-Step Instructions</h2>
                <div className="space-y-6">
                  {recipe.steps.map((step, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 leading-relaxed">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips */}
              {recipe.tips.length > 0 && (
                <div className="bg-yellow-50 rounded-2xl p-8 border border-yellow-100">
                  <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">Pro Tips</h2>
                  <ul className="space-y-3">
                    {recipe.tips.map((tip, i) => (
                      <li key={i} className="flex gap-3 text-gray-700">
                        <span className="text-yellow-500 flex-shrink-0">💡</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Variations */}
              {recipe.variations.length > 0 && (
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                  <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">Variations</h2>
                  <ul className="space-y-2">
                    {recipe.variations.map((v, i) => (
                      <li key={i} className="flex gap-3 text-gray-700">
                        <span className="text-primary-500">•</span>
                        <span>{v}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Nutrition */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Nutrition per Serving</h3>
                <div className="space-y-3">
                  {[
                    { label: "Calories", value: `${recipe.nutrition.calories} kcal`, color: "bg-orange-500" },
                    { label: "Protein", value: `${recipe.nutrition.protein}g`, color: "bg-red-500" },
                    { label: "Carbs", value: `${recipe.nutrition.carbs}g`, color: "bg-blue-500" },
                    { label: "Fat", value: `${recipe.nutrition.fat}g`, color: "bg-yellow-500" },
                    { label: "Fiber", value: `${recipe.nutrition.fiber}g`, color: "bg-green-500" },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">{item.label}</span>
                      <span className="text-sm font-semibold text-gray-900">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Diet Tags */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3">Diet Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {recipe.dietTags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium">{tag}</span>
                  ))}
                </div>
              </div>

              {/* Techniques Used */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3">Techniques Used</h3>
                <div className="flex flex-wrap gap-2">
                  {recipe.techniques.map((tech) => (
                    <Link key={tech} href="/techniques" className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-100 transition-colors">{tech}</Link>
                  ))}
                </div>
              </div>

              {/* Similar Dishes */}
              {recipe.similarDishes.length > 0 && (
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-3">Similar Dishes</h3>
                  <div className="space-y-2">
                    {recipe.similarDishes.map((dish) => (
                      <div key={dish} className="text-sm text-gray-600">• {dish}</div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Related Recipes */}
          {similar.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">Related Recipes</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {similar.map((r) => (
                  <Link key={r.id} href={`/recipes/${r.id}`} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100">
                    <div className="h-36 bg-gradient-to-br from-orange-100 to-amber-50 flex items-center justify-center">
                      <span className="text-5xl group-hover:scale-110 transition-transform">{r.imageEmoji}</span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900 text-sm group-hover:text-primary-600">{r.title}</h3>
                      <p className="text-xs text-gray-500 mt-1">{r.country} • {r.difficulty}</p>
                    </div>
                  </Link>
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
