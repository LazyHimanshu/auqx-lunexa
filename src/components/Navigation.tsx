import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { 
  Sheet,
  SheetContent,
  SheetTrigger
} from "@/components/ui/sheet";
import ScrollAnimate from "@/components/ScrollAnimate";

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
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavLinkClick = () => {
    // For handling smooth scroll on home page hash links
    if (isHomePage) {
      setTimeout(() => {
        const hash = window.location.hash;
        if (hash) {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 100);
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300",
        isScrolled ? "py-0" : "py-0"
      )}
    >
      <div
        className={cn(
          "w-full max-w-[1440px] mx-auto px-4 py-3 flex items-center justify-between",
          "transition-all duration-300",
          isScrolled
            ? "bg-card/40 backdrop-blur-lg border border-white/10 shadow-glass px-4 py-2"
            : "bg-transparent"
        )}
      >
        <Link to="/" className="text-2xl font-medium tracking-tighter text-white">
          LUNEXA
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={handleNavLinkClick}
              className="nav-link text-sm whitespace-nowrap transition-all hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3 lg:gap-4">
          <Link to="/" className="text-sm text-foreground/70 hover:text-foreground transition-all whitespace-nowrap px-2">
            Login
          </Link>
          <Link
            to="/#pricing"
            onClick={handleNavLinkClick}
            className="neuro-button text-sm px-4 py-1.5 lg:px-5 lg:py-2 whitespace-nowrap"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu */}
        {isMobile && (
          <Sheet>
            <SheetTrigger asChild>
              <button
                className="md:hidden text-foreground"
                aria-label="Toggle menu"
              >
                <Menu size={24} />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[80%] backdrop-blur-lg bg-card/40 border-white/5 pr-0">
              <div className="flex flex-col h-full px-4 pt-16 pb-8">
                <ScrollAnimate>
                  <nav className="flex flex-col gap-6 mb-10">
                    {navItems.map((item) => (
                      <Link
                        key={item.label}
                        to={item.href}
                        className="text-xl font-light hover:text-primary transition-all"
                        onClick={handleNavLinkClick}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                </ScrollAnimate>

                <div className="mt-auto flex flex-col gap-4">
                  <Link
                    to="/"
                    className="py-3 text-center text-foreground/80 border border-white/10 rounded-lg hover:bg-white/5 transition-all"
                  >
                    Login
                  </Link>
                  <Link
                    to="/#pricing"
                    onClick={handleNavLinkClick}
                    className="neuro-button text-center py-3"
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        )}
      </div>
    </header>
  );
};

export default Navigation;
