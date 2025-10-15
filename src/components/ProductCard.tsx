import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    category: string;
    description?: string;
    image_url: string;
    price?: number;
    brand?: string;
    similarity_score?: number;
  };
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const similarityPercentage = product.similarity_score
    ? Math.round(product.similarity_score * 100)
    : 0;

  return (
    <Card className="group overflow-hidden hover:shadow-[var(--shadow-hover)] transition-all duration-300">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.similarity_score !== undefined && (
          <div className="absolute top-2 right-2">
            <Badge
              variant={similarityPercentage > 70 ? "default" : "secondary"}
              className="bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--accent))] text-white"
            >
              {similarityPercentage}% Match
            </Badge>
          </div>
        )}
      </div>

      <div className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-sm line-clamp-1">{product.name}</h3>
          {product.price && (
            <span className="text-sm font-bold text-primary whitespace-nowrap">
              ${product.price.toFixed(2)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Badge variant="outline" className="text-xs">
            {product.category}
          </Badge>
          {product.brand && <span>• {product.brand}</span>}
        </div>

        {product.description && (
          <p className="text-xs text-muted-foreground line-clamp-2">
            {product.description}
          </p>
        )}
      </div>
    </Card>
  );
};
