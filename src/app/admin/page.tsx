'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Globe, Users, DollarSign, TrendingUp, Settings, 
  Bell, Database, BarChart3, LogOut, Plus, Edit, Trash2,
  Crown, Sparkles, CheckCircle, AlertCircle
} from 'lucide-react';

interface User {
  id: string;
  email: string;
  plan: string;
  is_admin: boolean;
}

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Stats
  const [stats, setStats] = useState({
    totalUsers: 1247,
    activeSubscriptions: 892,
    monthlyRevenue: 387450,
    growthRate: 23.5
  });

  // Announcement Form
  const [announcement, setAnnouncement] = useState({
    title: '',
    content: '',
    type: 'info' as 'info' | 'warning' | 'success'
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }
    
    const parsedUser = JSON.parse(userData);
    if (!parsedUser.is_admin) {
      router.push('/dashboard');
      return;
    }
    
    setUser(parsedUser);
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  const handlePublishAnnouncement = () => {
    // Aqui você implementaria a lógica para salvar no banco
    alert('Anúncio publicado com sucesso!');
    setAnnouncement({ title: '', content: '', type: 'info' });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-white">Carregando...</div>
      </div>
    );
  }

  if (!user) return null;

  const recentUsers = [
    { id: 1, email: 'usuario1@email.com', plan: 'start', date: '2024-01-15', revenue: 97 },
    { id: 2, email: 'usuario2@email.com', plan: 'growth', date: '2024-01-15', revenue: 350 },
    { id: 3, email: 'usuario3@email.com', plan: 'pro', date: '2024-01-14', revenue: 500 },
    { id: 4, email: 'usuario4@email.com', plan: 'start', date: '2024-01-14', revenue: 97 },
    { id: 5, email: 'usuario5@email.com', plan: 'growth', date: '2024-01-13', revenue: 350 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 blur-xl opacity-50"></div>
                <Settings className="w-8 h-8 text-orange-400 relative" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                  Painel Administrativo
                </h1>
                <p className="text-xs text-slate-400">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2">
                <Crown className="w-4 h-4 mr-2" />
                ADMIN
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
        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-cyan-500 to-blue-500 p-6 border-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white text-sm font-semibold">Total de Usuários</span>
              <Users className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-white">{stats.totalUsers}</div>
            <p className="text-white/80 text-sm mt-1">+{stats.growthRate}% este mês</p>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-pink-500 p-6 border-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white text-sm font-semibold">Assinaturas Ativas</span>
              <Crown className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-white">{stats.activeSubscriptions}</div>
            <p className="text-white/80 text-sm mt-1">71.5% de conversão</p>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-emerald-500 p-6 border-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white text-sm font-semibold">Receita Mensal</span>
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-white">
              R$ {stats.monthlyRevenue.toLocaleString('pt-BR')}
            </div>
            <p className="text-white/80 text-sm mt-1">MRR (Monthly Recurring Revenue)</p>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-red-500 p-6 border-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white text-sm font-semibold">Crescimento</span>
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-white">+{stats.growthRate}%</div>
            <p className="text-white/80 text-sm mt-1">Comparado ao mês anterior</p>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="users" className="w-full">
          <TabsList className="bg-slate-900/50 border border-slate-800 mb-6">
            <TabsTrigger value="users">
              <Users className="w-4 h-4 mr-2" />
              Usuários
            </TabsTrigger>
            <TabsTrigger value="announcements">
              <Bell className="w-4 h-4 mr-2" />
              Anúncios
            </TabsTrigger>
            <TabsTrigger value="products">
              <Database className="w-4 h-4 mr-2" />
              Produtos
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="w-4 h-4 mr-2" />
              Configurações
            </TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Usuários Recentes</h2>
                <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Usuário
                </Button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-800">
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Email</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Plano</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Data</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Receita</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentUsers.map((u) => (
                      <tr key={u.id} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                        <td className="py-3 px-4 text-white">{u.email}</td>
                        <td className="py-3 px-4">
                          <Badge className={`${
                            u.plan === 'pro' ? 'bg-gradient-to-r from-orange-500 to-red-500' :
                            u.plan === 'growth' ? 'bg-gradient-to-r from-purple-500 to-pink-500' :
                            'bg-gradient-to-r from-blue-500 to-cyan-500'
                          } text-white`}>
                            {u.plan.toUpperCase()}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-slate-400">{u.date}</td>
                        <td className="py-3 px-4 text-green-400 font-semibold">R$ {u.revenue}</td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Button size="sm" variant="ghost" className="text-cyan-400 hover:text-cyan-300">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-400 hover:text-red-300">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>

          {/* Announcements Tab */}
          <TabsContent value="announcements" className="space-y-6">
            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <h2 className="text-2xl font-bold text-white mb-6">Criar Novo Anúncio</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title" className="text-slate-300 mb-2 block">
                    Título do Anúncio
                  </Label>
                  <Input
                    id="title"
                    placeholder="Ex: Nova funcionalidade disponível!"
                    value={announcement.title}
                    onChange={(e) => setAnnouncement({...announcement, title: e.target.value})}
                    className="bg-slate-800/50 border-slate-700 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="content" className="text-slate-300 mb-2 block">
                    Conteúdo
                  </Label>
                  <Textarea
                    id="content"
                    placeholder="Descreva o anúncio..."
                    value={announcement.content}
                    onChange={(e) => setAnnouncement({...announcement, content: e.target.value})}
                    className="bg-slate-800/50 border-slate-700 text-white min-h-[120px]"
                  />
                </div>

                <div>
                  <Label className="text-slate-300 mb-2 block">Tipo de Anúncio</Label>
                  <div className="flex gap-3">
                    {[
                      { value: 'info', label: 'Informação', icon: AlertCircle, color: 'from-blue-500 to-cyan-500' },
                      { value: 'warning', label: 'Aviso', icon: AlertCircle, color: 'from-yellow-500 to-orange-500' },
                      { value: 'success', label: 'Sucesso', icon: CheckCircle, color: 'from-green-500 to-emerald-500' }
                    ].map((type) => (
                      <Button
                        key={type.value}
                        type="button"
                        variant={announcement.type === type.value ? 'default' : 'outline'}
                        onClick={() => setAnnouncement({...announcement, type: type.value as any})}
                        className={announcement.type === type.value 
                          ? `bg-gradient-to-r ${type.color} text-white border-0` 
                          : 'border-slate-700 text-slate-300'
                        }
                      >
                        <type.icon className="w-4 h-4 mr-2" />
                        {type.label}
                      </Button>
                    ))}
                  </div>
                </div>

                <Button 
                  onClick={handlePublishAnnouncement}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-6"
                >
                  <Bell className="w-5 h-5 mr-2" />
                  Publicar Anúncio
                </Button>
              </div>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <h3 className="text-xl font-bold text-white mb-4">Anúncios Recentes</h3>
              <div className="space-y-3">
                {[
                  { title: 'Nova ferramenta de clonagem', type: 'success', date: '2024-01-15' },
                  { title: 'Manutenção programada', type: 'warning', date: '2024-01-14' },
                  { title: 'Atualização do sistema', type: 'info', date: '2024-01-13' }
                ].map((ann, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge className={`${
                        ann.type === 'success' ? 'bg-green-500/20 text-green-400' :
                        ann.type === 'warning' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>
                        {ann.type}
                      </Badge>
                      <span className="text-white">{ann.title}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-400 text-sm">{ann.date}</span>
                      <Button size="sm" variant="ghost" className="text-red-400 hover:text-red-300">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Gerenciar Produtos</h2>
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Produto
                </Button>
              </div>
              <p className="text-slate-400">
                Gerencie os produtos exibidos na plataforma, adicione novos produtos em alta e atualize estratégias.
              </p>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <h2 className="text-2xl font-bold text-white mb-6">Analytics e Métricas</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-4 bg-slate-800/30 rounded-lg">
                  <h3 className="text-lg font-semibold text-white mb-2">Taxa de Conversão</h3>
                  <div className="text-3xl font-bold text-green-400">71.5%</div>
                  <p className="text-slate-400 text-sm mt-1">Free → Paid</p>
                </div>
                <div className="p-4 bg-slate-800/30 rounded-lg">
                  <h3 className="text-lg font-semibold text-white mb-2">Churn Rate</h3>
                  <div className="text-3xl font-bold text-red-400">4.2%</div>
                  <p className="text-slate-400 text-sm mt-1">Cancelamentos mensais</p>
                </div>
                <div className="p-4 bg-slate-800/30 rounded-lg">
                  <h3 className="text-lg font-semibold text-white mb-2">LTV Médio</h3>
                  <div className="text-3xl font-bold text-cyan-400">R$ 2.847</div>
                  <p className="text-slate-400 text-sm mt-1">Lifetime Value</p>
                </div>
                <div className="p-4 bg-slate-800/30 rounded-lg">
                  <h3 className="text-lg font-semibold text-white mb-2">CAC</h3>
                  <div className="text-3xl font-bold text-purple-400">R$ 127</div>
                  <p className="text-slate-400 text-sm mt-1">Custo de Aquisição</p>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card className="bg-slate-900/50 border-slate-800 p-6">
              <h2 className="text-2xl font-bold text-white mb-6">Configurações do Sistema</h2>
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/30 rounded-lg">
                  <h3 className="text-lg font-semibold text-white mb-2">Banco de Dados</h3>
                  <p className="text-slate-400 mb-3">Gerencie conexões e backups do banco de dados</p>
                  <Button variant="outline" className="border-slate-700 text-slate-300">
                    <Database className="w-4 h-4 mr-2" />
                    Acessar Banco
                  </Button>
                </div>
                <div className="p-4 bg-slate-800/30 rounded-lg">
                  <h3 className="text-lg font-semibold text-white mb-2">Integrações de Pagamento</h3>
                  <p className="text-slate-400 mb-3">Configure gateways de pagamento e webhooks</p>
                  <Button variant="outline" className="border-slate-700 text-slate-300">
                    <Settings className="w-4 h-4 mr-2" />
                    Configurar
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
