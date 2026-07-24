import { Link } from "wouter";
import { formatNaira, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Smartphone, Laptop, Headphones, Package } from "lucide-react";
import type { Product } from "@workspace/api-client-react";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductPlaceholder({ category, name, className }: { category: string, name: string, className?: string }) {
  const Icon = category === 'phones' ? Smartphone : 
               category === 'computers' ? Laptop : 
               category === 'accessories' ? Headphones : Package;

  return (
    <div className={cn("bg-accent flex flex-col items-center justify-center p-6 text-center w-full h-full", className)}>
      <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
        <Icon className="h-8 w-8 text-primary" />
      </div>
      <span className="text-primary/60 font-medium text-sm line-clamp-2">{name}</span>
    </div>
  );
}

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className={cn("group flex flex-col bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/5", className)}>
      <div className="relative aspect-square w-full overflow-hidden bg-muted">
        {product.imageUrl ? (
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <ProductPlaceholder category={product.category} name={product.name} />
        )}
        
        {/* Status badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 items-start">
          {product.featured && (
            <Badge className="bg-secondary text-secondary-foreground hover:bg-secondary border-none">Featured</Badge>
          )}
          {!product.inStock && (
            <Badge variant="destructive">Out of Stock</Badge>
          )}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2 gap-2">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{product.brand || product.category}</p>
        </div>
        
        <h3 className="font-display font-semibold text-lg leading-tight mb-3 line-clamp-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-border/50">
          <span className="font-display font-bold text-xl text-primary">{formatNaira(product.price)}</span>
          <div className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center transition-colors",
            product.inStock ? "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white" : "bg-muted text-muted-foreground"
          )}>
            <Package className="h-4 w-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}
