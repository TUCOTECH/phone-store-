import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { useListProducts, type ListProductsCategory } from "@workspace/api-client-react";
import { ProductCard } from "@/components/product-card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Filter, SlidersHorizontal } from "lucide-react";

export default function ProductsPage() {
  const [location] = useLocation();
  
  // Extract category from URL if present
  const searchParams = new URLSearchParams(window.location.search);
  const urlCategory = searchParams.get('category') as ListProductsCategory | null;
  
  const [category, setCategory] = useState<ListProductsCategory | 'all'>(urlCategory || 'all');
  const [searchQuery, setSearchQuery] = useState("");
  
  // Fetch products
  const { data: products, isLoading } = useListProducts({ 
    query: { 
      queryKey: ["/api/products", { category: category !== 'all' ? category : undefined }]
    } 
  }, { request: { query: category !== 'all' ? { category } : undefined } });

  // Filter client-side by search
  const filteredProducts = useMemo(() => {
    if (!products) return [];
    if (!searchQuery.trim()) return products;
    
    const lowerQuery = searchQuery.toLowerCase();
    return products.filter(p => 
      p.name.toLowerCase().includes(lowerQuery) || 
      (p.brand && p.brand.toLowerCase().includes(lowerQuery))
    );
  }, [products, searchQuery]);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header Banner */}
      <div className="bg-primary pt-12 pb-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Our Store</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            Find the perfect device. Quality electronics built for your everyday life.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-8 relative z-10">
        {/* Controls Bar */}
        <div className="bg-card rounded-2xl shadow-lg shadow-primary/5 border border-border p-4 mb-10 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          <Tabs 
            value={category} 
            onValueChange={(v) => setCategory(v as ListProductsCategory | 'all')}
            className="w-full md:w-auto"
          >
            <TabsList className="h-12 w-full md:w-auto grid grid-cols-4 bg-muted/50 p-1 rounded-xl">
              <TabsTrigger value="all" className="rounded-lg">All</TabsTrigger>
              <TabsTrigger value="phones" className="rounded-lg">Phones</TabsTrigger>
              <TabsTrigger value="computers" className="rounded-lg">Computers</TabsTrigger>
              <TabsTrigger value="accessories" className="rounded-lg hidden sm:block">Accessories</TabsTrigger>
              <TabsTrigger value="accessories" className="rounded-lg sm:hidden">Acc.</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              type="search" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 rounded-xl bg-muted/30 border-transparent focus-visible:border-primary focus-visible:ring-0"
            />
          </div>
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="rounded-2xl border border-border bg-accent/30 animate-pulse h-[400px]"></div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-32 flex flex-col items-center justify-center text-center border border-dashed border-border rounded-3xl bg-accent/20">
            <div className="h-20 w-20 bg-background rounded-full flex items-center justify-center shadow-sm mb-6 text-muted-foreground">
              <Search className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-display font-bold mb-2">No products found</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              We couldn't find any products matching your current filters. Try a different category or search term.
            </p>
            <button 
              onClick={() => { setCategory('all'); setSearchQuery(''); }}
              className="mt-6 text-primary font-medium hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
