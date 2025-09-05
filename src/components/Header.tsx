import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "glass border-b border-border/20 backdrop-blur-xl"
        : "bg-transparent"
        }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            className="flex items-center space-x-3 focus:outline-none"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Ir para o topo"
          >
            <img
              src="/lovable-uploads/d7ed1c3c-4f43-418a-bc16-91e13e035bd1.png"
              alt="Utopia Logo"
              className="w-8 h-8 object-contain"
            />
            <span
              className={`text-xl font-semibold transition-colors duration-200 ${isScrolled ? 'text-black' : 'text-white'}`}
            >
              Utopia
            </span>
          </button>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#sobre" className="text-muted-foreground hover:text-foreground transition-colors">
              Sobre
            </a>
            <a href="#solucoes" className="text-muted-foreground hover:text-foreground transition-colors">
              Soluções
            </a>
            <a href="#casos" className="text-muted-foreground hover:text-foreground transition-colors">
              Casos de Sucesso
            </a>
            <a href="#contato" className="text-muted-foreground hover:text-foreground transition-colors">
              Contato
            </a>
          </div>

          {/* CTA Button */}
          <Button
            variant="default"
            className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-accent"
              onClick={() => {
                const section = document.getElementById('contato');
                if (section) {
                  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
          >
            Demonstração
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default Header;