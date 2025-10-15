import { useState, useEffect } from "react";
import { ImageUpload } from "@/components/ImageUpload";
import { ResultsGrid } from "@/components/ResultsGrid";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { seedProducts } from "@/utils/seedProducts";

const Index = () => {
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const { toast } = useToast();

  // Seed products on component mount
  useEffect(() => {
    const initializeProducts = async () => {
      const result = await seedProducts();
      if (result.success && result.count) {
        console.log(`Database initialized with ${result.count} products`);
      }
    };
    initializeProducts();
  }, []);

  const handleImageSelect = async (imageUrl: string) => {
    setIsLoading(true);
    setHasSearched(false);

    try {
      console.log("Starting visual search with image:", imageUrl);

      const { data, error } = await supabase.functions.invoke("visual-search", {
        body: { imageUrl },
      });

      if (error) {
        console.error("Visual search error:", error);
        throw error;
      }

      console.log("Search results:", data);
      setResults(data.results || []);
      setHasSearched(true);

      toast({
        title: "Search complete!",
        description: `Found ${data.results?.length || 0} similar products`,
      });
    } catch (error: any) {
      console.error("Error during visual search:", error);
      toast({
        title: "Search failed",
        description: error.message || "Failed to search for similar products. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-[hsl(var(--gradient-hero))]">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            AI-Powered Visual Search
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--accent))] bg-clip-text text-transparent">
            Find Products That Match Your Style
          </h1>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload any image and discover visually similar products from our curated collection.
            Powered by advanced AI image analysis.
          </p>
        </div>
      </section>

      {/* Upload Section */}
      <section className="container mx-auto px-4 py-8 flex justify-center">
        <ImageUpload onImageSelect={handleImageSelect} isLoading={isLoading} />
      </section>

      {/* Loading State */}
      {isLoading && (
        <section className="container mx-auto px-4 py-12 text-center">
          <Loader2 className="w-12 h-12 animate-spin mx-auto text-primary mb-4" />
          <p className="text-muted-foreground">Analyzing image and finding matches...</p>
        </section>
      )}

      {/* Results Section */}
      {hasSearched && !isLoading && (
        <section className="container mx-auto px-4 py-12 flex justify-center">
          <ResultsGrid results={results} />
        </section>
      )}

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 mt-16 border-t">
        <p className="text-center text-sm text-muted-foreground">
          Visual Product Matcher • Technical Assessment Project
        </p>
      </footer>
    </div>
  );
};

export default Index;
