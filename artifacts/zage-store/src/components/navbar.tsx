import { Link, useLocation } from "wouter";
import { useAuth } from "@workspace/replit-auth-web";
import { ShoppingCart, User, Menu, LogOut, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();
  const { user, isAuthenticated, login, logout } = useAuth();

  const links = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Shop" },
    { href: "/customer-care", label: "Customer Care" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center shadow-sm">
              <Package className="h-6 w-6 text-white" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-primary">
              Zage
            </span>
          </Link>

          <nav className="hidden md:flex gap-1">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                  location === link.href 
                    ? "bg-primary/10 text-primary" 
                    : "text-foreground/70 hover:text-foreground hover:bg-muted"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="relative hidden sm:flex">
            <ShoppingCart className="h-5 w-5 text-foreground/80" />
            <span className="absolute top-1 right-1 h-4 w-4 bg-secondary text-secondary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
              0
            </span>
          </Button>

          {isAuthenticated ? (
            <div className="flex items-center gap-3 ml-2 border-l border-border pl-4">
              <Link href="/account" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                {user?.profileImageUrl ? (
                  <img src={user.profileImageUrl} alt={user.firstName || 'User'} className="h-9 w-9 rounded-full object-cover border border-border" />
                ) : (
                  <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <User className="h-5 w-5" />
                  </div>
                )}
                <div className="hidden lg:flex flex-col items-start text-sm">
                  <span className="font-semibold leading-none">{user?.firstName || 'Account'}</span>
                  <span className="text-xs text-muted-foreground leading-none mt-1">Manage</span>
                </div>
              </Link>
              <Button variant="ghost" size="icon" onClick={logout} title="Log out">
                <LogOut className="h-5 w-5 text-muted-foreground" />
              </Button>
            </div>
          ) : (
            <Button onClick={login} className="font-semibold ml-2 rounded-full px-6 shadow-sm shadow-primary/20">
              Log in
            </Button>
          )}

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-6 w-6 text-foreground" />
          </Button>
        </div>

      </div>
    </header>
  );
}
