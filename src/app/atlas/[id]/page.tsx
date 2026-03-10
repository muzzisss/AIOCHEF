import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { countries } from "@/data/countries";
import { recipes } from "@/data/recipes";

export function generateStaticParams() {
  return countries.map((country) => ({ id: country.id }));
}

export default async function CountryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const country = countries.find((c) => c.id === id);
  if (!country) notFound();

  const countryRecipes = recipes.filter((r) => r.country === country.name);

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16">
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/atlas" className="text-orange-200 hover:text-white text-sm mb-4 inline-block">← Back to Atlas</Link>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-6xl">{country.flag}</span>
              <div>
                <h1 className="text-4xl sm:text-5xl font-display font-bold">{country.name}</h1>
                <p className="text-orange-200 text-lg">{country.region} • {country.continent}</p>
              </div>
            </div>
            <p className="text-xl text-orange-100 max-w-3xl leading-relaxed">{country.description}</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Cuisine Overview */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">Cuisine Overview</h2>
            <p className="text-gray-700 leading-relaxed mb-6">{country.cuisineDescription}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Key Ingredients</h3>
                <div className="flex flex-wrap gap-1">
                  {country.keyIngredients.map((ing) => (
                    <span key={ing} className="text-xs px-2 py-1 bg-green-50 text-green-700 rounded-full">{ing}</span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Cooking Styles</h3>
                <div className="flex flex-wrap gap-1">
                  {country.cookingStyles.map((style) => (
                    <span key={style} className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full">{style}</span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Stats</h3>
                <p className="text-sm text-gray-600">{country.dishCount} dishes documented</p>
                <p className="text-sm text-gray-600">{country.famousDishes.length} signature dishes</p>
              </div>
            </div>
          </div>

          {/* Famous Dishes */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">Famous Dishes</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {country.famousDishes.map((dish) => {
                const recipe = recipes.find(r => r.title.toLowerCase().includes(dish.toLowerCase().split(" ")[0]));
                return recipe ? (
                  <Link key={dish} href={`/recipes/${recipe.id}`} className="text-center p-3 rounded-xl bg-orange-50 hover:bg-orange-100 transition-colors">
                    <span className="text-2xl block mb-1">{recipe.imageEmoji}</span>
                    <span className="text-sm font-medium text-gray-800">{dish}</span>
                  </Link>
                ) : (
                  <div key={dish} className="text-center p-3 rounded-xl bg-gray-50">
                    <span className="text-2xl block mb-1">🍽️</span>
                    <span className="text-sm font-medium text-gray-800">{dish}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recipes from this country */}
          {countryRecipes.length > 0 && (
            <div>
              <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
                Recipes from {country.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {countryRecipes.map((recipe) => (
                  <Link
                    key={recipe.id}
                    href={`/recipes/${recipe.id}`}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100"
                  >
                    <div className="h-40 bg-gradient-to-br from-orange-100 to-amber-50 flex items-center justify-center">
                      <span className="text-6xl group-hover:scale-110 transition-transform">{recipe.imageEmoji}</span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                        {recipe.title}
                      </h3>
                      <p className="text-sm text-gray-500 line-clamp-2 mb-2">{recipe.description}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-400">
                        <span className="capitalize">{recipe.difficulty}</span>
                        <span>{recipe.prepTime + recipe.cookTime}m total</span>
                        <span>{recipe.nutrition.calories} cal</span>
                      </div>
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
