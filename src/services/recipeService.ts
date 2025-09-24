import { Recipe } from '@/components/RecipeCard';

const SPOONACULAR_API_KEY = 'YOUR_API_KEY_HERE'; // This should be replaced with actual API key
const BASE_URL = 'https://api.spoonacular.com/recipes';

export class RecipeService {
  private apiKey: string;

  constructor(apiKey?: string) {
    this.apiKey = apiKey || SPOONACULAR_API_KEY;
  }

  async searchByIngredients(ingredients: string[]): Promise<Recipe[]> {
    try {
      const ingredientsParam = ingredients.join(',');
      const response = await fetch(
        `${BASE_URL}/findByIngredients?ingredients=${ingredientsParam}&number=12&apiKey=${this.apiKey}`
      );

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error searching recipes:', error);
      // Return mock data for demo if API fails
      return this.getMockRecipes(ingredients);
    }
  }

  async getRecipeDetails(recipeId: number): Promise<Recipe> {
    try {
      const response = await fetch(
        `${BASE_URL}/${recipeId}/information?apiKey=${this.apiKey}`
      );

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching recipe details:', error);
      throw error;
    }
  }

  private getMockRecipes(ingredients: string[]): Recipe[] {
    // Mock data for demonstration when API is not available
    return [
      {
        id: 1,
        title: "Tomato Onion Pasta",
        image: "https://images.unsplash.com/photo-1551892374-ecf8705d40d6?w=400&h=300&fit=crop",
        readyInMinutes: 25,
        servings: 4,
        usedIngredients: ingredients.slice(0, 2).map(name => ({ name })),
        missedIngredients: [{ name: "pasta" }, { name: "olive oil" }],
        summary: "A delicious and simple pasta dish with fresh tomatoes and onions.",
        instructions: "1. Cook pasta according to package directions.\n2. Sauté onions until translucent.\n3. Add tomatoes and cook until soft.\n4. Combine with pasta and serve.",
        extendedIngredients: [
          { original: "2 large tomatoes, diced" },
          { original: "1 medium onion, sliced" },
          { original: "300g pasta" },
          { original: "2 tbsp olive oil" }
        ]
      },
      {
        id: 2,
        title: "Mediterranean Vegetable Salad",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop",
        readyInMinutes: 15,
        servings: 2,
        usedIngredients: ingredients.slice(0, 1).map(name => ({ name })),
        missedIngredients: [{ name: "cucumber" }, { name: "feta cheese" }],
        summary: "A fresh and healthy Mediterranean-style salad.",
        instructions: "1. Chop all vegetables.\n2. Mix with olive oil and lemon.\n3. Add feta cheese and serve.",
        extendedIngredients: [
          { original: "2 tomatoes, chopped" },
          { original: "1 cucumber, diced" },
          { original: "100g feta cheese" },
          { original: "2 tbsp olive oil" }
        ]
      }
    ];
  }
}

export const recipeService = new RecipeService();