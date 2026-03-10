# AIOCHEF — The Ultimate Global Cooking Learning Platform

The world's most comprehensive cooking encyclopedia, culinary school, and recipe database. Every cuisine, every dish, every technique — all in one place.

## Quick Start

```bash
# Clone the repository
git clone https://github.com/muzzisss/AIOCHEF.git
cd AIOCHEF

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

That's it — one command to install, one command to run.

## What's Inside

### Global Cuisine Atlas
- **60+ countries** across all continents with detailed cuisine profiles
- Famous dishes, key ingredients, cooking styles for each country
- Browse by continent, country, or region

### Recipe Database
- **47+ detailed recipes** from 20+ countries (and growing)
- Full ingredients with amounts, step-by-step instructions
- Cultural history, nutrition info, pro tips, and variations
- Multi-dimensional filtering: country, course type, difficulty, cooking method, diet tags

### Cooking Techniques Library
- **22 techniques** from basic knife skills to molecular gastronomy
- Categories: knife skills, heat methods, baking, preservation, advanced, plating
- Each technique includes tools, steps, science explanation, and practice recipes

### Ingredient Encyclopedia
- **20+ detailed ingredients** with flavor profiles, nutrition, and cultural context
- Substitutes, pairings, storage methods, and seasonality
- Scientific names and regional usage information

### Culinary Academy
- **6 structured courses** from beginner to professional level
- Interactive lessons with key points and content
- Built-in quizzes with instant feedback and explanations
- Practice recipe suggestions for each lesson

### AI Cooking Assistant
- Recipe suggestions based on ingredients you have
- Search by country, difficulty, diet, or cooking method
- Ingredient substitution recommendations
- Technique learning guidance

### Meal Planner
- Weekly meal planning grid (7 days × 4 meals)
- Automatic nutrition tracking
- Auto-generated shopping list from planned meals
- Recipe selector with search

### Universal Search
- Search across all recipes, countries, techniques, and ingredients
- Filter results by type
- Instant results as you type

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Architecture**: Server & Client Components
- **Data**: Comprehensive TypeScript data layer

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── atlas/             # Cuisine Atlas (country explorer)
│   │   ├── page.tsx       # All countries
│   │   └── [id]/page.tsx  # Country detail
│   ├── recipes/           # Recipe Database
│   │   ├── page.tsx       # All recipes with filters
│   │   └── [id]/page.tsx  # Recipe detail
│   ├── techniques/        # Techniques Library
│   ├── ingredients/       # Ingredient Encyclopedia
│   ├── academy/           # Culinary Academy
│   ├── assistant/         # AI Cooking Assistant
│   ├── meal-planner/      # Weekly Meal Planner
│   └── search/            # Universal Search
├── components/            # Shared React components
│   ├── Navbar.tsx         # Navigation bar
│   └── Footer.tsx         # Footer
├── data/                  # Comprehensive data layer
│   ├── countries.ts       # 60+ countries
│   ├── recipes.ts         # 47+ recipes
│   ├── techniques.ts      # 22 techniques
│   ├── ingredients.ts     # 20+ ingredients
│   └── courses.ts         # 6 academy courses
├── types/                 # TypeScript interfaces
│   └── index.ts           # All type definitions
└── lib/                   # Utility functions
    └── utils.ts           # Helpers
```

## Available Scripts

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## CI/CD

This project uses GitHub Actions for continuous integration:
- Runs on every push to `main` and every pull request
- Tests with Node.js 18 and 20
- Runs linting and build checks

## Data Coverage

### Countries by Continent
- **Asia**: Japan, China, India, Thailand, Vietnam, Korea, Indonesia, Turkey, Lebanon, Iran, Malaysia, Philippines, Pakistan, Sri Lanka, Israel, Nepal, Singapore, Bangladesh
- **Europe**: Italy, France, Spain, Greece, Germany, UK, Portugal, Poland, Russia, Sweden, Hungary, Netherlands, Switzerland, Austria, Czech Republic, Croatia, Romania, Denmark, Norway, Finland, Ireland, Scotland, Belgium
- **Africa**: Morocco, Ethiopia, Nigeria, South Africa, Egypt, Ghana, Kenya, Senegal, Tanzania
- **Americas**: Mexico, USA, Brazil, Peru, Argentina, Colombia, Jamaica, Canada, Cuba, Chile, Venezuela, Ecuador
- **Oceania**: Australia, New Zealand

### Recipe Coverage
Recipes span from Sushi Nigiri (Japan) to Ceviche (Peru), Pad Thai (Thailand) to Jollof Rice (Nigeria), Pasta Carbonara (Italy) to Butter Chicken (India), and many more across 20+ countries.

### Technique Categories
Knife Skills, Heat Methods (sautéing, braising, grilling, steaming, roasting, deep frying), Baking & Pastry, Preservation (fermentation, smoking, pickling), Advanced (sous vide, molecular gastronomy), Plating, Fundamentals (sauce making, stock making, emulsification)

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).
