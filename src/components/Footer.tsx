import Link from "next/link";
import { ChefHat } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ChefHat className="h-7 w-7 text-primary-500" />
              <span className="text-xl font-bold font-display">
                AIO<span className="text-primary-500">CHEF</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              The world&apos;s most comprehensive cooking learning platform.
              Every cuisine, every dish, every technique — all in one place.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Explore</h3>
            <ul className="space-y-2">
              <li><Link href="/atlas" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">Cuisine Atlas</Link></li>
              <li><Link href="/recipes" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">Recipe Database</Link></li>
              <li><Link href="/techniques" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">Techniques Library</Link></li>
              <li><Link href="/ingredients" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">Ingredient Encyclopedia</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Learn</h3>
            <ul className="space-y-2">
              <li><Link href="/academy" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">Culinary Academy</Link></li>
              <li><Link href="/assistant" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">AI Assistant</Link></li>
              <li><Link href="/meal-planner" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">Meal Planner</Link></li>
              <li><Link href="/search" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">Search</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Platform</h3>
            <ul className="space-y-2">
              <li><span className="text-gray-400 text-sm">60+ Countries</span></li>
              <li><span className="text-gray-400 text-sm">1000+ Recipes</span></li>
              <li><span className="text-gray-400 text-sm">100+ Techniques</span></li>
              <li><span className="text-gray-400 text-sm">Free & Open Source</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} AIOCHEF. The Ultimate Cooking Platform.
          </p>
          <p className="text-gray-500 text-sm">
            Built with passion for food and technology.
          </p>
        </div>
      </div>
    </footer>
  );
}
