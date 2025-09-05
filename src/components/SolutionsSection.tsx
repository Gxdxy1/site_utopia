import { Card } from "@/components/ui/card";
import { Bot, MessageSquare, TrendingUp, Zap, Brain, Target } from "lucide-react";

const solutions = [
  {
    icon: Bot,
    title: "IA Conversacional Avançada",
    description: "Atendimento inteligente que entende contexto, emoções e oferece respostas personalizadas para cada cliente.",
    features: ["Processamento de linguagem natural", "Aprendizado contínuo", "Integração com CRM"]
  },
  {
    icon: TrendingUp,
    title: "Otimização de Vendas",
    description: "Transforme cada interação em oportunidade de negócio com IA que identifica intenções e qualifica leads automaticamente.",
    features: ["Scoring de leads", "Cross-selling inteligente", "Análise preditiva"]
  },
  {
    icon: MessageSquare,
    title: "Atendimento Multicanal",
    description: "Experiência consistente em todos os pontos de contato: WhatsApp, site, redes sociais e e-mail.",
    features: ["Integração unificada", "Histórico centralizado", "Handoff inteligente"]
  },
  {
    icon: Brain,
    title: "Analytics Inteligente",
    description: "Insights profundos sobre comportamento do cliente, satisfação e oportunidades de melhoria em tempo real.",
    features: ["Dashboards em tempo real", "Relatórios automáticos", "KPIs personalizados"]
  },
  {
    icon: Zap,
    title: "Automação Completa",
    description: "Fluxos inteligentes que executam tarefas complexas, desde qualificação até follow-up pós-venda.",
    features: ["Workflows personalizados", "Triggers inteligentes", "Integração com sistemas"]
  },
  {
    icon: Target,
    title: "Personalização Avançada",
    description: "Cada cliente recebe uma experiência única baseada em seu perfil, histórico e preferências.",
    features: ["Segmentação dinâmica", "Conteúdo personalizado", "Recomendações IA"]
  }
];

const SolutionsSection = () => {
  return (
    <section id="solucoes" className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-2 mb-6">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Nossas Soluções</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Tecnologia que
            <br />
            <span className="gradient-text">Revoluciona</span> Resultados
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Cada solução foi desenvolvida para maximizar o potencial do seu negócio através da inteligência artificial mais avançada do mercado.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <Card 
              key={index} 
              className="p-8 border-border/50 hover:border-accent/30 transition-all duration-300 hover:shadow-lg group bg-card/50 backdrop-blur-sm"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <solution.icon className="w-6 h-6 text-accent" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-4 group-hover:text-accent transition-colors">
                {solution.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {solution.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {solution.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mr-3 flex-shrink-0"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Pronto para transformar seu atendimento?
          </p>
          <div className="inline-flex items-center gap-2 bg-accent/5 border border-accent/20 rounded-full px-6 py-3 cursor-pointer hover:bg-accent/10 transition-colors">
            <span className="text-accent font-medium">Agende uma demonstração personalizada</span>
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;