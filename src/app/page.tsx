import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { countries } from "@/data/countries";
import { recipes } from "@/data/recipes";
import { techniques } from "@/data/techniques";
import { ingredients } from "@/data/ingredients";
import { courses } from "@/data/courses";

const features = [
  { title: "Global Cuisine Atlas", desc: "Explore food from every country on Earth. Click through continents, countries, and regions to discover dishes.", href: "/atlas", icon: "🌍", stat: `${countries.length} Countries` },
  { title: "Recipe Database", desc: "Comprehensive recipes with ingredients, steps, cultural history, nutrition, and pro tips.", href: "/recipes", icon: "📖", stat: `${recipes.length} Recipes` },
  { title: "Techniques Library", desc: "Master every cooking technique from basic knife skills to molecular gastronomy.", href: "/techniques", icon: "🔥", stat: `${techniques.length} Techniques` },
  { title: "Ingredient Encyclopedia", desc: "Deep knowledge on every ingredient — flavor profiles, pairings, substitutes, and science.", href: "/ingredients", icon: "🧅", stat: `${ingredients.length} Ingredients` },
  { title: "Culinary Academy", desc: "Structured courses from beginner to professional chef level with lessons and quizzes.", href: "/academy", icon: "🎓", stat: `${courses.length} Courses` },
  { title: "AI Cooking Assistant", desc: "Get recipe suggestions, ingredient substitutes, meal plans, and cooking guidance.", href: "/assistant", icon: "🤖", stat: "Smart Help" },
  { title: "Meal Planner", desc: "Plan your weekly meals with nutritional balance and generate shopping lists.", href: "/meal-planner", icon: "📅", stat: "Plan & Shop" },
  { title: "Recipe Search", desc: "Search by country, cuisine, ingredient, diet, difficulty, cooking method, and more.", href: "/search", icon: "🔎", stat: "Smart Search" },
];

const continentData = [
  { name: "Asia", emoji: "🌏", countries: countries.filter(c => c.continent === "Asia").length, color: "from-red-500 to-orange-500" },
  { name: "Europe", emoji: "🌍", countries: countries.filter(c => c.continent === "Europe").length, color: "from-blue-500 to-indigo-500" },
  { name: "Africa", emoji: "🌍", countries: countries.filter(c => c.continent === "Africa").length, color: "from-yellow-600 to-amber-500" },
  { name: "North America", emoji: "🌎", countries: countries.filter(c => c.continent === "North America").length, color: "from-green-500 to-emerald-500" },
  { name: "South America", emoji: "🌎", countries: countries.filter(c => c.continent === "South America").length, color: "from-purple-500 to-pink-500" },
  { name: "Oceania", emoji: "🌏", countries: countries.filter(c => c.continent === "Oceania").length, color: "from-cyan-500 to-teal-500" },
];

const featuredRecipes = recipes.slice(0, 8);

export default function HomePage() {
  const totalDishes = countries.reduce((sum, c) => sum + c.dishCount, 0);

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-16 overflow-hidden">
        <div className="hero-gradient min-h-screen flex items-center">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
            <div className="animate-fade-in">
              <p className="text-orange-200 text-lg font-medium mb-4 tracking-wide uppercase">
                The World&apos;s Most Comprehensive Cooking Platform
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-8xl font-display font-bold text-white mb-6 leading-tight">
                Master Every<br />
                <span className="text-yellow-300">Cuisine on Earth</span>
              </h1>
              <p className="text-xl sm:text-2xl text-orange-100 max-w-3xl mx-auto mb-10 leading-relaxed">
                {countries.length} countries. {totalDishes}+ dishes. {techniques.length} techniques.
                Every recipe, every technique, every ingredient — the complete global cooking knowledge system.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/atlas"
                  className="px-8 py-4 bg-white text-primary-700 font-bold rounded-xl text-lg hover:bg-yellow-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  Explore the World Atlas
                </Link>
                <Link
                  href="/recipes"
                  className="px-8 py-4 bg-primary-800 text-white font-bold rounded-xl text-lg hover:bg-primary-900 transition-all border border-primary-600"
                >
                  Browse All Recipes
                </Link>
                <Link
                  href="/academy"
                  className="px-8 py-4 bg-transparent text-white font-bold rounded-xl text-lg hover:bg-white/10 transition-all border-2 border-white/50"
                >
                  Start Learning
                </Link>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {[
                { label: "Countries", value: countries.length.toString() },
                { label: "Recipes", value: `${totalDishes}+` },
                { label: "Techniques", value: techniques.length.toString() },
                { label: "Courses", value: courses.length.toString() },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-orange-200 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
              Everything You Need to Cook Like a Pro
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From exploring world cuisines to mastering professional techniques — all in one platform.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <div className="text-xs font-semibold text-primary-600 mb-1">{feature.stat}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Continents Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
              Explore by Continent
            </h2>
            <p className="text-xl text-gray-600">
              Every corner of the globe has culinary treasures to discover.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {continentData.map((cont) => (
              <Link
                key={cont.name}
                href={`/atlas?continent=${encodeURIComponent(cont.name)}`}
                className="group relative overflow-hidden rounded-2xl p-6 text-center hover:-translate-y-1 transition-all shadow-sm hover:shadow-lg"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cont.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                <div className="relative">
                  <div className="text-4xl mb-2">{cont.emoji}</div>
                  <h3 className="font-bold text-gray-900 text-sm">{cont.name}</h3>
                  <p className="text-xs text-gray-500 mt-1">{cont.countries} countries</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
                Featured Recipes
              </h2>
              <p className="text-xl text-gray-600">
                Iconic dishes from around the world to start your journey.
              </p>
            </div>
            <Link href="/recipes" className="text-primary-600 hover:text-primary-700 font-semibold hidden sm:block">
              View All Recipes →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredRecipes.map((recipe) => (
              <Link
                key={recipe.id}
                href={`/recipes/${recipe.id}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100"
              >
                <div className="h-48 bg-gradient-to-br from-orange-100 to-amber-50 flex items-center justify-center">
                  <span className="text-7xl group-hover:scale-110 transition-transform">{recipe.imageEmoji}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                    <span className="px-2 py-0.5 bg-primary-50 text-primary-700 rounded-full font-medium">{recipe.country}</span>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full capitalize">{recipe.difficulty}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                    {recipe.title}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-2">{recipe.description}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-gray-400">
                    <span>Prep: {recipe.prepTime}m</span>
                    <span>Cook: {recipe.cookTime}m</span>
                    <span>{recipe.nutrition.calories} cal</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
              Your Culinary Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From curious beginner to confident chef — we guide every step.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Discover", desc: "Explore the global cuisine atlas. Find dishes from any country, region, or culture.", icon: "🌍" },
              { step: "2", title: "Learn", desc: "Study techniques, understand ingredients, and take structured courses at your level.", icon: "📚" },
              { step: "3", title: "Cook", desc: "Follow step-by-step recipes with timers, checklists, and guided cooking mode.", icon: "👨‍🍳" },
              { step: "4", title: "Master", desc: "Track progress, earn badges, and advance from beginner to professional level.", icon: "🏆" },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="text-5xl mb-4">{item.icon}</div>
                <div className="w-10 h-10 rounded-full bg-primary-600 text-white font-bold flex items-center justify-center mx-auto mb-3 text-sm">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 hero-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            Start Your Global Cooking Journey Today
          </h2>
          <p className="text-xl text-orange-100 mb-10 max-w-2xl mx-auto">
            Join the most comprehensive cooking platform ever created. Every cuisine, every technique, every dish — completely free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/atlas"
              className="px-8 py-4 bg-white text-primary-700 font-bold rounded-xl text-lg hover:bg-yellow-50 transition-all shadow-lg"
            >
              Explore the World
            </Link>
            <Link
              href="/academy"
              className="px-8 py-4 bg-primary-800 text-white font-bold rounded-xl text-lg hover:bg-primary-900 transition-all border border-primary-600"
            >
              Begin Learning
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
