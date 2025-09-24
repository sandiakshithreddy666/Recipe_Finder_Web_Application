import React, { useState, KeyboardEvent } from 'react';
import { X, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface IngredientInputProps {
  ingredients: string[];
  onIngredientsChange: (ingredients: string[]) => void;
  onSearch: () => void;
  isLoading?: boolean;
}

export const IngredientInput: React.FC<IngredientInputProps> = ({
  ingredients,
  onIngredientsChange,
  onSearch,
  isLoading = false,
}) => {
  const [inputValue, setInputValue] = useState('');

  const addIngredient = () => {
    const trimmed = inputValue.trim();
    if (trimmed && !ingredients.includes(trimmed.toLowerCase())) {
      onIngredientsChange([...ingredients, trimmed.toLowerCase()]);
      setInputValue('');
    }
  };

  const removeIngredient = (index: number) => {
    onIngredientsChange(ingredients.filter((_, i) => i !== index));
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addIngredient();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <div className="flex gap-2">
        <Input
          type="text"
          placeholder="Enter an ingredient (e.g., tomato, onion...)"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 border-2 border-border focus:border-primary transition-colors text-black"
        />
        <Button
          onClick={addIngredient}
          variant="outline"
          size="icon"
          disabled={!inputValue.trim()}
          className="shrink-0"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {ingredients.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {ingredients.map((ingredient, index) => (
            <div
              key={index}
              className="inline-flex items-center gap-1 px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium shadow-ingredient-tag transition-all hover:scale-105"
            >
              <span>{ingredient}</span>
              <button
                onClick={() => removeIngredient(index)}
                className="text-secondary-foreground/60 hover:text-secondary-foreground transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      {ingredients.length > 0 && (
        <Button
          onClick={onSearch}
          disabled={isLoading}
          className="w-full bg-gradient-primary text-primary-foreground font-semibold py-3 rounded-lg hover:shadow-glow transition-all duration-300"
        >
          {isLoading ? 'Searching Recipes...' : `Find Recipes with ${ingredients.length} Ingredient${ingredients.length > 1 ? 's' : ''}`}
        </Button>
      )}
    </div>
  );
};