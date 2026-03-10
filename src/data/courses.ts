import { Course } from "@/types";

export const courses: Course[] = [
  {
    id: "kitchen-basics",
    title: "Kitchen Fundamentals",
    level: "beginner",
    category: "Beginner Cooking",
    description: "Master the essential skills every cook needs. From knife safety to mise en place, this course builds the foundation for everything else.",
    duration: "4 weeks",
    skills: ["Knife safety", "Mise en place", "Basic seasoning", "Heat control", "Food safety"],
    lessons: [
      {
        id: "kb-1",
        title: "Setting Up Your Kitchen",
        content: "Learn about essential equipment, kitchen organization, and the professional concept of mise en place (everything in its place). A well-organized kitchen is the first step to confident cooking.",
        keyPoints: ["Essential knives: chef's knife, paring knife, serrated knife", "Core equipment: cutting board, pots, pans, sheet trays", "Mise en place: prep all ingredients before cooking begins", "Kitchen safety: fire safety, knife handling, cross-contamination prevention"],
        practiceRecipes: ["Scrambled Eggs", "Simple Green Salad"],
        quiz: [
          { question: "What does 'mise en place' mean?", options: ["Cook quickly", "Everything in its place", "Taste as you go", "Clean as you cook"], correctAnswer: 1, explanation: "Mise en place is French for 'everything in its place' — preparing and organizing all ingredients before cooking begins." },
          { question: "Which knife is most essential in a kitchen?", options: ["Paring knife", "Bread knife", "Chef's knife", "Cleaver"], correctAnswer: 2, explanation: "The chef's knife (8-10 inches) is the most versatile and essential knife, handling 90% of cutting tasks." }
        ]
      },
      {
        id: "kb-2",
        title: "Knife Skills 101",
        content: "Proper knife technique is the single most important skill in cooking. Learn the pinch grip, claw guard, and fundamental cuts that will make you faster and safer.",
        keyPoints: ["Pinch grip: thumb and index finger grip the blade heel", "Claw guard: curl fingertips under to protect them", "Basic cuts: dice, slice, mince, julienne", "Keep knives sharp — dull knives are more dangerous"],
        practiceRecipes: ["French Onion Soup", "Stir-Fried Vegetables"],
        quiz: [
          { question: "What is the proper way to hold a chef's knife?", options: ["Grip the handle only", "Pinch the blade heel with thumb and forefinger", "Hold the blade flat", "Wrap all fingers around the handle"], correctAnswer: 1, explanation: "The pinch grip gives maximum control — your thumb and forefinger pinch where the blade meets the handle." },
          { question: "Why is a sharp knife safer than a dull one?", options: ["It looks more professional", "It requires less force, reducing slipping", "It cuts faster", "It is easier to clean"], correctAnswer: 1, explanation: "A sharp knife requires less force, so you maintain control. Dull knives slip because you push harder, increasing the risk of cutting yourself." }
        ]
      },
      {
        id: "kb-3",
        title: "Understanding Heat",
        content: "Heat is your primary tool as a cook. Learn the difference between dry heat (roasting, grilling, sautéing) and moist heat (boiling, steaming, braising), and when to use each.",
        keyPoints: ["Dry heat: creates browning (Maillard reaction)", "Moist heat: gentle, preserves moisture", "High heat: searing, stir-frying, grilling", "Low heat: braising, poaching, slow cooking", "Medium heat: sautéing, pan-frying"],
        practiceRecipes: ["Pan-Seared Chicken Breast", "Steamed Vegetables"],
        quiz: [
          { question: "What is the Maillard reaction?", options: ["When food burns", "Chemical reaction between proteins and sugars that creates brown color and flavor", "When butter melts", "When water evaporates"], correctAnswer: 1, explanation: "The Maillard reaction occurs above 140°C when amino acids and sugars react, creating hundreds of new flavor compounds and brown color." }
        ]
      },
      {
        id: "kb-4",
        title: "Seasoning & Tasting",
        content: "Learn to season with confidence. Understand salt, acid, fat, and heat — the four elements that make food taste great.",
        keyPoints: ["Salt enhances all flavors — season in layers throughout cooking", "Acid (lemon, vinegar) brightens and balances richness", "Fat carries flavor and adds richness", "Taste constantly and adjust as you cook", "Freshly ground pepper > pre-ground"],
        practiceRecipes: ["Vinaigrette", "Seasoned Rice"],
        quiz: [
          { question: "When should you add salt?", options: ["Only at the end", "Only at the beginning", "In layers throughout cooking", "Never — let guests add their own"], correctAnswer: 2, explanation: "Seasoning in layers throughout the cooking process builds depth. Salt added at different stages works differently — early salt penetrates; finishing salt adds texture." }
        ]
      }
    ]
  },
  {
    id: "world-cuisines-intro",
    title: "Introduction to World Cuisines",
    level: "beginner",
    category: "Cuisine Exploration",
    description: "A culinary journey across six continents. Learn the signature flavors, techniques, and iconic dishes that define each major cuisine tradition.",
    duration: "6 weeks",
    skills: ["Cuisine identification", "Spice pairing", "Cultural context", "Flavor balancing", "Ingredient sourcing"],
    lessons: [
      {
        id: "wc-1",
        title: "Asian Cuisines Overview",
        content: "Explore the vast diversity of Asian cooking — from the wok mastery of China to the delicate balance of Japanese washoku, the spice complexity of India, and the herb freshness of Southeast Asia.",
        keyPoints: ["Chinese: wok hei, soy-based sauces, regional diversity (8 great cuisines)", "Japanese: umami, seasonal ingredients, minimal intervention", "Indian: spice layering, tadka technique, regional variety", "Thai: five-flavor balance (sweet, sour, salty, bitter, spicy)", "Vietnamese: fresh herbs, light broths, French influence"],
        practiceRecipes: ["Simple Stir-Fry", "Miso Soup", "Basic Curry"],
        quiz: [
          { question: "What are the five flavor elements in Thai cooking?", options: ["Sweet, salty, umami, bitter, sour", "Sweet, sour, salty, bitter, spicy", "Hot, cold, wet, dry, umami", "Garlic, ginger, chili, lime, fish sauce"], correctAnswer: 1, explanation: "Thai cuisine balances sweet, sour, salty, bitter, and spicy in every dish, creating complex harmonious flavors." }
        ]
      },
      {
        id: "wc-2",
        title: "European Cuisines Overview",
        content: "From the butter-rich techniques of France to the tomato-olive oil simplicity of Italy, the hearty comfort of Germany, and the Mediterranean sunshine of Spain and Greece.",
        keyPoints: ["French: mother sauces, precise techniques, luxury ingredients", "Italian: simplicity, quality ingredients, regional traditions", "Spanish: tapas culture, olive oil, saffron and paprika", "Greek: Mediterranean diet, olive oil, fresh vegetables", "German/Eastern European: hearty, preserved, bread traditions"],
        practiceRecipes: ["Pasta Aglio e Olio", "French Vinaigrette", "Greek Salad"],
        quiz: [
          { question: "What are the five French mother sauces?", options: ["Ketchup, mayo, mustard, ranch, BBQ", "Béchamel, velouté, espagnole, hollandaise, tomato", "Cream, butter, wine, stock, demi-glace", "Roux, reduction, emulsion, coulis, jus"], correctAnswer: 1, explanation: "The five French mother sauces — béchamel, velouté, espagnole, hollandaise, and tomato — form the foundation of French sauce-making. All other sauces derive from these." }
        ]
      },
      {
        id: "wc-3",
        title: "African & Middle Eastern Cuisines",
        content: "Discover the aromatic tagines of Morocco, the injera-based meals of Ethiopia, the bold flavors of West Africa, and the meze culture of the Levant.",
        keyPoints: ["Moroccan: ras el hanout, preserved lemons, slow-cooked tagines", "Ethiopian: berbere, injera, communal eating", "West African: palm oil, groundnuts, one-pot cooking", "Lebanese/Middle Eastern: meze, tahini, olive oil, fresh herbs", "Persian: saffron, dried fruits, rice mastery"],
        practiceRecipes: ["Hummus", "Simple Tagine", "Jollof Rice"],
        quiz: [
          { question: "What is injera?", options: ["A spice blend", "A sourdough flatbread made from teff", "A type of stew", "A fermented drink"], correctAnswer: 1, explanation: "Injera is a spongy sourdough flatbread made from teff flour, serving as both plate and utensil in Ethiopian cuisine." }
        ]
      }
    ]
  },
  {
    id: "sauce-mastery",
    title: "Sauce Mastery",
    level: "intermediate",
    category: "Intermediate Cooking",
    description: "Sauces are the mark of a skilled cook. Master the mother sauces, pan sauces, emulsions, and reductions that elevate every dish.",
    duration: "4 weeks",
    skills: ["Roux making", "Emulsification", "Reduction", "Flavor building", "Sauce consistency"],
    lessons: [
      {
        id: "sm-1",
        title: "Roux-Based Sauces",
        content: "Learn to make béchamel, velouté, and their derivatives. The roux — a cooked mixture of fat and flour — is the foundation of classical sauce making.",
        keyPoints: ["White roux: cooked 2-3 minutes, no color", "Blonde roux: cooked 4-5 minutes, nutty aroma", "Brown roux: cooked 15-20 minutes, deep color (Cajun cooking)", "Add liquid gradually while whisking to prevent lumps", "Simmer sauce at least 20 minutes to cook out raw flour taste"],
        practiceRecipes: ["Classic Béchamel", "Mornay Sauce", "Chicken Velouté"],
        quiz: [
          { question: "Why must you add liquid gradually to a roux?", options: ["To save time", "To prevent lumps from forming", "To add more flavor", "To cool down the roux"], correctAnswer: 1, explanation: "Adding liquid gradually allows each addition to be fully incorporated before more is added, preventing flour from clumping into lumps." }
        ]
      },
      {
        id: "sm-2",
        title: "Emulsion Sauces",
        content: "Master hollandaise, mayonnaise, and vinaigrettes — sauces that depend on suspending fat droplets in a water base using emulsifiers.",
        keyPoints: ["Egg yolks contain lecithin — nature's emulsifier", "Add oil/butter SLOWLY at first, then gradually faster", "Temperature control is critical for hollandaise", "If broken: start fresh with new yolk, whisk broken sauce in slowly", "Mustard also acts as an emulsifier in vinaigrettes"],
        practiceRecipes: ["Hollandaise Sauce", "Homemade Mayonnaise", "Classic Vinaigrette"],
        quiz: [
          { question: "What holds an emulsion together?", options: ["Heat", "Salt", "Emulsifiers like lecithin in egg yolks", "Constant stirring"], correctAnswer: 2, explanation: "Emulsifiers have both water-loving and fat-loving parts, allowing them to surround fat droplets and prevent them from re-combining." }
        ]
      }
    ]
  },
  {
    id: "baking-fundamentals",
    title: "Baking Fundamentals",
    level: "intermediate",
    category: "Baking & Pastry",
    description: "Baking is science you can eat. Learn the chemistry behind bread, pastry, and cakes, and build the precision skills that define great bakers.",
    duration: "6 weeks",
    skills: ["Dough handling", "Yeast fermentation", "Gluten development", "Oven management", "Pastry lamination"],
    lessons: [
      {
        id: "bf-1",
        title: "Understanding Flour & Gluten",
        content: "Flour is the backbone of baking. Different flours have different protein contents, creating different textures. Understanding gluten is the key to controlling your bakes.",
        keyPoints: ["Bread flour: 12-14% protein — strong gluten for chewy breads", "All-purpose: 10-12% protein — versatile middle ground", "Cake flour: 7-9% protein — tender, soft crumb", "Gluten develops when flour proteins hydrate and are worked", "Too much gluten = tough; too little = crumbly"],
        practiceRecipes: ["Simple White Bread", "Tender Butter Cake"],
        quiz: [
          { question: "Which flour has the most protein?", options: ["Cake flour", "All-purpose flour", "Bread flour", "Pastry flour"], correctAnswer: 2, explanation: "Bread flour has 12-14% protein content, producing the strongest gluten network for chewy, structured breads." }
        ]
      },
      {
        id: "bf-2",
        title: "Yeast & Fermentation",
        content: "Yeast is a living organism that transforms dough through fermentation. Learn to control fermentation for flavor, texture, and rise.",
        keyPoints: ["Active dry yeast: dissolve in warm water first", "Instant yeast: can be added directly to flour", "Ideal fermentation temperature: 24-27°C", "Cold fermentation (refrigerator): slower but develops more flavor", "Over-proofed dough collapses; under-proofed is dense"],
        practiceRecipes: ["Dinner Rolls", "Pizza Dough", "Cinnamon Rolls"],
        quiz: [
          { question: "What does yeast produce during fermentation?", options: ["Salt and sugar", "CO2 and alcohol", "Gluten and starch", "Acid and water"], correctAnswer: 1, explanation: "Yeast consumes sugar and produces carbon dioxide (which makes dough rise) and ethanol (which evaporates during baking)." }
        ]
      }
    ]
  },
  {
    id: "advanced-techniques",
    title: "Advanced Culinary Techniques",
    level: "advanced",
    category: "Advanced Cooking",
    description: "Push your skills to the professional level. Learn restaurant techniques including sous vide, fermentation, stock making, and advanced sauce work.",
    duration: "8 weeks",
    skills: ["Sous vide cooking", "Stock making", "Fermentation", "Advanced braising", "Molecular techniques"],
    lessons: [
      {
        id: "at-1",
        title: "Professional Stock Making",
        content: "Great cooking starts with great stock. Learn to make crystal-clear stocks that form the foundation of soups, sauces, braises, and risottos.",
        keyPoints: ["Start with cold water for maximum extraction", "Never boil — gentle simmer only", "Skim impurities constantly", "Chicken stock: 4-6 hours; beef/veal: 8-12 hours", "A properly made stock will jiggle like jelly when cold"],
        practiceRecipes: ["Chicken Stock", "Brown Veal Stock", "Dashi"],
        quiz: [
          { question: "Why should stock never be boiled?", options: ["It loses nutrients", "It evaporates too fast", "Boiling emulsifies fat, making it cloudy", "The pot might overflow"], correctAnswer: 2, explanation: "Vigorous boiling breaks fat into tiny droplets that get suspended in the liquid (emulsification), creating a cloudy, greasy stock instead of a clear, clean one." }
        ]
      },
      {
        id: "at-2",
        title: "Sous Vide Precision Cooking",
        content: "Cook food to exact temperatures in vacuum-sealed bags. Sous vide delivers impossible-with-traditional-methods consistency and precision.",
        keyPoints: ["Temperature accuracy to 0.1°C is possible", "Steak at 54.4°C = perfect medium-rare edge to edge", "Time affects texture: short for tender cuts, long for tough cuts", "Always finish with a hard sear for Maillard reaction", "Pasteurization depends on BOTH temperature and time"],
        practiceRecipes: ["Sous Vide Steak", "72-Hour Short Ribs", "Sous Vide Eggs"],
        quiz: [
          { question: "Why must you sear sous vide food after cooking?", options: ["To kill bacteria", "To add the Maillard reaction flavors and crispy texture", "To warm it up", "To remove the bag taste"], correctAnswer: 1, explanation: "Sous vide cooks at relatively low temperatures that don't trigger the Maillard reaction. A quick, intense sear creates the flavorful crust that makes food look and taste complete." }
        ]
      }
    ]
  },
  {
    id: "professional-chef",
    title: "Professional Chef Masterclass",
    level: "professional",
    category: "Master Classes",
    description: "Think and cook like a professional chef. Learn restaurant-level plating, kitchen management, menu composition, and Michelin-level techniques.",
    duration: "12 weeks",
    skills: ["Professional plating", "Menu design", "Kitchen management", "Flavor composition", "Fine dining techniques"],
    lessons: [
      {
        id: "pc-1",
        title: "The Professional Kitchen",
        content: "Understand how a professional kitchen operates — the brigade system, service flow, mise en place at scale, and the mindset required to cook at the highest level.",
        keyPoints: ["Brigade system: chef de cuisine → sous chef → chef de partie → commis", "Mise en place is sacred in professional kitchens", "Service flow: prep → mise → service → breakdown", "Consistency is more important than occasional brilliance", "Communication: 'Oui, chef!' — clear, loud, respectful"],
        practiceRecipes: ["Full 3-course dinner service simulation"],
        quiz: [
          { question: "What is the brigade system?", options: ["A recipe organization method", "A hierarchical kitchen staff structure", "A cooking technique", "A menu planning approach"], correctAnswer: 1, explanation: "The brigade system, created by Auguste Escoffier, organizes kitchen staff into a clear hierarchy with defined roles, ensuring efficient service in high-pressure environments." }
        ]
      },
      {
        id: "pc-2",
        title: "Michelin-Level Plating",
        content: "Learn the visual language of fine dining. Color theory, composition, height, texture contrast, and the art of negative space on the plate.",
        keyPoints: ["Odd numbers are more visually appealing", "Create height for drama — never serve flat", "Contrast textures: crispy + creamy, crunchy + smooth", "Use negative space — the plate is your canvas", "Garnish must be edible and relate to the dish", "Sauces: dots, swoops, pools — each has its place"],
        practiceRecipes: ["Pan-Seared Scallops with Fine Dining Plating"],
        quiz: [
          { question: "Why is negative space important in plating?", options: ["It saves food costs", "It draws the eye to the food and creates elegance", "It keeps the plate clean", "It makes portions look bigger"], correctAnswer: 1, explanation: "Negative space (empty area on the plate) directs attention to the food, creates a sense of refinement, and prevents the dish from looking cluttered or overwhelming." }
        ]
      }
    ]
  }
];
