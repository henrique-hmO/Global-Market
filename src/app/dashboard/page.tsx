'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Globe, TrendingUp, Zap, Copy, Search, Filter, 
  LogOut, Crown, Sparkles, ArrowRight, CheckCircle,
  BarChart3, Target, Users, DollarSign
} from 'lucide-react';

interface User {
  id: string;
  email: string;
  plan: 'free' | 'start' | 'growth' | 'pro';
  is_admin: boolean;
  strategies_used: number;
  scale_uses: number;
  clone_uses: number;
  free_trial_used: boolean;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }
    setUser(JSON.parse(userData));
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-white">Carregando...</div>
      </div>
    );
  }

  if (!user) return null;

  const planLimits = {
    free: { strategies: 1, scale: 0, clone: 0 },
    start: { strategies: 5, scale: 0, clone: 0 },
    growth: { strategies: 10, scale: 10, clone: 10 },
    pro: { strategies: Infinity, scale: Infinity, clone: Infinity }
  };

  const currentLimits = planLimits[user.plan];
  const canUseStrategies = user.plan === 'pro' || user.strategies_used < currentLimits.strategies;
  const canUseScale = user.plan === 'pro' || (user.plan === 'growth' && user.scale_uses < currentLimits.scale);
  const canUseClone = user.plan === 'pro' || (user.plan === 'growth' && user.clone_uses < currentLimits.clone);

  const products = [
    {
      id: 1,
      name: "Curso de Marketing Digital",
      category: "Educação",
      country: "🇧🇷 Brasil",
      revenue: "R$ 2.4M/mês",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
      trend: "+127%",
      strategies: {
        copy: "Descubra os 7 segredos que transformaram...",
        funnel: "VSL → Página de Vendas → Upsell",
        platforms: ["YouTube", "Instagram", "Facebook"]
      }
    },
    {
      id: 2,
      name: "Suplemento Emagrecedor",
      category: "Saúde",
      country: "🇺🇸 EUA",
      revenue: "$890K/mês",
      image: "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=400&h=300&fit=crop",
      trend: "+89%",
      strategies: {
        copy: "Perca até 15kg em 30 dias sem dieta restritiva...",
        funnel: "Quiz → Diagnóstico → Oferta Personalizada",
        platforms: ["TikTok", "Instagram", "Google Ads"]
      }
    },
    {
      id: 3,
      name: "Software de Automação",
      category: "Tecnologia",
      country: "🇧🇷 Brasil",
      revenue: "R$ 1.8M/mês",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
      trend: "+156%",
      strategies: {
        copy: "Automatize seu negócio e ganhe 10h por semana...",
        funnel: "Trial Gratuito → Onboarding → Upgrade",
        platforms: ["LinkedIn", "YouTube", "Google Ads"]
      }
    },
    {
      id: 4,
      name: "Mentoria de Trading",
      category: "Finanças",
      country: "🇺🇸 EUA",
      revenue: "$1.2M/mês",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=300&fit=crop",
      trend: "+203%",
      strategies: {
        copy: "De R$0 a R$10k/mês operando apenas 2h por dia...",
        funnel: "Webinar Ao Vivo → Oferta Limitada → Bônus",
        platforms: ["YouTube", "Instagram", "Telegram"]
      }
    },
    {
      id: 5,
      name: "Produto de Skincare",
      category: "Beleza",
      country: "🇰🇷 Coreia",
      revenue: "₩850M/mês",
      image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=300&fit=crop",
      trend: "+178%",
      strategies: {
        copy: "Pele de vidro em 7 dias com a rotina coreana...",
        funnel: "Conteúdo Educativo → Prova Social → Oferta",
        platforms: ["TikTok", "Instagram", "YouTube"]
      }
    },
    {
      id: 6,
      name: "Curso de Inglês Online",
      category: "Educação",
      country: "🇧🇷 Brasil",
      revenue: "R$ 3.1M/mês",
      image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=400&h=300&fit=crop",
      trend: "+145%",
      strategies: {
        copy: "Fale inglês fluente em 6 meses sem decorar regras...",
        funnel: "Aula Gratuita → Diagnóstico → Oferta Especial",
        platforms: ["YouTube", "Facebook", "Instagram"]
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 blur-xl opacity-50"></div>
                <Globe className="w-8 h-8 text-cyan-400 relative" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Global Market
                </h1>
                <p className="text-xs text-slate-400">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Badge className={`${
                user.plan === 'pro' ? 'bg-gradient-to-r from-orange-500 to-red-500' :
                user.plan === 'growth' ? 'bg-gradient-to-r from-purple-500 to-pink-500' :
                user.plan === 'start' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                'bg-slate-700'
              } text-white px-4 py-2`}>
                <Crown className="w-4 h-4 mr-2" />
                Plano {user.plan.toUpperCase()}
              </Badge>
              <Button 
                variant="ghost" 
                onClick={handleLogout}
                className="text-slate-400 hover:text-white"
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-400 text-sm">Estratégias</span>
              <BarChart3 className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold text-white">
              {user.plan === 'pro' ? '∞' : `${user.strategies_used}/${currentLimits.strategies}`}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {canUseStrategies ? 'Disponível' : 'Limite atingido'}
            </p>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-400 text-sm">Escala IA</span>
              <Zap className="w-5 h-5 text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-white">
              {user.plan === 'pro' ? '∞' : user.plan === 'growth' ? `${user.scale_uses}/10` : '0/0'}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {user.plan === 'free' || user.plan === 'start' ? 'Upgrade necessário' : canUseScale ? 'Disponível' : 'Limite atingido'}
            </p>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-400 text-sm">Clonagem</span>
              <Copy className="w-5 h-5 text-orange-400" />
            </div>
            <div className="text-2xl font-bold text-white">
              {user.plan === 'pro' ? '∞' : user.plan === 'growth' ? `${user.clone_uses}/10` : '0/0'}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {user.plan === 'free' || user.plan === 'start' ? 'Upgrade necessário' : canUseClone ? 'Disponível' : 'Limite atingido'}
            </p>
          </Card>

          <Card className="bg-gradient-to-r from-cyan-500 to-blue-500 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white text-sm font-semibold">Seu Plano</span>
              <Crown className="w-5 h-5 text-white" />
            </div>
            <div className="text-2xl font-bold text-white capitalize">
              {user.plan}
            </div>
            {user.plan !== 'pro' && (
              <Button 
                size="sm" 
                className="mt-3 w-full bg-white text-blue-600 hover:bg-slate-100 font-semibold"
              >
                Fazer Upgrade
              </Button>
            )}
          </Card>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Buscar produtos, categorias, países..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-900/50 border-slate-800 text-white placeholder:text-slate-500"
            />
          </div>
          <Button variant="outline" className="border-slate-800 text-slate-300 hover:bg-slate-800">
            <Filter className="w-5 h-5 mr-2" />
            Filtros
          </Button>
        </div>

        {/* Products Grid */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="bg-slate-900/50 border border-slate-800 mb-6">
            <TabsTrigger value="all">Todos os Produtos</TabsTrigger>
            <TabsTrigger value="trending">Em Alta</TabsTrigger>
            <TabsTrigger value="new">Novos</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="bg-slate-900/50 border-slate-800 overflow-hidden hover:bg-slate-900 transition-all hover:scale-105">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-3 right-3 bg-green-500 text-white">
                      {product.trend}
                    </Badge>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="border-slate-700 text-slate-400">
                        {product.category}
                      </Badge>
                      <span className="text-sm">{product.country}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <DollarSign className="w-5 h-5 text-green-400" />
                      <span className="text-green-400 font-bold">{product.revenue}</span>
                    </div>

                    <div className="space-y-2 mb-4 text-sm text-slate-400">
                      <p><strong className="text-slate-300">Copy:</strong> {product.strategies.copy}</p>
                      <p><strong className="text-slate-300">Funil:</strong> {product.strategies.funnel}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.strategies.platforms.map((platform, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-slate-800 text-slate-300">
                          {platform}
                        </Badge>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Button 
                        size="sm" 
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white"
                        disabled={!canUseStrategies}
                      >
                        <Target className="w-4 h-4 mr-1" />
                        Ver Estratégia
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="border-slate-700 text-slate-300 hover:bg-slate-800"
                        disabled={!canUseClone}
                      >
                        <Copy className="w-4 h-4 mr-1" />
                        Clonar
                      </Button>
                    </div>

                    {user.plan === 'growth' || user.plan === 'pro' ? (
                      <Button 
                        size="sm" 
                        className="w-full mt-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                        disabled={!canUseScale}
                      >
                        <Zap className="w-4 h-4 mr-1" />
                        Escalar com IA
                      </Button>
                    ) : (
                      <Button 
                        size="sm" 
                        className="w-full mt-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
                      >
                        <Crown className="w-4 h-4 mr-1" />
                        Upgrade para Escalar
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="trending">
            <div className="text-center py-12 text-slate-400">
              Produtos em alta carregando...
            </div>
          </TabsContent>

          <TabsContent value="new">
            <div className="text-center py-12 text-slate-400">
              Novos produtos carregando...
            </div>
          </TabsContent>
        </Tabs>

        {/* Upgrade CTA */}
        {user.plan !== 'pro' && (
          <Card className="mt-12 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 p-8 text-center border-0">
            <Sparkles className="w-12 h-12 text-white mx-auto mb-4" />
            <h3 className="text-3xl font-bold text-white mb-4">
              Desbloqueie Todo o Potencial
            </h3>
            <p className="text-white/90 mb-6 text-lg">
              Upgrade para Pro e tenha acesso ilimitado a todas as ferramentas
            </p>
            <Button size="lg" className="bg-white text-purple-600 hover:bg-slate-100 font-bold text-lg px-8">
              Fazer Upgrade Agora
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
