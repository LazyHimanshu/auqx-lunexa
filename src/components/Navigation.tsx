import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "FAQ", href: "/#faq" },
];

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  // Scroll effect to change header style
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock/unlock body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";
    return () => document.body.style.overflow = "auto";
  }, [isMenuOpen]);

  const handleMenuToggle = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "py-3 backdrop-blur-lg bg-background/70" : "py-5 bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-medium tracking-tighter text-white">
          LUNEXA
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={isHomePage ? item.href : `/${item.href}`}
              className="text-sm text-white hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Login and Get Started buttons (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <a href="/" className="text-sm text-foreground/70 hover:text-foreground">
            Login
          </a>
          <a href="/#pricing" className="neuro-button text-sm px-5 py-2">
            Get Started
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={handleMenuToggle}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 w-full md:hidden bg-background/90 backdrop-blur-lg transform transition-transform duration-300 ease-in-out z-50",
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col h-full px-8 pt-24 pb-8">
          <nav className="flex flex-col gap-6 mb-10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={isHomePage ? item.href : `/${item.href}`}
                className="text-xl font-light text-white"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Login and Get Started */}
          <div className="mt-auto flex flex-col gap-4">
            <a
              href="/"
              className="py-3 text-center text-foreground/80 border border-border/50 rounded-lg"
              onClick={closeMenu}
            >
              Login
            </a>
            <a
              href="/#pricing"
              className="neuro-button text-center py-3"
              onClick={closeMenu}
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
