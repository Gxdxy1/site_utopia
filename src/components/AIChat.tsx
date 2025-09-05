import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User, Sparkles } from "lucide-react";

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

const AIChat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Olá! Sou a IA da Utopia. Como posso ajudar você a transformar seu atendimento hoje?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickQuestions = [
    "Como funciona a IA conversacional?",
    "Quais são os preços?",
    "Posso ver uma demonstração?",
    "Como é a integração?"
  ];

  const botResponses: { [key: string]: string } = {
    "como funciona": "Nossa IA utiliza processamento de linguagem natural avançado para entender o contexto e intenção de cada mensagem, oferecendo respostas personalizadas e aprendendo continuamente com cada interação.",
    "preços": "Nossos planos começam a partir de R$ 299/mês e incluem atendimento ilimitado, integração com múltiplas plataformas e analytics em tempo real. Gostaria de agendar uma demonstração personalizada?",
    "demonstração": "Claro! Posso agendar uma demonstração personalizada onde você verá nossa IA em ação. Que tal agendarmos para esta semana? Qual melhor horário para você?",
    "integração": "A integração é super simples! Nossa API se conecta com WhatsApp, seu site, CRM e outras ferramentas em poucos minutos. Nosso time técnico te acompanha em todo o processo.",
    default: "Interessante! Nossa IA pode ajudar com isso e muito mais. Que tal agendar uma demonstração para ver como podemos transformar seu atendimento? É só clicar no botão 'Demonstração' acima!"
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: content.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const lowercaseContent = content.toLowerCase();
      let response = botResponses.default;

      for (const [key, value] of Object.entries(botResponses)) {
        if (key !== 'default' && lowercaseContent.includes(key)) {
          response = value;
          break;
        }
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickQuestion = (question: string) => {
    handleSendMessage(question);
  };

  return (
    <section id="chat-demo" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Experimente Nossa IA</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Converse com Nossa
              <br />
              <span className="gradient-text">IA Inteligente</span>
            </h2>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experimente em primeira mão como nossa tecnologia pode transformar o atendimento da sua empresa.
            </p>
          </div>

          {/* Chat Interface */}
          <Card className="max-w-2xl mx-auto border-border/50 bg-card/50 backdrop-blur-sm shadow-xl">
            {/* Chat Header */}
            <div className="flex items-center gap-3 p-6 border-b border-border/50">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <h3 className="font-semibold">Utopia AI Assistant</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  Online agora
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="h-96 overflow-y-auto p-6 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.type === 'bot' && (
                    <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-accent" />
                    </div>
                  )}

                  <div
                    className={`max-w-sm p-3 rounded-lg ${message.type === 'user'
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-muted'
                      }`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>

                  {message.type === 'user' && (
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-primary-foreground" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-accent" />
                  </div>
                  <div className="bg-muted p-3 rounded-lg">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            <div className="px-6 pb-4">
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickQuestion(question)}
                    className="text-xs border-accent/30 hover:bg-accent/10"
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="flex gap-2 p-6 border-t border-border/50">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Digite sua pergunta..."
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSendMessage(inputValue);
                  }
                }}
                className="flex-1"
              />
              <Button
                onClick={() => handleSendMessage(inputValue)}
                disabled={!inputValue.trim() || isTyping}
                className="bg-accent hover:bg-accent/90"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {/* CTA */}
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              Impressionado com o que viu? Esta é apenas uma pequena amostra do que nossa IA pode fazer.
            </p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-accent">
              Agende uma Demonstração Completa
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIChat;