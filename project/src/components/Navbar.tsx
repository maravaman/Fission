import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowRight, Sparkles } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navLinks = [
    { name: "Work", href: "#work" },
    { name: "Services", href: "#services" },
    { name: "Clients", href: "#clients" },
    { name: "About", href: "#about" },
    { name: "Knowledge", href: "#knowledge" },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          isScrolled
            ? "bg-background/95 backdrop-blur-xl border-b border-border/50 shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo with enhanced animation */}
            <div className="flex-shrink-0 z-50">
              <div className="flex items-center space-x-2 group cursor-pointer">
                <div className="relative">
                  <Sparkles className="w-8 h-8 text-primary animate-pulse" />
                  <div className="absolute inset-0 w-8 h-8 bg-primary/20 rounded-full blur-md group-hover:blur-lg transition-all duration-300"></div>
                </div>
                <div className="text-2xl lg:text-3xl font-bold bg-text-gradient bg-clip-text text-transparent hover:scale-105 transition-transform duration-300">
                  Leo9 Studio
                </div>
              </div>
            </div>

            {/* Desktop Navigation with enhanced hover effects */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative px-6 py-3 text-foreground/80 hover:text-foreground font-medium transition-all duration-300 group overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="relative z-10">{link.name}</span>
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 scale-0 group-hover:scale-100 transition-transform duration-300 origin-center"></div>
                  <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-primary to-accent transform -translate-x-1/2 group-hover:w-full transition-all duration-300"></div>
                </a>
              ))}
            </div>

            {/* Desktop CTA with enhanced styling */}
            <div className="hidden lg:flex items-center space-x-4">
              <Button 
                variant="outline" 
                className="border-border/50 hover:border-primary/50 text-foreground hover:text-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                Get a Quote
              </Button>
              <Button 
                className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground shadow-glow-primary hover:shadow-glow-accent transition-all duration-300 group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Contact Us
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Button>
            </div>

            {/* Enhanced Mobile menu button */}
            <div className="lg:hidden z-50">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(!isOpen)}
                className="relative w-12 h-12 text-foreground hover:text-primary transition-all duration-300 hover:bg-primary/10"
              >
                <div className="flex flex-col items-center justify-center w-6 h-6">
                  <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`}></span>
                  <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                  <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`}></span>
                </div>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Enhanced Mobile Navigation Overlay */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
        isOpen ? 'visible opacity-100' : 'invisible opacity-0'
      }`}>
        {/* Backdrop with blur effect */}
        <div 
          className="absolute inset-0 bg-background/98 backdrop-blur-xl" 
          onClick={() => setIsOpen(false)}
        />
        
        {/* Menu Content with enhanced animations */}
        <div className="relative flex flex-col h-full">
          <div className="flex-1 flex flex-col justify-center items-center px-8">
            <div className="w-full max-w-sm space-y-3">
              {navLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`block w-full text-center px-8 py-5 text-xl font-medium text-foreground hover:text-primary hover:bg-gradient-to-r hover:from-primary/5 hover:to-accent/5 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                    isOpen ? 'animate-fade-in-up' : ''
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            {/* Enhanced Mobile CTA Buttons */}
            <div className={`w-full max-w-sm mt-16 space-y-4 ${isOpen ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: '0.6s' }}>
              <Button 
                variant="outline" 
                className="w-full h-16 text-lg border-border/50 hover:border-primary/50 text-foreground hover:text-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
                onClick={handleLinkClick}
              >
                Get a Quote
              </Button>
              <Button 
                className="w-full h-16 text-lg bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground shadow-glow-primary hover:shadow-glow-accent transition-all duration-300 group relative overflow-hidden"
                onClick={handleLinkClick}
              >
                <span className="relative z-10 flex items-center justify-center">
                  Contact Us
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;