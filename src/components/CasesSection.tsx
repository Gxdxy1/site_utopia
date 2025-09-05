import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, Clock } from "lucide-react";

const cases = [
  {
    company: "TechCorp Solutions",
    industry: "Tecnologia",
    challenge: "Atendimento 24/7 com alta demanda",
    results: {
      conversion: "+650%",
      satisfaction: "98%",
      response: "30s"
    },
    description: "Implementação de IA conversacional que reduziu tempo de resposta e aumentou vendas significativamente.",
    image: "/lovable-uploads/271aac78-b171-4b51-b5a7-800786eb517c.png",
    metrics: [
      { label: "Aumento em Conversões", value: "650%", icon: TrendingUp },
      { label: "Satisfação do Cliente", value: "98%", icon: Users },
      { label: "Tempo de Resposta", value: "30s", icon: Clock }
    ]
  },
  {
    company: "RetailMax",
    industry: "E-commerce",
    challenge: "Qualificação de leads e cross-selling",
    results: {
      conversion: "+420%",
      satisfaction: "95%",
      response: "15s"
    },
    description: "Sistema de IA que identifica oportunidades de venda e personaliza ofertas para cada cliente.",
    image: "/lovable-uploads/83b676ef-7513-4a18-bea9-a96f89df9726.png",
    metrics: [
      { label: "ROI Aumentado", value: "420%", icon: TrendingUp },
      { label: "Satisfação", value: "95%", icon: Users },
      { label: "Resposta Média", value: "15s", icon: Clock }
    ]
  },
  {
    company: "FinanceFlow",
    industry: "Serviços Financeiros",
    challenge: "Atendimento complexo e compliance",
    results: {
      conversion: "+380%",
      satisfaction: "96%",
      response: "45s"
    },
    description: "IA especializada em produtos financeiros com total compliance e segurança de dados.",
    image: "/lovable-uploads/9ff5162b-3ccc-4900-83e7-4a595b259c9a.png",
    metrics: [
      { label: "Eficiência Operacional", value: "380%", icon: TrendingUp },
      { label: "NPS Score", value: "96%", icon: Users },
      { label: "Tempo Resolução", value: "45s", icon: Clock }
    ]
  }
];

const CasesSection = () => {
  return (
    <section id="casos" className="py-24 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-2 mb-6">
            <TrendingUp className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Casos de Sucesso</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Resultados que
            <br />
            <span className="gradient-text">Falam</span> por Si
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Empresas de diversos setores já transformaram seus resultados com nossas soluções de IA.
            Veja como podemos fazer o mesmo pelo seu negócio.
          </p>
        </div>

        {/* Cases Grid */}
        <div className="space-y-8">
          {cases.map((case_, index) => (
            <Card
              key={index}
              className="p-8 border-border/50 hover:border-accent/30 transition-all duration-500 group bg-card/50 backdrop-blur-sm hover:shadow-xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-center">
                {/* Company Image */}
                <div className="lg:order-1">
                  <div className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20">
                    <img
                      src={case_.image}
                      alt={`${case_.company} case study`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Company Info */}
                <div className="lg:order-2">
                  <div className="flex items-center gap-3 mb-4">
                    <div>
                      <h3 className="text-xl font-semibold">{case_.company}</h3>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6">
                    {case_.description}
                  </p>

                  <div className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Desafio:</strong> {case_.challenge}
                  </div>
                </div>

                {/* Metrics */}
                <div className="lg:col-span-2 lg:order-3">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {case_.metrics.map((metric, metricIndex) => (
                      <div
                        key={metricIndex}
                        className="text-center p-6 rounded-lg bg-accent/5 border border-accent/10 group-hover:bg-accent/10 transition-colors"
                      >
                        <metric.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                        <div className="text-2xl font-bold text-accent mb-1">
                          {metric.value}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold text-accent mb-2">+1000</div>
              <div className="text-sm text-muted-foreground">Projetos Entregues</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime Garantido</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">50M+</div>
              <div className="text-sm text-muted-foreground">Mensagens Processadas</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Suporte Especializado</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CasesSection;