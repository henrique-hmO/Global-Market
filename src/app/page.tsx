'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Globe, TrendingUp, Zap, Target, CheckCircle, Star, ArrowRight, Sparkles, Users, BarChart3, Copy } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);

  const testimonials = [
    {
      name: "Rafael Costa",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      result: "De R$3k para R$47k/mês em 60 dias",
      content: "Cancelei todos os cursos. Aqui tem tudo que preciso, atualizado e funcionando."
    },
    {
      name: "Mariana Silva",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      result: "Primeiro lançamento: R$89k em 14 dias",
      content: "A ferramenta de clonagem é absurda. Peguei uma oferta gringa e adaptei. Resultado imediato."
    },
    {
      name: "Bruno Almeida",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      result: "Escalou de R$12k para R$156k/mês",
      content: "Parei de gastar com mentorias. A IA aqui é melhor que 90% dos 'gurus' que já paguei."
    },
    {
      name: "Camila Ferreira",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      result: "R$0 para R$28k no primeiro mês",
      content: "Comecei do zero. Sem experiência, sem curso. Só seguindo as estratégias daqui."
    },
    {
      name: "Lucas Mendes",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      result: "3 produtos escalados simultaneamente",
      content: "Não preciso mais de curso. Aqui tem estratégia validada, não teoria."
    },
    {
      name: "Juliana Santos",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
      result: "ROI de 847% no primeiro trimestre",
      content: "Economizei mais de R$15k em cursos. Aqui é tudo que funciona, sem enrolação."
    }
  ];

  const plans = [
    {
      name: "Start",
      price: "97",
      period: "/mês",
      description: "Perfeito para começar",
      features: [
        "5 estratégias completas/mês",
        "Acesso a produtos globais",
        "Análise de mercado em tempo real",
        "Suporte por email",
        "Atualizações mensais"
      ],
      cta: "Começar Agora",
      popular: false,
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "Growth",
      price: "350",
      period: "/mês",
      description: "Para quem quer escalar",
      features: [
        "10 estratégias completas/mês",
        "Ferramenta de Escala (10x/mês)",
        "Ferramenta de Clonagem (10x/mês)",
        "Análise avançada de concorrentes",
        "Automação de campanhas",
        "Suporte prioritário",
        "Relatórios detalhados"
      ],
      cta: "Escalar Agora",
      popular: true,
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "Pro",
      price: "500",
      period: "/mês",
      description: "Domínio total do mercado",
      features: [
        "Estratégias ILIMITADAS",
        "AI Scale Gen ILIMITADO",
        "Clonagem ILIMITADA",
        "Insights avançados de neuromarketing",
        "Análise preditiva de tendências",
        "Consultoria estratégica mensal",
        "Acesso antecipado a novos recursos",
        "Suporte VIP 24/7"
      ],
      cta: "Dominar Mercado",
      popular: false,
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 blur-xl opacity-50"></div>
              <Globe className="w-10 h-10 text-cyan-400 relative" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Global Market
              </h1>
              <p className="text-xs text-slate-400">Inteligência Estratégica Global</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-slate-300 hover:text-white">
                Entrar
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold">
                Começar Grátis
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <Badge className="mb-6 bg-cyan-500/10 text-cyan-400 border-cyan-500/20 px-4 py-2 text-sm">
          <Sparkles className="w-4 h-4 mr-2 inline" />
          Pare de Gastar com Cursos. Comece a Lucrar com Estratégias Reais.
        </Badge>
        
        <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Acesso à Inteligência
          </span>
          <br />
          <span className="text-white">
            Por Trás dos Produtos
          </span>
          <br />
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
            Que Mais Vendem no Planeta
          </span>
        </h2>

        <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          IA Estratégica que revela produtos em alta, estratégias de marketing validadas e monta 
          automaticamente sua estrutura de vendas para qualquer país. <span className="text-cyan-400 font-semibold">Sem cursos. Sem teoria. Só resultado.</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/register">
            <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold text-lg px-8 py-6 shadow-2xl shadow-cyan-500/20">
              Testar Grátis Agora
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 text-lg px-8 py-6">
            Ver Como Funciona
          </Button>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span>Teste grátis sem cartão</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span>Cancele quando quiser</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span>Estratégias atualizadas diariamente</span>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: TrendingUp,
              title: "Produtos em Alta",
              description: "Acompanhe em tempo real os produtos mais quentes no Brasil e no mundo",
              color: "from-cyan-500 to-blue-500"
            },
            {
              icon: Copy,
              title: "Clone de Ofertas",
              description: "Replique ofertas de sucesso com um clique. Estratégia validada, adaptada ao seu mercado",
              color: "from-purple-500 to-pink-500"
            },
            {
              icon: Target,
              title: "IA Estrategista",
              description: "Neuromarketing, performance e posicionamento global em uma única ferramenta",
              color: "from-orange-500 to-red-500"
            },
            {
              icon: Zap,
              title: "Escala Automática",
              description: "AI Scale Gen analisa padrões globais e cria estratégias para escalar em qualquer mercado",
              color: "from-green-500 to-emerald-500"
            }
          ].map((feature, index) => (
            <Card key={index} className="bg-slate-900/50 border-slate-800 p-6 hover:bg-slate-900 transition-all hover:scale-105 hover:shadow-2xl">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400">{feature.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-green-500/10 text-green-400 border-green-500/20 px-4 py-2">
            <Users className="w-4 h-4 mr-2 inline" />
            Resultados Reais de Assinantes
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Quem Assinou, Parou de Comprar Curso
          </h2>
          <p className="text-xl text-slate-400">
            Estratégias validadas. Sem teoria. Só resultado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-slate-900/50 border-slate-800 p-6 hover:bg-slate-900 transition-all hover:scale-105">
              <div className="flex items-center gap-4 mb-4">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-cyan-500/20"
                />
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              <div className="mb-3 p-3 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-lg">
                <p className="text-green-400 font-bold text-sm">{testimonial.result}</p>
              </div>
              <p className="text-slate-300 italic">"{testimonial.content}"</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-purple-500/10 text-purple-400 border-purple-500/20 px-4 py-2">
            <BarChart3 className="w-4 h-4 mr-2 inline" />
            Escolha Seu Plano
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Invista em Estratégia, Não em Cursos
          </h2>
          <p className="text-xl text-slate-400">
            Cancele quando quiser. Sem pegadinhas.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              onMouseEnter={() => setHoveredPlan(plan.name)}
              onMouseLeave={() => setHoveredPlan(null)}
              className={`relative bg-slate-900/50 border-slate-800 p-8 transition-all duration-300 ${
                plan.popular ? 'ring-2 ring-purple-500 scale-105' : ''
              } ${hoveredPlan === plan.name ? 'scale-105 shadow-2xl' : ''}`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1">
                  Mais Popular
                </Badge>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-slate-400 mb-4">{plan.description}</p>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-slate-400 text-xl">R$</span>
                  <span className={`text-5xl font-bold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}>
                    {plan.price}
                  </span>
                  <span className="text-slate-400 mb-2">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-slate-300">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href="/register">
                <Button 
                  className={`w-full bg-gradient-to-r ${plan.color} hover:opacity-90 text-white font-bold py-6 text-lg`}
                >
                  {plan.cta}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Final */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 p-12 text-center border-0">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Pare de Gastar. Comece a Lucrar.
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Teste grátis agora. Sem cartão de crédito. Cancele quando quiser.
          </p>
          <Link href="/register">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 font-bold text-lg px-12 py-6 shadow-2xl">
              Começar Teste Grátis
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/50 py-8">
        <div className="container mx-auto px-4 text-center text-slate-400">
          <p>© 2024 Global Market. Transforme ideias em estratégias e estratégias em lucro.</p>
        </div>
      </footer>
    </div>
  );
}
