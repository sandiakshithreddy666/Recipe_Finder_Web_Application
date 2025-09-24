import React, { useState } from 'react';
import { Key, ExternalLink, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ApiKeySetupProps {
  onApiKeySet: (apiKey: string) => void;
}

export const ApiKeySetup: React.FC<ApiKeySetupProps> = ({ onApiKeySet }) => {
  const [apiKey, setApiKey] = useState('');
  const [showInput, setShowInput] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      localStorage.setItem('spoonacular_api_key', apiKey.trim());
      onApiKeySet(apiKey.trim());
    }
  };

  const useDemoMode = () => {
    onApiKeySet('demo');
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-glow">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center">
            <Key className="h-8 w-8 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl font-bold">Welcome to FlavorFind!</CardTitle>
          <CardDescription className="text-lg">
            Find amazing recipes based on ingredients you have at home
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              To use real recipe data, you'll need a free Spoonacular API key. 
              Alternatively, you can try the demo with sample recipes.
            </AlertDescription>
          </Alert>

          <div className="space-y-4">
            <Button
              onClick={useDemoMode}
              className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
            >
              Try Demo Mode
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">or</span>
              </div>
            </div>

            {!showInput ? (
              <Button
                onClick={() => setShowInput(true)}
                variant="outline"
                className="w-full"
              >
                Use My API Key
              </Button>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  type="password"
                  placeholder="Enter your Spoonacular API key"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full"
                />
                <Button
                  type="submit"
                  disabled={!apiKey.trim()}
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  Save API Key
                </Button>
              </form>
            )}
          </div>

          <div className="text-center text-sm text-muted-foreground space-y-2">
            <p>Don't have an API key?</p>
            <Button
              variant="link"
              className="p-0 h-auto text-primary"
              onClick={() => window.open('https://spoonacular.com/food-api', '_blank')}
            >
              Get one free at Spoonacular <ExternalLink className="h-3 w-3 ml-1" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};