import { Card } from "@/components/ui/card";
import { Lightbulb, Users, Rocket, Award } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="sobre" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-2 mb-6">
              <Lightbulb className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Nossa Visão</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Construindo o
              <br />
              <span className="gradient-text">Futuro</span> da Comunicação
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Na Utopia, acreditamos que a inteligência artificial não é apenas uma ferramenta,
              mas o motor da próxima revolução na experiência do cliente. Criamos soluções que
              transformam interações simples em relacionamentos duradouros e lucrativos.
            </p>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Nossa missão é democratizar o acesso à IA avançada, permitindo que empresas de
              todos os tamanhos ofereçam experiências de atendimento que antes eram exclusivas
              das grandes corporações.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-2xl font-bold text-accent mb-1">+1000</div>
                <div className="text-sm text-muted-foreground">Empresas Transformadas</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent mb-1">5M+</div>
                <div className="text-sm text-muted-foreground">Interações Processadas</div>
              </div>
            </div>
          </div>

          {/* Values Cards */}
          <div className="space-y-6">
            <Card className="p-6 border-border/50 bg-card/50 backdrop-blur-sm hover:border-accent/30 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Rocket className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Inovação Constante</h3>
                  <p className="text-muted-foreground text-sm">
                    Investimos continuamente em pesquisa e desenvolvimento para manter
                    nossa tecnologia na vanguarda da IA conversacional.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 bg-card/50 backdrop-blur-sm hover:border-accent/30 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Foco no Cliente</h3>
                  <p className="text-muted-foreground text-sm">
                    Cada solução é desenvolvida pensando no impacto real no dia a dia
                    das empresas e na satisfação dos usuários finais.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 bg-card/50 backdrop-blur-sm hover:border-accent/30 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Excelência Técnica</h3>
                  <p className="text-muted-foreground text-sm">
                    Nossa equipe combina expertise em IA, UX e negócios para entregar
                    soluções que realmente fazem a diferença.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;