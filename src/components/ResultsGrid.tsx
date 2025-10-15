import { useState } from "react";
import { ProductCard } from "./ProductCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";

interface ResultsGridProps {
  results: any[];
}

export const ResultsGrid = ({ results }: ResultsGridProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("similarity");
  const [minSimilarity, setMinSimilarity] = useState("0");

  const filteredAndSortedResults = results
    .filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSimilarity = (product.similarity_score || 0) >= parseFloat(minSimilarity);
      return matchesSearch && matchesSimilarity;
    })
    .sort((a, b) => {
      if (sortBy === "similarity") {
        return (b.similarity_score || 0) - (a.similarity_score || 0);
      } else if (sortBy === "price-asc") {
        return (a.price || 0) - (b.price || 0);
      } else if (sortBy === "price-desc") {
        return (b.price || 0) - (a.price || 0);
      }
      return 0;
    });

  return (
    <div className="w-full max-w-6xl space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="similarity">Best Match</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>

        <Select value={minSimilarity} onValueChange={setMinSimilarity}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Min similarity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0">All Results</SelectItem>
            <SelectItem value="0.5">50%+ Match</SelectItem>
            <SelectItem value="0.7">70%+ Match</SelectItem>
            <SelectItem value="0.9">90%+ Match</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="text-sm text-muted-foreground">
        Showing {filteredAndSortedResults.length} of {results.length} results
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredAndSortedResults.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredAndSortedResults.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No products match your filters</p>
        </div>
      )}
    </div>
  );
};
