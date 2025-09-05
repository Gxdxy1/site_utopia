import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, Calendar } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contato" className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-2 mb-6">
              <Mail className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Vamos Conversar</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Pronto para
              <br />
              <span className="gradient-text">Transformar</span> seu Negócio?
            </h2>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Entre em contato conosco e descubra como nossa IA pode revolucionar 
              o atendimento da sua empresa em apenas 30 minutos.
            </p>
          </div>

          <div className="flex justify-center">
            <Card className="w-full max-w-2xl p-8 border-border/50 bg-card/50 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-6 text-center">Solicite uma Demonstração</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Nome Completo</label>
                    <Input placeholder="Seu nome completo" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">E-mail Corporativo</label>
                    <Input type="email" placeholder="seu@email.com" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Empresa</label>
                    <Input placeholder="Nome da sua empresa" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Telefone</label>
                    <Input placeholder="(11) 99999-9999" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Segmento</label>
                  <Input placeholder="Ex: E-commerce, Serviços, Tecnologia..." />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Como podemos ajudar?</label>
                  <Textarea 
                    placeholder="Conte-nos sobre seus desafios de atendimento e objetivos..."
                    rows={4}
                  />
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-accent">
                  <Calendar className="w-4 h-4 mr-2" />
                  Agendar Demonstração Gratuita
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;