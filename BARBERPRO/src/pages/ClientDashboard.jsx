import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { formatBRL } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Scissors, Calendar, Clock, User, LogOut, Plus } from 'lucide-react'

export default function ClientDashboard({ user, onLogout }) {
  const [bookings, setBookings] = useState([])
  const [barbers, setBarbers] = useState([])

  useEffect(() => {
    // Carregar agendamentos do cliente
    const allBookings = JSON.parse(localStorage.getItem('bookings') || '[]')
    const userBookings = allBookings.filter(b => b.clientId === user.id)
    setBookings(userBookings)

    // Carregar lista de barbeiros
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const barbersList = users.filter(u => u.role === 'barber')
    setBarbers(barbersList)

    // Adicionar barbeiros demo se não houver
    if (barbersList.length === 0) {
      const demoBarbeiros = [
        { id: 101, name: 'João Silva', email: 'joao@barberpro.com', role: 'barber', specialty: 'Cortes Clássicos' },
        { id: 102, name: 'Pedro Santos', email: 'pedro@barberpro.com', role: 'barber', specialty: 'Barbas e Degradês' },
        { id: 103, name: 'Carlos Mendes', email: 'carlos@barberpro.com', role: 'barber', specialty: 'Cortes Modernos' }
      ]
      setBarbers(demoBarbeiros)
    }
  }, [user.id])

  const getStatusBadge = (status) => {
    const statusConfig = {
      scheduled: { label: 'Agendado', variant: 'default' },
      completed: { label: 'Concluído', variant: 'secondary' },
      awaiting_payment: { label: 'Aguardando Pagamento', variant: 'warning' },
      paid: { label: 'Pago', variant: 'success' },
      cancelled: { label: 'Cancelado', variant: 'destructive' }
    }
    const config = statusConfig[status] || { label: status, variant: 'default' }
    return <Badge variant={config.variant}>{config.label}</Badge>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
      {/* Header */}
      <header className="border-b border-zinc-700/50 bg-zinc-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <Scissors className="w-8 h-8 text-amber-500" />
            <span className="text-2xl font-bold text-white">BarberPro</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-white font-medium">{user.name}</p>
              <p className="text-sm text-zinc-400">Cliente</p>
            </div>
            <Button variant="ghost" size="icon" onClick={onLogout} className="text-zinc-400 hover:text-white">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Meu Dashboard</h1>
          <p className="text-zinc-400">Gerencie seus agendamentos e escolha seu barbeiro</p>
        </div>

        {/* Barbeiros Disponíveis */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Agendar com um Barbeiro</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {barbers.map(barber => (
              <Card key={barber.id} className="bg-zinc-800/50 border-zinc-700/50 hover:border-amber-500/50 transition-all">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center">
                      <User className="w-6 h-6 text-amber-500" />
                    </div>
                    <div>
                      <CardTitle className="text-white">{barber.name}</CardTitle>
                      <CardDescription className="text-zinc-400">{barber.specialty || 'Barbeiro Profissional'}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Link to={`/booking/${barber.id}`}>
                    <Button className="w-full bg-amber-500 hover:bg-amber-600 text-white">
                      <Calendar className="w-4 h-4 mr-2" />
                      Agendar Horário
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Meus Agendamentos */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Meus Agendamentos</h2>
          {bookings.length === 0 ? (
            <Card className="bg-zinc-800/50 border-zinc-700/50">
              <CardContent className="py-12 text-center">
                <Calendar className="w-16 h-16 text-zinc-600 mx-auto mb-4" />
                <p className="text-zinc-400 text-lg mb-4">Você ainda não tem agendamentos</p>
                <p className="text-zinc-500">Escolha um barbeiro acima para fazer seu primeiro agendamento</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {bookings.map(booking => (
                <Card key={booking.id} className="bg-zinc-800/50 border-zinc-700/50">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="text-lg font-bold text-white">{booking.barberName}</h3>
                          {getStatusBadge(booking.status)}
                        </div>
                        <div className="space-y-2 text-zinc-300">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-amber-500" />
                            <span>{new Date(booking.date).toLocaleDateString('pt-PT', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-amber-500" />
                            <span>{booking.time}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Scissors className="w-4 h-4 text-amber-500" />
                            <span>{booking.services.join(', ')}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-amber-500">{formatBRL(booking.finalPrice || booking.totalPrice)}</p>
                        {booking.status === 'awaiting_payment' && (
                          <Link to={`/payment/${booking.id}`}>
                            <Button size="sm" className="mt-4 bg-amber-500 hover:bg-amber-600">
                              Pagar Agora
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

