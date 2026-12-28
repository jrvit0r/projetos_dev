import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Scissors, Calendar, CreditCard, Users, TrendingUp, Clock } from 'lucide-react'

export default function LandingPage({ user }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
      {/* Header */}
      <header className="border-b border-zinc-700/50 bg-zinc-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Scissors className="w-8 h-8 text-amber-500" />
            <span className="text-2xl font-bold text-white">BarberPro</span>
          </div>
          <nav className="flex gap-4 items-center">
            {user ? (
              <Link to={user.role === 'client' ? '/client/dashboard' : user.role === 'barber' ? '/barber/dashboard' : '/admin/dashboard'}>
                <Button variant="outline" className="border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white">
                  Dashboard
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" className="text-white hover:text-amber-500">
                    Entrar
                  </Button>
                </Link>
                <Link to="/register">
                  <Button className="bg-amber-500 hover:bg-amber-600 text-white">
                    Cadastrar
                  </Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Transforme a Gestão da Sua Barbearia
          </h1>
          <p className="text-xl text-zinc-300 mb-8">
            Agende rápido. Corte na hora certa. Pague fácil via PIX depois do serviço — tudo com lembretes automáticos e controle financeiro completo.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/register">
              <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white text-lg px-8 py-6">
                Começar Gratuitamente
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white text-lg px-8 py-6">
              Ver Demonstração
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-12">
          Funcionalidades Principais
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Calendar className="w-12 h-12 text-amber-500" />}
            title="Agendamento Online"
            description="Clientes podem agendar serviços 24/7 com calendário inteligente de até 30 dias. Notificações automáticas e lembretes 24h antes."
          />
          <FeatureCard
            icon={<CreditCard className="w-12 h-12 text-amber-500" />}
            title="Pagamento via PIX"
            description="Gere QR codes PIX automaticamente após o serviço. Confirmação de pagamento simplificada com upload de comprovante."
          />
          <FeatureCard
            icon={<Users className="w-12 h-12 text-amber-500" />}
            title="Gestão de Barbeiros"
            description="Controle de disponibilidade, comissões e histórico de atendimentos. Painel exclusivo para cada barbeiro."
          />
          <FeatureCard
            icon={<TrendingUp className="w-12 h-12 text-amber-500" />}
            title="Relatórios Financeiros"
            description="DRE completo, relatórios por período, análise de receitas e despesas. Controle total das finanças."
          />
          <FeatureCard
            icon={<Clock className="w-12 h-12 text-amber-500" />}
            title="Controle de Estoque"
            description="Gestão de produtos, movimentações de entrada e saída, alertas de estoque baixo."
          />
          <FeatureCard
            icon={<Scissors className="w-12 h-12 text-amber-500" />}
            title="Serviços Personalizados"
            description="Cadastre serviços com preços e durações. Cálculo automático de valores e edição pós-atendimento."
          />
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-zinc-800/50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Por Que Escolher o BarberPro?
          </h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-amber-500">Para Clientes</h3>
              <ul className="space-y-3 text-zinc-300">
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">✓</span>
                  <span>Agende serviços em poucos cliques, 24 horas por dia</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">✓</span>
                  <span>Receba lembretes automáticos 24h antes do horário</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">✓</span>
                  <span>Pague com PIX de forma rápida e segura</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">✓</span>
                  <span>Histórico completo de atendimentos</span>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-amber-500">Para Barbearias</h3>
              <ul className="space-y-3 text-zinc-300">
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">✓</span>
                  <span>Reduza faltas em até 30% com notificações automáticas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">✓</span>
                  <span>Aumente a ocupação da agenda em até 25%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">✓</span>
                  <span>Controle financeiro completo com DRE e relatórios</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">✓</span>
                  <span>Gestão de estoque e produtos integrada</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Pronto para Começar?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Experimente gratuitamente por 30 dias. Sem compromisso.
          </p>
          <Link to="/register">
            <Button size="lg" variant="secondary" className="bg-white text-amber-600 hover:bg-zinc-100 text-lg px-8 py-6">
              Criar Conta Grátis
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-700/50 bg-zinc-900/50 py-8">
        <div className="container mx-auto px-4 text-center text-zinc-400">
          <p>&copy; 2025 BarberPro. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-zinc-800/50 border border-zinc-700/50 rounded-xl p-6 hover:border-amber-500/50 transition-all duration-300 hover:transform hover:scale-105">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-zinc-300">{description}</p>
    </div>
  )
}

