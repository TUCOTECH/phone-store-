import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useGetFeaturedProducts, useGetProductStats, useListProducts } from "@workspace/api-client-react";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Smartphone, Laptop, Headphones, ShieldCheck, Zap, Truck } from "lucide-react";

export default function Home() {
  const { data: featuredProducts, isLoading: isLoadingFeatured } = useGetFeaturedProducts({ query: { queryKey: ["/api/products/featured"] }});
  const { data: stats } = useGetProductStats({ query: { queryKey: ["/api/products/stats"] }});

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-primary pt-24 pb-32 overflow-hidden">
        {/* Abstract pattern background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary rounded-full blur-3xl mix-blend-multiply" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white rounded-full blur-3xl mix-blend-multiply translate-y-1/2 -translate-x-1/4" />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-white/90 font-medium text-sm mb-8 border border-white/10">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                </span>
                Kano's #1 Electronics Store
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-black text-white mb-6 leading-[1.1] tracking-tight">
                Tech that moves <br/>
                <span className="text-secondary">Naija forward.</span>
              </h1>
              <p className="text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto leading-relaxed">
                Authentic smartphones, powerful computers, and premium accessories. 
                Guaranteed quality from Zage Technologies.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 w-full sm:w-auto rounded-full text-lg h-14 px-8 font-semibold shadow-xl shadow-secondary/20" asChild>
                  <Link href="/products">Shop Now <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full text-lg h-14 px-8 bg-transparent text-white border-white/20 hover:bg-white/10 hover:text-white font-medium" asChild>
                  <Link href="/customer-care">Contact Support</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-card border-b border-border">
        <div className="container mx-auto px-4 md:px-6 -mt-8 relative z-20">
          <div className="bg-white rounded-2xl shadow-xl shadow-primary/5 border border-border p-6 md:p-10 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border/50">
            <div className="text-center px-4">
              <p className="text-4xl font-display font-bold text-primary mb-1">{stats?.total || 0}</p>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Items</p>
            </div>
            <div className="text-center px-4">
              <p className="text-4xl font-display font-bold text-primary mb-1">{stats?.phones || 0}</p>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Phones</p>
            </div>
            <div className="text-center px-4">
              <p className="text-4xl font-display font-bold text-primary mb-1">{stats?.computers || 0}</p>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Computers</p>
            </div>
            <div className="text-center px-4">
              <p className="text-4xl font-display font-bold text-primary mb-1">{stats?.accessories || 0}</p>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Accessories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Browse by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Find exactly what you need from our curated selection of high-quality electronics.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/products?category=phones" className="group relative rounded-3xl overflow-hidden bg-accent p-8 h-[320px] flex flex-col items-center justify-center text-center border border-accent hover:border-primary/20 transition-colors">
              <div className="h-24 w-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-500">
                <Smartphone className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-2">Phones</h3>
              <p className="text-muted-foreground group-hover:text-primary transition-colors">Latest Android & iOS devices</p>
            </Link>

            <Link href="/products?category=computers" className="group relative rounded-3xl overflow-hidden bg-accent p-8 h-[320px] flex flex-col items-center justify-center text-center border border-accent hover:border-primary/20 transition-colors">
              <div className="h-24 w-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-500">
                <Laptop className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-2">Computers</h3>
              <p className="text-muted-foreground group-hover:text-primary transition-colors">Laptops for work & play</p>
            </Link>

            <Link href="/products?category=accessories" className="group relative rounded-3xl overflow-hidden bg-accent p-8 h-[320px] flex flex-col items-center justify-center text-center border border-accent hover:border-primary/20 transition-colors">
              <div className="h-24 w-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-500">
                <Headphones className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-2">Accessories</h3>
              <p className="text-muted-foreground group-hover:text-primary transition-colors">Audio, chargers & more</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Featured Deals</h2>
              <p className="text-muted-foreground">Handpicked selections delivering the best value.</p>
            </div>
            <Button variant="outline" className="rounded-full" asChild>
              <Link href="/products">View All Products <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>

          {isLoadingFeatured ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="rounded-2xl border border-border bg-accent/50 animate-pulse h-[400px]"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts?.slice(0, 4).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Value Props */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="h-16 w-16 bg-accent rounded-2xl flex items-center justify-center mb-6 text-primary">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">100% Authentic</h3>
              <p className="text-muted-foreground leading-relaxed">Every device we sell is guaranteed authentic. No fakes, no compromises. Just genuine tech.</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="h-16 w-16 bg-accent rounded-2xl flex items-center justify-center mb-6 text-primary">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">Fast Setup</h3>
              <p className="text-muted-foreground leading-relaxed">Buy in-store and get your device setup instantly. We make tech easy to use from day one.</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="h-16 w-16 bg-accent rounded-2xl flex items-center justify-center mb-6 text-primary">
                <Truck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">Local Delivery</h3>
              <p className="text-muted-foreground leading-relaxed">Fast and secure delivery across Kano State. Get your items exactly when you need them.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
