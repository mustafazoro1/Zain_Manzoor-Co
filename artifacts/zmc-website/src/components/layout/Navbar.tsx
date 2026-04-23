import { Link, useLocation } from "wouter";
import { useGetAuthState, useLogout } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Menu, Construction, Building, Truck, ChevronDown, UserCircle, LogOut, Plus } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import logo from "@assets/Gemini_Generated_Image_a5dgaaa5dgaaa5dg_1776973084293.png";
import { useQueryClient } from "@tanstack/react-query";
import { getGetAuthStateQueryKey } from "@workspace/api-client-react";

export default function Navbar() {
  const [location, setLocation] = useLocation();
  const { data: authState } = useGetAuthState();
  const logout = useLogout();
  const queryClient = useQueryClient();

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetAuthStateQueryKey() });
        setLocation("/");
      }
    });
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Services", href: "/services" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-primary text-primary-foreground border-b border-primary-foreground/10">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
          <img src={logo} alt="Zain Manzoor & Co" className="h-12 w-auto object-contain bg-white rounded p-1" />
          <div className="hidden md:flex flex-col">
            <span className="font-bold text-lg leading-tight tracking-tight">ZAIN MANZOOR & CO</span>
            <span className="text-xs text-primary-foreground/70 uppercase tracking-widest">Engineering & Construction</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span className={`text-sm font-medium hover:text-accent transition-colors ${location === link.href ? "text-accent" : "text-primary-foreground/90"}`}>
                {link.label}
              </span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {authState?.isAdmin ? (
            <div className="hidden md:flex items-center gap-2">
              <Button variant="accent" size="sm" onClick={() => setLocation("/admin")}>
                Admin Panel
              </Button>
              <Button variant="ghost" size="sm" className="text-primary-foreground/80 hover:text-white hover:bg-primary-foreground/10" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          ) : (
            <Button variant="ghost" size="sm" className="hidden md:flex text-primary-foreground/60 hover:text-white hover:bg-primary-foreground/10" onClick={() => setLocation("/admin/login")}>
              <UserCircle className="h-4 w-4 mr-2" />
              Admin
            </Button>
          )}

          {/* Hamburger Menu - Always visible as requested */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Menu className="h-6 w-6" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 bg-card text-card-foreground">
              <DropdownMenuLabel>Quick Links</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setLocation("/projects/completed")}>
                <Building className="mr-2 h-4 w-4 text-accent" />
                <span>Completed Projects</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLocation("/projects/in_progress")}>
                <Construction className="mr-2 h-4 w-4 text-accent" />
                <span>In Progress Projects</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLocation("/projects/upcoming")}>
                <Truck className="mr-2 h-4 w-4 text-accent" />
                <span>Upcoming Projects</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setLocation("/careers")}>
                <UserCircle className="mr-2 h-4 w-4 text-secondary-foreground" />
                <span>Careers</span>
              </DropdownMenuItem>
              
              {/* Mobile Only Nav Links */}
              <div className="lg:hidden mt-4">
                <DropdownMenuLabel>Menu</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {navLinks.map((link) => (
                  <DropdownMenuItem key={link.href} onClick={() => setLocation(link.href)}>
                    <span>{link.label}</span>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                {authState?.isAdmin ? (
                  <>
                    <DropdownMenuItem onClick={() => setLocation("/admin")}>Admin Panel</DropdownMenuItem>
                    <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
                  </>
                ) : (
                  <DropdownMenuItem onClick={() => setLocation("/admin/login")}>Admin Login</DropdownMenuItem>
                )}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}