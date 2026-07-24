import { Link } from "wouter";
import { Package, Facebook, Instagram, Twitter, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-primary-border pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="h-10 w-10 bg-white/10 rounded-xl flex items-center justify-center">
                <Package className="h-6 w-6 text-secondary" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-white">
                Zage
              </span>
            </Link>
            <p className="text-primary-foreground/70 mb-6 font-medium">
              Kano's #1 destination for premium phones, computers, and authentic electronics.
            </p>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-6 text-white">Shop</h3>
            <ul className="space-y-4 text-primary-foreground/70">
              <li><Link href="/products?category=phones" className="hover:text-secondary transition-colors">Mobile Phones</Link></li>
              <li><Link href="/products?category=computers" className="hover:text-secondary transition-colors">Laptops & PCs</Link></li>
              <li><Link href="/products?category=accessories" className="hover:text-secondary transition-colors">Accessories</Link></li>
              <li><Link href="/products" className="hover:text-secondary transition-colors">All Products</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-6 text-white">Quick Links</h3>
            <ul className="space-y-4 text-primary-foreground/70">
              <li><Link href="/" className="hover:text-secondary transition-colors">Home</Link></li>
              <li><Link href="/account" className="hover:text-secondary transition-colors">My Account</Link></li>
              <li><Link href="/customer-care" className="hover:text-secondary transition-colors">Customer Care</Link></li>
              <li><Link href="/login" className="hover:text-secondary transition-colors">Login / Register</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-6 text-white">Visit Us</h3>
            <address className="not-italic space-y-4 text-primary-foreground/70">
              <p>Zage Technologies HQ<br />Kano State, Nigeria</p>
              <p className="flex items-center gap-2 pt-2">
                <Phone className="h-5 w-5 text-secondary" />
                <a href="#" className="hover:text-secondary transition-colors">+234 (0) 800 ZAGE TECH</a>
              </p>
            </address>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/50">
          <p>© 2025 Zage Technologies. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hidden sm:inline">Kano State, Nigeria</span>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
