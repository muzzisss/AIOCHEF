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

  // Extract YouTube video ID for embed
  const getYouTubeId = (url: string) => {
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=)([^&]+)/);
    return match ? match[1] : null;
  };

  const videoId = recipe.videoTutorialUrl ? getYouTubeId(recipe.videoTutorialUrl) : null;

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16">
        {/* Hero */}
        <div className="bg-gradient-to-br from-orange-600 via-red-600 to-red-800 text-white py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/recipes" className="text-orange-200 hover:text-white text-sm mb-4 inline-flex items-center gap-1 transition-colors duration-200 group">
              <span className="group-hover:-translate-x-0.5 transition-transform duration-200">&larr;</span> Back to Recipes
            </Link>
            <div className="flex flex-col md:flex-row items-start gap-8 mt-4">
              {recipe.imageUrl ? (
                <div className="w-40 h-40 rounded-2xl overflow-hidden flex-shrink-0 shadow-2xl ring-2 ring-white/20">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={recipe.imageUrl} alt={recipe.title} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="w-40 h-40 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-2xl ring-2 ring-white/20">
                  <span className="text-7xl">{recipe.imageEmoji}</span>
                </div>
              )}
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">{recipe.country}</span>
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium capitalize">{recipe.courseType}</span>
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium capitalize">{recipe.difficulty}</span>
                  {recipe.cookingMethod.map((method) => (
                    <span key={method} className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium capitalize">{method}</span>
                  ))}
                </div>
                <h1 className="text-4xl sm:text-5xl font-display font-bold mb-2">{recipe.title}</h1>
                {recipe.alternativeNames.length > 0 && (
                  <p className="text-orange-200 mb-3 text-sm">Also known as: {recipe.alternativeNames.join(", ")}</p>
                )}
                <p className="text-xl text-orange-100 max-w-3xl leading-relaxed">{recipe.description}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
              {[
                { label: "Prep Time", value: `${recipe.prepTime}m` },
                { label: "Cook Time", value: `${recipe.cookTime}m` },
                { label: "Servings", value: `${recipe.servings}` },
                { label: "Calories", value: `${recipe.nutrition.calories}` },
                { label: "Total Time", value: `${recipe.prepTime + recipe.cookTime}m` },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center border border-white/10">
                  <div className="text-sm text-orange-200">{stat.label}</div>
                  <div className="text-xl font-bold">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">

              {/* Video Tutorial */}
              {videoId && (
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 animate-fade-in">
                  <h2 className="text-2xl font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="text-red-500">&#9654;</span> Video Tutorial
                  </h2>
                  {recipe.videoTutorialTitle && (
                    <p className="text-gray-600 mb-4">{recipe.videoTutorialTitle}</p>
                  )}
                  <div className="video-responsive shadow-lg">
                    <iframe
                      src={`https://www.youtube.com/embed/${videoId}`}
                      title={recipe.videoTutorialTitle || recipe.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              )}

              {/* Cultural History */}
              {recipe.culturalHistory && (
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 animate-fade-in stagger-1">
                  <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">Cultural History</h2>
                  <p className="text-gray-700 leading-relaxed">{recipe.culturalHistory}</p>
                </div>
              )}

              {/* Ingredients */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 animate-fade-in stagger-2">
                <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">Ingredients</h2>
                <div className="space-y-3">
                  {recipe.ingredients.map((ing, i) => (
                    <div key={i} className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 rounded-lg px-2 -mx-2 transition-colors duration-200">
                      <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer" />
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
                    <div key={i} className="flex gap-4 group">
                      <div className="w-9 h-9 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm group-hover:bg-primary-700 group-hover:scale-110 transition-all duration-200">
                        {i + 1}
                      </div>
                      <div className="flex-1 pt-1.5">
                        <p className="text-gray-800 leading-relaxed">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chef Secrets */}
              {recipe.chefSecrets && recipe.chefSecrets.length > 0 && (
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 border border-amber-200/50 shadow-sm">
                  <h2 className="text-2xl font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="text-2xl">&#127869;</span> Chef Secrets
                  </h2>
                  <p className="text-sm text-amber-700 mb-4">Professional techniques that separate home cooks from world-class chefs</p>
                  <ul className="space-y-3">
                    {recipe.chefSecrets.map((secret, i) => (
                      <li key={i} className="flex gap-3 text-gray-700">
                        <span className="text-amber-500 flex-shrink-0 font-bold">&#9733;</span>
                        <span className="leading-relaxed">{secret}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Plating Tips */}
              {recipe.platingTips && recipe.platingTips.length > 0 && (
                <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-8 border border-violet-200/50 shadow-sm">
                  <h2 className="text-2xl font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="text-2xl">&#127912;</span> Plating & Presentation
                  </h2>
                  <p className="text-sm text-violet-700 mb-4">Professional plating techniques for restaurant-quality presentation</p>
                  <ul className="space-y-3">
                    {recipe.platingTips.map((tip, i) => (
                      <li key={i} className="flex gap-3 text-gray-700">
                        <span className="text-violet-500 flex-shrink-0">&#9679;</span>
                        <span className="leading-relaxed">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tips */}
              {recipe.tips.length > 0 && (
                <div className="bg-yellow-50 rounded-2xl p-8 border border-yellow-100">
                  <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">Pro Tips</h2>
                  <ul className="space-y-3">
                    {recipe.tips.map((tip, i) => (
                      <li key={i} className="flex gap-3 text-gray-700">
                        <span className="text-yellow-500 flex-shrink-0">&#128161;</span>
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
                        <span className="text-primary-500">&#8226;</span>
                        <span>{v}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Wine Pairing */}
              {recipe.winePairing && recipe.winePairing.length > 0 && (
                <div className="bg-gradient-to-br from-rose-50 to-red-50 rounded-2xl p-6 border border-rose-200/50 shadow-sm">
                  <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <span>&#127863;</span> Wine Pairing
                  </h3>
                  <ul className="space-y-2">
                    {recipe.winePairing.map((wine, i) => (
                      <li key={i} className="text-sm text-gray-700 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                        {wine}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Nutrition */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Nutrition per Serving</h3>
                <div className="space-y-3">
                  {[
                    { label: "Calories", value: `${recipe.nutrition.calories} kcal`, color: "bg-orange-500", width: Math.min(recipe.nutrition.calories / 8, 100) },
                    { label: "Protein", value: `${recipe.nutrition.protein}g`, color: "bg-red-500", width: Math.min(recipe.nutrition.protein * 2, 100) },
                    { label: "Carbs", value: `${recipe.nutrition.carbs}g`, color: "bg-blue-500", width: Math.min(recipe.nutrition.carbs, 100) },
                    { label: "Fat", value: `${recipe.nutrition.fat}g`, color: "bg-yellow-500", width: Math.min(recipe.nutrition.fat * 2, 100) },
                    { label: "Fiber", value: `${recipe.nutrition.fiber}g`, color: "bg-green-500", width: Math.min(recipe.nutrition.fiber * 10, 100) },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-gray-600">{item.label}</span>
                        <span className="text-sm font-semibold text-gray-900">{item.value}</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-1.5">
                        <div className={`${item.color} h-1.5 rounded-full transition-all duration-500`} style={{ width: `${item.width}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Diet Tags */}
              {recipe.dietTags.length > 0 && (
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-3">Diet Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {recipe.dietTags.map((tag) => (
                      <span key={tag} className="px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-100">{tag}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Techniques Used */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3">Techniques Used</h3>
                <div className="flex flex-wrap gap-2">
                  {recipe.techniques.map((tech) => (
                    <Link key={tech} href="/techniques" className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-100 transition-colors duration-200 border border-blue-100">{tech}</Link>
                  ))}
                </div>
              </div>

              {/* Similar Dishes */}
              {recipe.similarDishes.length > 0 && (
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-3">Similar Dishes</h3>
                  <div className="space-y-2">
                    {recipe.similarDishes.map((dish) => (
                      <div key={dish} className="text-sm text-gray-600 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-gray-400" />
                        {dish}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Video Link */}
              {recipe.videoTutorialUrl && (
                <a
                  href={recipe.videoTutorialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-red-50 rounded-2xl p-6 border border-red-100 hover:bg-red-100/50 transition-colors duration-200 group"
                >
                  <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <span className="text-red-500">&#9654;</span> Watch on YouTube
                  </h3>
                  <p className="text-sm text-gray-600 group-hover:text-gray-700">{recipe.videoTutorialTitle || "Watch the full video tutorial"}</p>
                </a>
              )}
            </div>
          </div>

          {/* Related Recipes */}
          {similar.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">Related Recipes</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {similar.map((r) => (
                  <Link key={r.id} href={`/recipes/${r.id}`} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 card-hover">
                    {r.imageUrl ? (
                      <div className="h-36 overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={r.imageUrl} alt={r.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    ) : (
                      <div className="h-36 bg-gradient-to-br from-orange-100 to-amber-50 flex items-center justify-center">
                        <span className="text-5xl group-hover:scale-110 transition-transform duration-300">{r.imageEmoji}</span>
                      </div>
                    )}
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900 text-sm group-hover:text-primary-600 transition-colors duration-200">{r.title}</h3>
                      <p className="text-xs text-gray-500 mt-1">{r.country} &bull; {r.difficulty}</p>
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
