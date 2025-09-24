import React from 'react';
import { X, Clock, Users, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Recipe } from './RecipeCard';

interface RecipeModalProps {
  recipe: Recipe | null;
  isOpen: boolean;
  onClose: () => void;
}

export const RecipeModal: React.FC<RecipeModalProps> = ({
  recipe,
  isOpen,
  onClose,
}) => {
  if (!recipe) return null;

  const cleanHtml = (html: string) => {
    // Remove HTML tags and decode entities
    const div = document.createElement('div');
    div.innerHTML = html;
    return div.textContent || div.innerText || '';
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <div className="relative">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-64 object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <DialogHeader className="space-y-4">
            <DialogTitle className="text-2xl font-bold text-foreground">
              {recipe.title}
            </DialogTitle>
            
            <div className="flex items-center gap-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span>{recipe.readyInMinutes || 30} minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span>{recipe.servings || 4} servings</span>
              </div>
              {recipe.sourceUrl && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(recipe.sourceUrl, '_blank')}
                  className="flex items-center gap-2"
                >
                  <ExternalLink className="h-4 w-4" />
                  Original Recipe
                </Button>
              )}
            </div>
          </DialogHeader>

          <ScrollArea className="max-h-[50vh] mt-6">
            <div className="space-y-6">
              {recipe.summary && (
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-foreground">Summary</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {cleanHtml(recipe.summary)}
                  </p>
                </div>
              )}

              <Separator />

              <div>
                <h3 className="text-lg font-semibold mb-3 text-foreground">Ingredients</h3>
                <div className="grid gap-2">
                  {recipe.extendedIngredients?.map((ingredient, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-2 bg-muted rounded-lg"
                    >
                      <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></span>
                      <span className="text-sm">{ingredient.original}</span>
                    </div>
                  )) || (
                    <div className="space-y-2">
                      {recipe.usedIngredients?.map((ingredient, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 p-2 bg-secondary/50 rounded-lg"
                        >
                          <span className="w-2 h-2 bg-secondary rounded-full flex-shrink-0"></span>
                          <span className="text-sm font-medium">{ingredient.name}</span>
                          <span className="text-xs text-muted-foreground">(you have this)</span>
                        </div>
                      ))}
                      {recipe.missedIngredients?.map((ingredient, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 p-2 bg-muted rounded-lg"
                        >
                          <span className="w-2 h-2 bg-muted-foreground rounded-full flex-shrink-0"></span>
                          <span className="text-sm">{ingredient.name}</span>
                          <span className="text-xs text-muted-foreground">(needed)</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {recipe.instructions && (
                <>
                  <Separator />
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-foreground">Instructions</h3>
                    <div className="prose prose-sm max-w-none">
                      <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                        {cleanHtml(recipe.instructions)}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
};