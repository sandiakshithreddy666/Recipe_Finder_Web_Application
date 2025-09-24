import React from 'react';
import { Clock, Users, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';

export interface Recipe {
  id: number;
  title: string;
  image: string;
  readyInMinutes: number;
  servings: number;
  usedIngredients: Array<{ name: string }>;
  missedIngredients: Array<{ name: string }>;
  summary?: string;
  instructions?: string;
  extendedIngredients?: Array<{ original: string }>;
  sourceUrl?: string;
}

interface RecipeCardProps {
  recipe: Recipe;
  onViewDetails: (recipe: Recipe) => void;
  onToggleFavorite?: (recipeId: number) => void;
  isFavorite?: boolean;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({
  recipe,
  onViewDetails,
  onToggleFavorite,
  isFavorite = false,
}) => {
  const usedCount = recipe.usedIngredients?.length || 0;
  const missedCount = recipe.missedIngredients?.length || 0;

  return (
    <Card className="group overflow-hidden bg-gradient-card shadow-recipe-card hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
      <div className="relative overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {onToggleFavorite && (
          <button
            onClick={() => onToggleFavorite(recipe.id)}
            className="absolute top-3 right-3 p-2 bg-white/90 rounded-full shadow-md hover:bg-white transition-colors"
          >
            <Heart
              className={`h-4 w-4 ${
                isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
              }`}
            />
          </button>
        )}
      </div>
      
      <CardContent className="p-4 space-y-3">
        <h3 className="font-bold text-lg text-card-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {recipe.title}
        </h3>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{recipe.readyInMinutes || 30} min</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{recipe.servings || 4} servings</span>
          </div>
        </div>

        <div className="space-y-2">
          {usedCount > 0 && (
            <div className="text-sm">
              <span className="text-secondary font-medium">
                ✓ {usedCount} matching ingredient{usedCount > 1 ? 's' : ''}
              </span>
            </div>
          )}
          {missedCount > 0 && (
            <div className="text-sm">
              <span className="text-muted-foreground">
                + {missedCount} more needed
              </span>
            </div>
          )}
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button
          onClick={() => onViewDetails(recipe)}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
        >
          View Recipe
        </Button>
      </CardFooter>
    </Card>
  );
};