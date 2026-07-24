import { useParams } from "wouter";
import { useGetProduct, useListProducts, getGetProductQueryKey } from "@workspace/api-client-react";
import { ProductCard, ProductPlaceholder } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatNaira } from "@/lib/utils";
import { ShoppingCart, ShieldCheck, Truck, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function ProductDetailPage() {
  const params = useParams();
  const productId = parseInt(params.id || "0");

  const { data: product, isLoading } = useGetProduct(productId, {
    query: { enabled: !!productId, queryKey: getGetProductQueryKey(productId) }
  });

  const { data: relatedProducts } = useListProducts(
    { category: product?.category, limit: 4 },
    { query: { enabled: !!product, queryKey: ["/api/products", "related", product?.category] } }
  );

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 animate-pulse">
        <div className="h-6 w-32 bg-muted rounded mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="aspect-square bg-muted rounded-3xl"></div>
          <div className="space-y-6 pt-6">
            <div className="h-10 w-3/4 bg-muted rounded"></div>
            <div className="h-8 w-1/4 bg-muted rounded"></div>
            <div className="h-32 w-full bg-muted rounded"></div>
            <div className="h-14 w-full bg-muted rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h2 className="text-3xl font-display font-bold mb-4">Product Not Found</h2>
        <p className="text-muted-foreground mb-8">The item you're looking for doesn't exist or has been removed.</p>
        <Button asChild><Link href="/products">Back to Store</Link></Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Breadcrumb */}
      <div className="bg-accent/50 border-b border-border py-4">
        <div className="container mx-auto px-4 flex items-center text-sm font-medium text-muted-foreground">
          <Link href="/products" className="flex items-center hover:text-primary transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" /> Shop
          </Link>
          <span className="mx-2">/</span>
          <Link href={`/products?category=${product.category}`} className="capitalize hover:text-primary transition-colors">
            {product.category}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground truncate">{product.name}</span>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 mb-24">
          
          {/* Image */}
          <div className="rounded-3xl border border-border bg-card overflow-hidden aspect-square flex items-center justify-center p-8">
            {product.imageUrl ? (
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal"
              />
            ) : (
              <ProductPlaceholder category={product.category} name={product.name} className="bg-transparent" />
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="mb-6 flex flex-wrap gap-2">
              <Badge variant="outline" className="uppercase tracking-widest bg-accent border-none">{product.brand || product.category}</Badge>
              {product.featured && <Badge className="bg-secondary text-secondary-foreground hover:bg-secondary">Featured</Badge>}
              <Badge variant={product.inStock ? "success" : "destructive"}>
                {product.inStock ? "In Stock" : "Out of Stock"}
              </Badge>
            </div>

            <h1 className="text-4xl lg:text-5xl font-display font-bold text-foreground mb-4 leading-tight">
              {product.name}
            </h1>
            
            <p className="text-4xl font-display font-black text-primary mb-8">
              {formatNaira(product.price)}
            </p>

            <div className="prose prose-slate dark:prose-invert max-w-none mb-10 text-muted-foreground text-lg leading-relaxed">
              <p>{product.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-accent border border-border/50">
                <ShieldCheck className="h-6 w-6 text-primary shrink-0" />
                <div className="text-sm font-medium">1 Year<br/><span className="text-muted-foreground">Warranty</span></div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-accent border border-border/50">
                <Truck className="h-6 w-6 text-primary shrink-0" />
                <div className="text-sm font-medium">Fast<br/><span className="text-muted-foreground">Delivery</span></div>
              </div>
            </div>

            <div className="mt-auto">
              <Button 
                size="lg" 
                className="w-full h-16 text-lg rounded-2xl font-bold shadow-xl shadow-primary/20"
                disabled={!product.inStock}
              >
                <ShoppingCart className="mr-3 h-6 w-6" />
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </Button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts && relatedProducts.length > 1 && (
          <div className="border-t border-border pt-16">
            <h2 className="text-3xl font-display font-bold mb-8">You might also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.filter(p => p.id !== product.id).slice(0, 4).map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
