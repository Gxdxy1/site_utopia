import { Bot, Mail, Phone, MapPin, Linkedin, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <img
                src="/lovable-uploads/d7ed1c3c-4f43-418a-bc16-91e13e035bd1.png"
                alt="Utopia Logo"
                className="w-10 h-10 object-contain"
              />
              <span className="text-2xl font-bold">Utopia</span>
            </div>

            <p className="text-primary-foreground/80 mb-6 max-w-md leading-relaxed">
              Transformamos o futuro do atendimento ao cliente através da inteligência artificial
              mais avançada do mercado. Sua empresa merece soluções que realmente fazem a diferença.
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent" />
                <span>contato@utopiaco.com.br</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent" />
                <span>+55 11 96388-6269</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-accent" />
                <span>São Paulo - Brasil</span>
              </div>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Soluções</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li>
                <a href="#solucoes" className="hover:text-accent transition-colors">
                  IA Conversacional
                </a>
              </li>
              <li>
                <a href="#solucoes" className="hover:text-accent transition-colors">
                  Otimização de Vendas
                </a>
              </li>
              <li>
                <a href="#solucoes" className="hover:text-accent transition-colors">
                  Atendimento Multicanal
                </a>
              </li>
              <li>
                <a href="#solucoes" className="hover:text-accent transition-colors">
                  Analytics Inteligente
                </a>
              </li>
              <li>
                <a href="#solucoes" className="hover:text-accent transition-colors">
                  Automação Completa
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Empresa</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li>
                <a href="#sobre" className="hover:text-accent transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#casos" className="hover:text-accent transition-colors">
                  Casos de Sucesso
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-accent transition-colors">
                  Contato
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Carreiras
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-primary-foreground/60">Siga-nos:</span>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-8 h-8 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-8 h-8 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-8 h-8 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Copyright */}
            <div className="flex items-center gap-6 text-sm text-primary-foreground/60">
              <span>© {currentYear} Utopia. Todos os direitos reservados.</span>
              <div className="flex gap-4">
                <a href="#" className="hover:text-accent transition-colors">
                  Privacidade
                </a>
                <a href="#" className="hover:text-accent transition-colors">
                  Termos
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Accent Line */}
      <div className="h-1 bg-gradient-to-r from-accent via-accent-glow to-accent"></div>
    </footer>
  );
};

export default Footer;