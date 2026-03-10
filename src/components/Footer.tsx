import Link from "next/link";
import { ChefHat, Github, BookOpen, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <ChefHat className="h-7 w-7 text-primary-500" />
              <span className="text-xl font-bold font-display">
                AIO<span className="text-primary-500">CHEF</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              The world&apos;s most comprehensive cooking learning platform.
              Every cuisine, every dish, every technique — all in one place.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://github.com/muzzisss/AIOCHEF" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white transition-all duration-200">
                <Github className="h-4 w-4" />
              </a>
              <Link href="/atlas" className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white transition-all duration-200">
                <Globe className="h-4 w-4" />
              </Link>
              <Link href="/academy" className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white transition-all duration-200">
                <BookOpen className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">Explore</h3>
            <ul className="space-y-3">
              <li><Link href="/atlas" className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200 hover:translate-x-0.5 inline-block">Cuisine Atlas</Link></li>
              <li><Link href="/recipes" className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200 hover:translate-x-0.5 inline-block">Recipe Database</Link></li>
              <li><Link href="/techniques" className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200 hover:translate-x-0.5 inline-block">Techniques Library</Link></li>
              <li><Link href="/ingredients" className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200 hover:translate-x-0.5 inline-block">Ingredient Encyclopedia</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">Learn</h3>
            <ul className="space-y-3">
              <li><Link href="/academy" className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200 hover:translate-x-0.5 inline-block">Culinary Academy</Link></li>
              <li><Link href="/assistant" className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200 hover:translate-x-0.5 inline-block">AI Assistant</Link></li>
              <li><Link href="/meal-planner" className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200 hover:translate-x-0.5 inline-block">Meal Planner</Link></li>
              <li><Link href="/search" className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200 hover:translate-x-0.5 inline-block">Search</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">Platform</h3>
            <ul className="space-y-3">
              <li><span className="text-gray-400 text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary-500" />60+ Countries</span></li>
              <li><span className="text-gray-400 text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-500" />1000+ Recipes</span></li>
              <li><span className="text-gray-400 text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-500" />100+ Techniques</span></li>
              <li><span className="text-gray-400 text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-purple-500" />Free & Open Source</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800/50 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} AIOCHEF. The Ultimate Cooking Platform.
          </p>
          <p className="text-gray-600 text-xs">
            Built with passion for food and technology. Open source on GitHub.
          </p>
        </div>
      </div>
    </footer>
  );
}
