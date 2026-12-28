import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { formatBRL } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Scissors, Calendar, Clock, User, LogOut, Check, Edit, TrendingUp } from 'lucide-react'

export default function BarberDashboard({ user, onLogout }) {
  const [bookings, setBookings] = useState([])
  const [stats, setStats] = useState({ total: 0, completed: 0, revenue: 0 })
  const [editingBooking, setEditingBooking] = useState(null)
  const [finalPrice, setFinalPrice] = useState('')

  useEffect(() => {
    loadBookings()
  }, [user.id])

  const loadBookings = () => {
    const allBookings = JSON.parse(localStorage.getItem('bookings') || '[]')
    const barberBookings = allBookings.filter(b => b.barberId === user.id)
    setBookings(barberBookings)

    // Calcular estatísticas
    const completed = barberBookings.filter(b => b.status === 'completed' || b.status === 'paid').length
    const revenue = barberBookings
      .filter(b => b.status === 'paid')
      .reduce((sum, b) => sum + (b.finalPrice || b.totalPrice), 0)
    
    setStats({
      total: barberBookings.length,
      completed,
      revenue
    })
  }

  const handleCompleteService = (booking) => {
    setEditingBooking(booking)
    setFinalPrice((booking.finalPrice || booking.totalPrice).toString())
  }

  const confirmComplete = () => {
    if (!finalPrice || parseFloat(finalPrice) <= 0) {
      alert('Por favor, insira um valor válido')
      return
    }

    const allBookings = JSON.parse(localStorage.getItem('bookings') || '[]')
    const updatedBookings = allBookings.map(b => {
      if (b.id === editingBooking.id) {
        return {
          ...b,
          status: 'awaiting_payment',
          finalPrice: parseFloat(finalPrice),
          completedAt: new Date().toISOString()
        }
      }
      return b
    })

    localStorage.setItem('bookings', JSON.stringify(updatedBookings))
    setEditingBooking(null)
    setFinalPrice('')
    loadBookings()
    alert('Serviço marcado como concluído! Cliente pode agora efetuar o pagamento.')
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      scheduled: { label: 'Agendado', variant: 'default', color: 'bg-blue-500' },
      completed: { label: 'Concluído', variant: 'secondary', color: 'bg-green-500' },
      awaiting_payment: { label: 'Aguardando Pagamento', variant: 'warning', color: 'bg-yellow-500' },
      paid: { label: 'Pago', variant: 'success', color: 'bg-green-600' },
      cancelled: { label: 'Cancelado', variant: 'destructive', color: 'bg-red-500' }
    }
    const config = statusConfig[status] || { label: status, variant: 'default', color: 'bg-gray-500' }
    return <Badge variant={config.variant}>{config.label}</Badge>
  }

  const todayBookings = bookings.filter(b => {
    const today = new Date().toISOString().split('T')[0]
    return b.date === today
  })

  const upcomingBookings = bookings.filter(b => {
    const today = new Date().toISOString().split('T')[0]
    return b.date >= today && b.status === 'scheduled'
  }).sort((a, b) => {
    if (a.date === b.date) {
      return a.time.localeCompare(b.time)
    }
    return a.date.localeCompare(b.date)
  })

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
              <p className="text-sm text-zinc-400">Barbeiro</p>
            </div>
            <Button variant="ghost" size="icon" onClick={onLogout} className="text-zinc-400 hover:text-white">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard do Barbeiro</h1>
          <p className="text-zinc-400">Gerencie seus agendamentos e acompanhe suas estatísticas</p>
        </div>

        {/* Estatísticas */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-zinc-800/50 border-zinc-700/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-400 mb-1">Total de Agendamentos</p>
                  <p className="text-3xl font-bold text-white">{stats.total}</p>
                </div>
                <Calendar className="w-12 h-12 text-amber-500/50" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-800/50 border-zinc-700/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-400 mb-1">Serviços Concluídos</p>
                  <p className="text-3xl font-bold text-white">{stats.completed}</p>
                </div>
                <Check className="w-12 h-12 text-green-500/50" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-800/50 border-zinc-700/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-400 mb-1">Receita Total</p>
                  <p className="text-3xl font-bold text-amber-500">{formatBRL(stats.revenue)}</p>
                </div>
                <TrendingUp className="w-12 h-12 text-amber-500/50" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Agendamentos de Hoje */}
        {todayBookings.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Agendamentos de Hoje</h2>
            <div className="grid gap-4">
              {todayBookings.map(booking => (
                <BookingCard
                  key={booking.id}
                  booking={booking}
                  onComplete={handleCompleteService}
                  getStatusBadge={getStatusBadge}
                />
              ))}
            </div>
          </section>
        )}

        {/* Próximos Agendamentos */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Próximos Agendamentos</h2>
          {upcomingBookings.length === 0 ? (
            <Card className="bg-zinc-800/50 border-zinc-700/50">
              <CardContent className="py-12 text-center">
                <Calendar className="w-16 h-16 text-zinc-600 mx-auto mb-4" />
                <p className="text-zinc-400 text-lg">Nenhum agendamento próximo</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {upcomingBookings.map(booking => (
                <BookingCard
                  key={booking.id}
                  booking={booking}
                  onComplete={handleCompleteService}
                  getStatusBadge={getStatusBadge}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Dialog para editar preço final */}
      <Dialog open={!!editingBooking} onOpenChange={() => setEditingBooking(null)}>
        <DialogContent className="bg-zinc-800 border-zinc-700">
          <DialogHeader>
            <DialogTitle className="text-white">Concluir Serviço</DialogTitle>
            <DialogDescription className="text-zinc-400">
              Confirme o valor final do serviço prestado
            </DialogDescription>
          </DialogHeader>
          {editingBooking && (
            <div className="space-y-4">
              <div className="bg-zinc-900/50 rounded-lg p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Cliente</span>
                  <span className="text-white">{editingBooking.clientName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Serviços</span>
                  <span className="text-white">{editingBooking.services.join(', ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Valor Original</span>
                  <span className="text-white">{formatBRL(editingBooking.totalPrice)}</span>
                </div>
              </div>

              <div>
                <Label htmlFor="finalPrice" className="text-white">Valor Final (R$)</Label>
                <Input
                  id="finalPrice"
                  type="number"
                  step="0.01"
                  value={finalPrice}
                  onChange={(e) => setFinalPrice(e.target.value)}
                  className="bg-zinc-900/50 border-zinc-700 text-white mt-2"
                  placeholder="0.00"
                />
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setEditingBooking(null)}
                  variant="outline"
                  className="flex-1 border-zinc-600 text-zinc-300"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={confirmComplete}
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-white"
                >
                  Confirmar
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function BookingCard({ booking, onComplete, getStatusBadge }) {
  return (
    <Card className="bg-zinc-800/50 border-zinc-700/50">
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                <User className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{booking.clientName}</h3>
                {getStatusBadge(booking.status)}
              </div>
            </div>
            <div className="space-y-2 text-zinc-300 ml-13">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-500" />
                <span>{new Date(booking.date).toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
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
            <p className="text-2xl font-bold text-amber-500 mb-4">
              {formatBRL((booking.finalPrice || booking.totalPrice))}
            </p>
            {booking.status === 'scheduled' && (
              <Button
                size="sm"
                onClick={() => onComplete(booking)}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <Check className="w-4 h-4 mr-1" />
                Concluir
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

