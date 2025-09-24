import React, { useState, useEffect } from 'react';
import { ChefHat, Search, Heart, Sparkles } from 'lucide-react';
import { IngredientInput } from '@/components/IngredientInput';
import { RecipeCard, Recipe } from '@/components/RecipeCard';
import { RecipeModal } from '@/components/RecipeModal';
import { ApiKeySetup } from '@/components/ApiKeySetup';
import { RecipeService, recipeService } from '@/services/recipeService';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-cooking.jpg';

const Index = () => {
  const [apiKeySetup, setApiKeySetup] = useState(false);
  const [currentRecipeService, setCurrentRecipeService] = useState(recipeService);
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const savedApiKey = localStorage.getItem('spoonacular_api_key');
    const savedFavorites = localStorage.getItem('recipe_favorites');
    
    if (savedApiKey) {
      setCurrentRecipeService(new RecipeService(savedApiKey));
      setApiKeySetup(true);
    }
    
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  const handleApiKeySet = (apiKey: string) => {
    if (apiKey === 'demo') {
      setCurrentRecipeService(new RecipeService());
      toast({
        title: "Demo Mode Active",
        description: "You're using demo data. For real recipes, add your API key later.",
      });
    } else {
      setCurrentRecipeService(new RecipeService(apiKey));
      toast({
        title: "API Key Saved",
        description: "You can now search for real recipes!",
      });
    }
    setApiKeySetup(true);
  };

  const handleSearch = async () => {
    if (ingredients.length === 0) return;

    setIsLoading(true);
    try {
      const searchResults = await currentRecipeService.searchByIngredients(ingredients);
      setRecipes(searchResults);
      setShowFavorites(false);
      
      if (searchResults.length === 0) {
        toast({
          title: "No recipes found",
          description: "Try different ingredients or add more to your list.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Recipes found!",
          description: `Found ${searchResults.length} delicious recipes for you.`,
        });
      }
    } catch (error) {
      toast({
        title: "Search failed",
        description: "Unable to search recipes. Please try again later.",
        variant: "destructive",
      });
    }
    setIsLoading(false);
  };

  const handleViewDetails = async (recipe: Recipe) => {
    try {
      if (!recipe.extendedIngredients || !recipe.instructions) {
        const detailedRecipe = await currentRecipeService.getRecipeDetails(recipe.id);
        setSelectedRecipe(detailedRecipe);
      } else {
        setSelectedRecipe(recipe);
      }
    } catch (error) {
      setSelectedRecipe(recipe); // Show with available data
    }
  };

  const toggleFavorite = (recipeId: number) => {
    const newFavorites = favorites.includes(recipeId)
      ? favorites.filter(id => id !== recipeId)
      : [...favorites, recipeId];
    
    setFavorites(newFavorites);
    localStorage.setItem('recipe_favorites', JSON.stringify(newFavorites));
    
    toast({
      title: favorites.includes(recipeId) ? "Removed from favorites" : "Added to favorites",
      description: favorites.includes(recipeId) 
        ? "Recipe removed from your favorites"
        : "Recipe saved to your favorites",
    });
  };

  const showFavoriteRecipes = () => {
    const favoriteRecipes = recipes.filter(recipe => favorites.includes(recipe.id));
    setRecipes(favoriteRecipes);
    setShowFavorites(true);
  };

  if (!apiKeySetup) {
    return <ApiKeySetup onApiKeySet={handleApiKeySet} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Cooking ingredients"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-4 py-16 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Find Your Next Favorite Recipe</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Cook with What You Have
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto opacity-90">
            Turn your ingredients into delicious recipes. No more wondering "what can I cook?"
          </p>
          
          <div className="max-w-3xl mx-auto">
            <IngredientInput
              ingredients={ingredients}
              onIngredientsChange={setIngredients}
              onSearch={handleSearch}
              isLoading={isLoading}
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-12">
        {/* Search Results Header */}
        {recipes.length > 0 && (
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <ChefHat className="h-6 w-6 text-primary" />
                {showFavorites ? 'Your Favorite Recipes' : 'Recipe Results'}
              </h2>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {recipes.length} recipe{recipes.length !== 1 ? 's' : ''}
              </span>
            </div>
            
            <div className="flex gap-2">
              {!showFavorites && favorites.length > 0 && (
                <Button
                  onClick={showFavoriteRecipes}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <Heart className="h-4 w-4" />
                  View Favorites ({favorites.length})
                </Button>
              )}
              {showFavorites && (
                <Button
                  onClick={handleSearch}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <Search className="h-4 w-4" />
                  Back to Search
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Recipe Grid */}
        {recipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onViewDetails={handleViewDetails}
                onToggleFavorite={toggleFavorite}
                isFavorite={favorites.includes(recipe.id)}
              />
            ))}
          </div>
        ) : !isLoading && ingredients.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Start Your Culinary Journey</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Add some ingredients above to discover amazing recipes you can make right now!
            </p>
          </div>
        ) : null}

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-16">
            <div className="inline-flex items-center gap-3 text-primary">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <span className="text-lg font-medium">Finding delicious recipes...</span>
            </div>
          </div>
        )}
      </section>

      {/* Recipe Modal */}
      <RecipeModal
        recipe={selectedRecipe}
        isOpen={!!selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </div>
  );
};

export default Index;
